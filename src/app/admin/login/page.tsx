import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const store = await cookies();
  if (store.get("qd_admin_session")?.value) {
    try {
      const { getAdminSession } = await import("@/lib/auth/session");
      const session = await getAdminSession();
      if (session) redirect("/admin");
    } catch {
      // Tetap tampilkan halaman login jika verifikasi gagal.
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md rounded-3xl border border-charcoal/10 bg-paper-elevated p-8 shadow-sm dark:border-paper/10 dark:bg-charcoal-elevated">
        <div className="flex items-center gap-3">
          <BrandLogo size={42} />
          <div>
            <h1 className="text-lg font-bold text-charcoal dark:text-paper">Portal Admin</h1>
            <p className="text-xs text-charcoal/60 dark:text-paper/60">Al-Qur&apos;an Digital · com.quran.digital</p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-charcoal/70 dark:text-paper/70">
          Masuk dengan akun Google admin yang terdaftar untuk mengelola rilis APK, memantau traffic, dan melihat
          ringkasan perangkat aktif.
        </p>

        <AdminLoginForm />

        <div className="mt-6 border-t border-charcoal/10 pt-4 text-center dark:border-paper/10">
          <Link href="/" className="text-xs font-medium text-emerald-deep hover:underline dark:text-gold">
            &larr; Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
