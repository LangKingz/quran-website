import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Al-Qur'an Digital — Aplikasi Android Mushaf, Jadwal Shalat & Adzan",
    template: "%s | Al-Qur'an Digital",
  },
  description:
    "Website resmi pendamping aplikasi Android Al-Qur'an Digital (com.quran.digital). Mushaf teks menyatu klik per ayat, Mode Buku vs Scroll Bebas, Jadwal Shalat Kemenag RI, 4 suara Adzan offline, Kompas Kiblat, dan Tasbih Haptic.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('qd-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={plusJakarta.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased bg-paper text-charcoal dark:bg-charcoal dark:text-paper selection:bg-emerald-deep/20 selection:text-emerald-deep dark:selection:bg-gold/25 dark:selection:text-gold">
        {children}
      </body>
    </html>
  );
}
