import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DEFAULT_APK_URL } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/#fitur", label: "Fitur" },
  { href: "/panduan", label: "Panduan" },
  { href: "/docs", label: "Dokumentasi" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper/85 backdrop-blur-lg dark:border-paper/10 dark:bg-charcoal/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <BrandLogo size={36} />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-charcoal transition group-hover:text-emerald-deep dark:text-paper dark:group-hover:text-gold">
              Al-Qur&apos;an Digital
            </span>
            <span className="block font-mono text-[11px] text-charcoal/55 dark:text-paper/55">
              com.quran.digital
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-charcoal/75 transition hover:bg-charcoal/5 hover:text-emerald-deep dark:text-paper/75 dark:hover:bg-paper/10 dark:hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={DEFAULT_APK_URL}
            download="Quran.apk"
            className="hidden items-center gap-1.5 rounded-xl bg-emerald-deep px-3.5 py-2 text-xs font-semibold text-paper transition hover:bg-emerald-hover sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path d="M12 4v11m0 0 3.5-3.5M12 15l-3.5-3.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Unduh APK
          </a>
          <Link
            href="/admin"
            className="hidden rounded-xl border border-charcoal/15 px-3 py-2 text-xs font-semibold text-charcoal/75 transition hover:border-emerald-deep/50 hover:text-emerald-deep dark:border-paper/15 dark:text-paper/75 dark:hover:border-gold/50 dark:hover:text-gold lg:inline-flex"
          >
            Admin
          </Link>
          <ThemeToggle />
        </div>
      </div>

      {/* Navigasi ringkas untuk layar mobile */}
      <nav
        aria-label="Navigasi mobile"
        className="flex items-center justify-center gap-5 border-t border-charcoal/10 px-4 py-2 text-xs font-medium dark:border-paper/10 md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-charcoal/80 hover:text-emerald-deep dark:text-paper/80 dark:hover:text-gold"
          >
            {item.label}
          </Link>
        ))}
        <Link href="/admin" className="text-charcoal/55 hover:text-emerald-deep dark:text-paper/55 dark:hover:text-gold">
          Admin
        </Link>
      </nav>
    </header>
  );
}
