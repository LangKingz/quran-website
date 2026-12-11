"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!isFirebaseClientConfigured()) {
      setError("Firebase client belum dikonfigurasi. Periksa variabel NEXT_PUBLIC_FIREBASE_* di .env.local.");
      return;
    }

    setLoading(true);
    try {
      const auth = getClientAuth();
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const idToken = await credential.user.getIdToken(true);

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
        setError(payload?.error?.message ?? "Gagal memverifikasi sesi admin.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
        setError("Email atau kata sandi salah.");
      } else if (code === "auth/too-many-requests") {
        setError("Terlalu banyak percobaan login. Silakan coba beberapa saat lagi.");
      } else {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan saat login.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="admin-email" className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
          Email Admin
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@quran-digital.id"
          className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-paper px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-emerald-deep dark:border-paper/15 dark:bg-charcoal dark:text-paper dark:focus:border-gold"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80"
        >
          Kata Sandi
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-paper px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-emerald-deep dark:border-paper/15 dark:bg-charcoal dark:text-paper dark:focus:border-gold"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-emerald-deep px-4 py-3 text-sm font-semibold text-paper transition hover:bg-emerald-hover disabled:opacity-60"
      >
        {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
      </button>
    </form>
  );
}
