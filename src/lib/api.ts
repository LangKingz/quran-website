import "server-only";

import { NextResponse } from "next/server";
import { z } from "zod";
import { FirebaseConfigError } from "@/lib/firebase/admin";

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function jsonOk<T>(data: T, init?: ResponseInit): NextResponse {
  return NextResponse.json({ ok: true, data }, init);
}

export function jsonError(status: number, message: string, details?: unknown): NextResponse {
  return NextResponse.json({ ok: false, error: { message, details } }, { status });
}

/** Membaca body JSON dengan batas ukuran agar endpoint publik tidak disalahgunakan. */
export async function readJson(request: Request, maxBytes = 16_384): Promise<unknown> {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > maxBytes) throw new HttpError(413, "Ukuran payload terlalu besar.");
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json") && !contentType.includes("text/plain")) {
    throw new HttpError(415, "Content-Type harus application/json.");
  }
  const text = await request.text();
  if (text.length > maxBytes) throw new HttpError(413, "Ukuran payload terlalu besar.");
  if (!text.trim()) throw new HttpError(400, "Body permintaan kosong.");
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new HttpError(400, "Body bukan JSON yang valid.");
  }
}

export function parseWith<T extends z.ZodType>(schema: T, input: unknown): z.infer<T> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new HttpError(
      422,
      "Validasi input gagal.",
      result.error.issues.map((i) => ({ path: i.path.join("."), message: i.message }))
    );
  }
  return result.data;
}

/** Penanganan error terpusat untuk seluruh route handler. */
export function handleRouteError(error: unknown, context: string): NextResponse {
  if (error instanceof HttpError) return jsonError(error.status, error.message, error.details);
  if (error instanceof FirebaseConfigError) {
    console.error(`[${context}] ${error.message}`);
    return jsonError(503, "Layanan belum dikonfigurasi di server.");
  }
  const code = (error as { code?: unknown })?.code;
  if (typeof code === "string" && code.startsWith("auth/")) {
    return jsonError(401, "Autentikasi Firebase gagal.", { code });
  }
  console.error(`[${context}]`, error);
  return jsonError(500, "Terjadi kesalahan pada server.");
}
