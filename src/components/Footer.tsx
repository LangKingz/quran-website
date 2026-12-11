import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-paper-elevated/70 dark:border-paper/10 dark:bg-charcoal-elevated/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <BrandLogo size={32} />
            <div>
              <p className="text-sm font-bold text-charcoal dark:text-paper">Al-Qur&apos;an Digital</p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-charcoal/65 dark:text-paper/65">
                Aplikasi Android Al-Qur&apos;an yang bersih, offline-first, dan menghormati privasi. Sumber teks
                mushaf dan jadwal shalat mengacu pada Kementerian Agama RI, Bimas Islam Kemenag RI, dan EQuran.id.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-charcoal/75 dark:text-paper/75">
            <Link href="/" className="hover:text-emerald-deep dark:hover:text-gold">
              Unduh APK
            </Link>
            <Link href="/panduan" className="hover:text-emerald-deep dark:hover:text-gold">
              Panduan Pengguna
            </Link>
            <Link href="/docs" className="hover:text-emerald-deep dark:hover:text-gold">
              Dokumentasi Teknis
            </Link>
            <Link href="/admin/login" className="hover:text-emerald-deep dark:hover:text-gold">
              Portal Admin
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-charcoal/10 pt-6 text-xs text-charcoal/55 dark:border-paper/10 dark:text-paper/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Al-Qur&apos;an Digital (com.quran.digital).</p>
          <p>Dirancang dengan palet Warm Paper &amp; Deep Emerald untuk kenyamanan membaca.</p>
        </div>
      </div>
    </footer>
  );
}
