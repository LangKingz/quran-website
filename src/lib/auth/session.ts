import "server-only";

import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";
import { adminAuth, FirebaseConfigError } from "@/lib/firebase/admin";
import { HttpError } from "@/lib/api";
import type { AdminSessionUser } from "@/lib/types";

export const SESSION_COOKIE_NAME = "qd_admin_session";
/** Lama sesi admin: 5 hari (batas maksimal Firebase adalah 14 hari). */
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 5;
/** ID token harus berasal dari login yang baru (maks. 5 menit) untuk dibuatkan sesi. */
const MAX_AUTH_AGE_SECONDS = 5 * 60;

function adminEmailAllowlist(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS ?? "")
      .replace(/^["']|["']$/g, "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean)
  );
}

/** Admin = memiliki custom claim `admin: true` ATAU email terverifikasi yang terdaftar di ADMIN_EMAILS. */
export function isAdminClaims(
  claims: Pick<DecodedIdToken, "email" | "email_verified"> & { admin?: unknown }
): boolean {
  if (claims.admin === true) return true;
  const email = typeof claims.email === "string" ? claims.email.toLowerCase() : null;
  return Boolean(email && claims.email_verified === true && adminEmailAllowlist().has(email));
}

export function cookieOptions(maxAge: number) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

/** Memverifikasi ID token Firebase lalu menukarnya dengan session cookie. */
export async function createAdminSession(idToken: string): Promise<{ cookie: string; user: AdminSessionUser }> {
  const decoded = await adminAuth().verifyIdToken(idToken, true);

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (nowSeconds - decoded.auth_time > MAX_AUTH_AGE_SECONDS) {
    throw new HttpError(401, "Sesi login sudah kedaluwarsa. Silakan masuk ulang.");
  }
  if (!isAdminClaims(decoded)) {
    throw new HttpError(403, "Akun ini tidak memiliki hak akses admin.");
  }

  const cookie = await adminAuth().createSessionCookie(idToken, { expiresIn: SESSION_MAX_AGE_SECONDS * 1000 });
  return { cookie, user: toSessionUser(decoded) };
}

function toSessionUser(decoded: DecodedIdToken): AdminSessionUser {
  return {
    uid: decoded.uid,
    email: decoded.email ?? null,
    name: typeof decoded.name === "string" ? decoded.name : null,
  };
}

/** Membaca & memverifikasi sesi admin dari cookie. Mengembalikan null jika tidak valid. */
export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const store = await cookies();
  const sessionCookie = store.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;

  try {
    const decoded = await adminAuth().verifySessionCookie(sessionCookie, true);
    if (!isAdminClaims(decoded)) return null;
    return toSessionUser(decoded);
  } catch (error) {
    if (error instanceof FirebaseConfigError) throw error;
    return null;
  }
}

/** Dipakai route handler terproteksi: melempar 401 bila tidak ada sesi admin. */
export async function requireAdmin(): Promise<AdminSessionUser> {
  const user = await getAdminSession();
  if (!user) throw new HttpError(401, "Akses ditolak. Silakan login sebagai admin.");
  return user;
}

/** Mencabut refresh token pengguna dari cookie sesi saat ini (jika valid). */
export async function revokeCurrentSession(): Promise<void> {
  const store = await cookies();
  const sessionCookie = store.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return;
  try {
    const decoded = await adminAuth().verifySessionCookie(sessionCookie, false);
    await adminAuth().revokeRefreshTokens(decoded.sub);
  } catch {
    // Cookie sudah tidak valid; cukup dihapus oleh pemanggil.
  }
}
