"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from "firebase/auth";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function exchangeTokenForSession(user: User) {
    const auth = getClientAuth();
    const idToken = await user.getIdToken(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });

    const payload = (await res.json().catch(() => null)) as
      | { ok: boolean; error?: { message?: string } }
      | null;

    if (!res.ok || !payload?.ok) {
      await signOut(auth).catch(() => {});
      setError(payload?.error?.message ?? "Akun Google ini tidak memiliki akses admin.");
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  // Tangani kembalian dari signInWithRedirect jika browser memblokir popup.
  useEffect(() => {
    if (!isFirebaseClientConfigured()) return;
    let active = true;

    (async () => {
      try {
        const auth = getClientAuth();
        const result = await getRedirectResult(auth);
        if (result?.user && active) {
          setLoading(true);
          await exchangeTokenForSession(result.user);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Gagal menyelesaikan login Google.");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleGoogleLogin() {
    setError(null);

    if (!isFirebaseClientConfigured()) {
      setError("Firebase client belum dikonfigurasi. Periksa variabel NEXT_PUBLIC_FIREBASE_* di environment.");
      return;
    }

    setLoading(true);
    try {
      const auth = getClientAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });

      const result = await signInWithPopup(auth, provider);
      await exchangeTokenForSession(result.user);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-blocked") {
        const auth = getClientAuth();
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        await signInWithRedirect(auth, provider);
        return;
      }
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        setError("Login dibatalkan.");
      } else if (code === "auth/unauthorized-domain") {
        setError(
          "Domain ini belum terdaftar di Firebase Console → Authentication → Settings → Authorized domains."
        );
      } else {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan saat login dengan Google.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-charcoal/15 bg-paper px-4 py-3.5 text-sm font-semibold text-charcoal shadow-xs transition hover:border-emerald-deep hover:bg-emerald-deep/5 disabled:opacity-60 dark:border-paper/15 dark:bg-charcoal dark:text-paper dark:hover:border-gold dark:hover:bg-gold/10"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
          />
        </svg>
        <span>{loading ? "Memverifikasi akun Google..." : "Masuk dengan Google"}</span>
      </button>

      <p className="text-center text-[11px] leading-relaxed text-charcoal/55 dark:text-paper/55">
        Hanya akun Google yang emailnya terdaftar di <code className="font-mono">ADMIN_EMAILS</code> yang dapat
        masuk ke dashboard.
      </p>
    </div>
  );
}
