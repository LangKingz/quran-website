import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/panduan", label: "Panduan" },
  { href: "/docs", label: "Dokumentasi" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper/90 backdrop-blur-md dark:border-paper/10 dark:bg-charcoal/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <BrandLogo size={36} />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-charcoal group-hover:text-emerald-deep dark:text-paper dark:group-hover:text-gold transition">
              Al-Qur&apos;an Digital
            </span>
            <span className="block text-[11px] font-mono text-charcoal/60 dark:text-paper/60">
              com.quran.digital
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 sm:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-charcoal/80 transition hover:bg-charcoal/5 hover:text-emerald-deep dark:text-paper/80 dark:hover:bg-paper/10 dark:hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden rounded-lg border border-charcoal/15 px-3 py-1.5 text-xs font-semibold text-charcoal/80 transition hover:border-emerald-deep/50 hover:text-emerald-deep dark:border-paper/15 dark:text-paper/80 dark:hover:border-gold/50 dark:hover:text-gold sm:inline-flex"
          >
            Admin
          </Link>
          <ThemeToggle />
        </div>
      </div>

      {/* Navigasi ringkas untuk layar kecil */}
      <nav
        aria-label="Navigasi mobile"
        className="flex items-center justify-center gap-4 border-t border-charcoal/10 px-4 py-2 text-xs font-medium dark:border-paper/10 sm:hidden"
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
        <Link href="/admin" className="text-charcoal/60 hover:text-emerald-deep dark:text-paper/60 dark:hover:text-gold">
          Admin
        </Link>
      </nav>
    </header>
  );
}
