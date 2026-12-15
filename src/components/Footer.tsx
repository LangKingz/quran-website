import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { DEFAULT_APK_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-paper-elevated/80 dark:border-paper/10 dark:bg-charcoal-elevated/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <BrandLogo size={34} />
              <div>
                <p className="text-sm font-bold text-charcoal dark:text-paper">Al-Qur&apos;an Digital</p>
                <p className="font-mono text-[11px] text-charcoal/55 dark:text-paper/55">com.quran.digital</p>
              </div>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-charcoal/65 dark:text-paper/65">
              Aplikasi Android Al-Qur&apos;an yang bersih, offline-first, bebas iklan, dan menghormati privasi.
              Sumber mushaf dan jadwal shalat mengacu pada Kementerian Agama RI, Bimas Islam Kemenag RI, dan
              EQuran.id.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50 dark:text-paper/50">
              Navigasi
            </p>
            <ul className="mt-3 space-y-2 text-xs font-medium text-charcoal/75 dark:text-paper/75">
              <li>
                <Link href="/" className="hover:text-emerald-deep dark:hover:text-gold">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/panduan" className="hover:text-emerald-deep dark:hover:text-gold">
                  Panduan Pengguna
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-emerald-deep dark:hover:text-gold">
                  Dokumentasi Teknis
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-emerald-deep dark:hover:text-gold">
                  Portal Admin
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50 dark:text-paper/50">
              Distribusi APK
            </p>
            <ul className="mt-3 space-y-2 text-xs font-medium text-charcoal/75 dark:text-paper/75">
              <li>
                <a
                  href={DEFAULT_APK_URL}
                  download="Quran.apk"
                  className="font-semibold text-emerald-deep hover:underline dark:text-gold"
                >
                  Download Quran.apk (GitHub Releases)
                </a>
              </li>
              <li className="text-charcoal/55 dark:text-paper/55">Android 8.0 (Oreo) atau lebih baru</li>
              <li className="text-charcoal/55 dark:text-paper/55">Gratis &amp; Tanpa Iklan</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-charcoal/10 pt-6 text-xs text-charcoal/55 dark:border-paper/10 dark:text-paper/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Al-Qur&apos;an Digital (com.quran.digital).</p>
          <p>Palet Warm Paper &amp; Deep Emerald — nyaman dibaca siang dan malam.</p>
        </div>
      </div>
    </footer>
  );
}
