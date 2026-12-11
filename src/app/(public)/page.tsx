import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { DownloadApkButton } from "@/components/DownloadApkButton";
import { formatBytes, formatDateId } from "@/lib/dates";
import { getLatestRelease } from "@/lib/server/releases";
import type { AppRelease } from "@/lib/types";

export const dynamic = "force-dynamic";

const features = [
  {
    title: "Mushaf Teks Menyatu Klik per Ayat",
    description:
      "Tampilan ayat mengalir rapi layaknya mushaf cetak. Ketuk ayat mana saja untuk menyorot, membaca terjemahan, menandai bookmark, atau memutar murattal.",
    tag: "Mushaf",
  },
  {
    title: "Mode Buku vs Scroll Bebas",
    description:
      "Pilih pengalaman membaca yang paling nyaman: geser halaman ala buku fisik (Mode Buku) atau gulir vertikal tanpa batas (Scroll Bebas) sesuai kebiasaan mengaji.",
    tag: "Reader",
  },
  {
    title: "Jadwal Shalat Kemenag RI & Animasi Langit",
    description:
      "Waktu shalat presisi untuk seluruh kabupaten/kota di Indonesia mengacu pada Bimas Islam Kemenag RI, dilengkapi latar langit dinamis yang mengikuti fajar hingga malam.",
    tag: "Shalat",
  },
  {
    title: "4 Suara Adzan Offline",
    description:
      "Pilihan 4 muadzin siap pakai langsung di perangkat tanpa kuota internet, lengkap dengan notifikasi pengingat shalat yang tetap andal di latar belakang.",
    tag: "Adzan",
  },
  {
    title: "Kompas Kiblat Presisi",
    description:
      "Penunjuk arah Ka'bah real-time memanfaatkan sensor magnetik dan orientasi perangkat dengan indikator kalibrasi agar arah tetap akurat.",
    tag: "Kiblat",
  },
  {
    title: "Tasbih Haptic & Statistik Ngaji",
    description:
      "Hitung dzikir dengan umpan balik getar halus (haptic) tanpa harus menatap layar, serta pantau konsistensi bacaan harian dan target khatam melalui Statistik Ngaji.",
    tag: "Ibadah",
  },
];

const dataSources = [
  {
    name: "Kementerian Agama RI",
    role: "Rujukan Teks & Terjemahan",
    detail:
      "Standar teks Al-Qur'an dan terjemahan bahasa Indonesia mengacu pada rujukan resmi Lajnah Pentashihan Mushaf Al-Qur'an Kementerian Agama RI.",
  },
  {
    name: "Bimas Islam Kemenag RI",
    role: "Jadwal Shalat Nasional",
    detail:
      "Data jadwal imsakiyah dan waktu shalat 5 waktu disinkronkan per kabupaten/kota di Indonesia berdasarkan hisab resmi Direktorat Jenderal Bimas Islam.",
  },
  {
    name: "EQuran.id",
    role: "API Mushaf & Audio Murattal",
    detail:
      "Penyedia antarmuka data surah, tafsir ringkas, transliterasi, dan aliran audio murattal yang selanjutnya di-cache lokal di perangkat pengguna.",
  },
];

async function fetchLatestReleaseSafe(): Promise<AppRelease | null> {
  try {
    return await getLatestRelease();
  } catch {
    return null;
  }
}

export default async function LandingPage() {
  const latest = await fetchLatestReleaseSafe();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-charcoal/10 dark:border-paper/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(31,110,88,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.10),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-deep/25 bg-emerald-deep/10 px-3.5 py-1 text-xs font-semibold text-emerald-deep dark:border-gold/30 dark:bg-gold/10 dark:text-gold">
                <span className="h-2 w-2 rounded-full bg-emerald-deep dark:bg-gold" />
                {latest ? `Rilis Terbaru v${latest.versionName}` : "Aplikasi Android Resmi"}
                <span className="font-mono opacity-75">· com.quran.digital</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-5xl">
                Al-Qur&apos;an Digital yang tenang, jernih, dan siap dibaca kapan saja.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-lg">
                Dirancang khusus untuk kenyamanan mata dengan nuansa kertas hangat, mushaf teks menyatu klik per
                ayat, jadwal shalat Kemenag RI, 4 suara adzan offline, kompas kiblat, hingga statistik ngaji—tanpa
                iklan mengganggu dan tanpa pelacakan data sensitif.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <DownloadApkButton
                  apkUrl={latest?.apkUrl ?? null}
                  versionName={latest?.versionName ?? null}
                />
                <Link
                  href="/panduan"
                  className="inline-flex items-center justify-center rounded-xl border border-charcoal/15 bg-paper-elevated px-5 py-3.5 text-sm font-semibold text-charcoal transition hover:border-emerald-deep/50 hover:text-emerald-deep dark:border-paper/15 dark:bg-charcoal-elevated dark:text-paper dark:hover:border-gold/50 dark:hover:text-gold"
                >
                  Baca Panduan Instalasi
                </Link>
              </div>

              {/* Metadata rilis terbaru */}
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-4 rounded-2xl border border-charcoal/10 bg-paper-elevated/80 p-4 text-xs dark:border-paper/10 dark:bg-charcoal-elevated/80 sm:grid-cols-4">
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Versi</dt>
                  <dd className="mt-1 font-semibold text-charcoal dark:text-paper">
                    {latest ? `v${latest.versionName}` : "Belum dirilis"}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Ukuran APK</dt>
                  <dd className="mt-1 font-semibold text-charcoal dark:text-paper">
                    {latest ? formatBytes(latest.fileSizeBytes) : "-"}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Min. Android</dt>
                  <dd className="mt-1 font-semibold text-charcoal dark:text-paper">
                    {latest?.minAndroid ? `Android ${latest.minAndroid}` : "Android 8.0+"}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Diperbarui</dt>
                  <dd className="mt-1 font-semibold text-charcoal dark:text-paper">
                    {latest ? formatDateId(latest.publishedAt) : "-"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Kartu pratinjau aplikasi */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 shadow-sm dark:border-paper/10 dark:bg-charcoal-elevated">
                <div className="flex items-center gap-3.5 border-b border-charcoal/10 pb-5 dark:border-paper/10">
                  <BrandLogo size={52} />
                  <div>
                    <p className="text-base font-bold text-charcoal dark:text-paper">Al-Qur&apos;an Digital</p>
                    <p className="text-xs text-charcoal/60 dark:text-paper/60">
                      Offline-First · Room Database · Gratis
                    </p>
                  </div>
                </div>

                {/* Cuplikan tampilan mushaf bergaya Warm Paper */}
                <div className="mt-5 rounded-2xl border border-gold/30 bg-paper p-5 dark:border-gold/25 dark:bg-charcoal">
                  <div className="flex items-center justify-between text-[11px] font-medium text-emerald-deep dark:text-gold">
                    <span>QS. Al-Fatihah · 1–3</span>
                    <span>Mode Buku</span>
                  </div>
                  <p
                    dir="rtl"
                    className="mt-3 text-right text-2xl leading-loose text-charcoal dark:text-paper"
                  >
                    بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ﴿١﴾ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ﴿٢﴾ الرَّحْمٰنِ الرَّحِيْمِ ﴿٣﴾
                  </p>
                  <p className="mt-3 border-t border-charcoal/10 pt-3 text-xs leading-relaxed text-charcoal/70 dark:border-paper/10 dark:text-paper/70">
                    Ketuk ayat mana saja untuk menampilkan terjemahan Kemenag RI, audio murattal, atau menandai
                    bacaan terakhir.
                  </p>
                </div>

                {latest?.changelog && (
                  <div className="mt-5 rounded-2xl bg-emerald-deep/5 p-4 dark:bg-paper/5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-deep dark:text-gold">
                      Catatan Rilis v{latest.versionName}
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                      {latest.changelog}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Fitur Unggulan */}
      <section id="fitur" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-deep dark:text-gold">
            Fitur Unggulan
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal dark:text-paper sm:text-3xl">
            Satu aplikasi untuk tilawah, waktu shalat, dan dzikir harian.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">
            Setiap fitur dibuat ringan, responsif, dan tetap bekerja optimal meski perangkat tidak terhubung ke
            internet.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 transition hover:border-emerald-deep/40 dark:border-paper/10 dark:bg-charcoal-elevated dark:hover:border-gold/40"
            >
              <div>
                <span className="inline-block rounded-md bg-emerald-deep/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                  {feature.tag}
                </span>
                <h3 className="mt-4 text-base font-bold text-charcoal dark:text-paper">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Transparansi Sumber Data Resmi */}
      <section className="border-t border-charcoal/10 bg-paper-elevated/60 dark:border-paper/10 dark:bg-charcoal-elevated/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-deep dark:text-gold">
                Transparansi Sumber Data
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal dark:text-paper sm:text-3xl">
                Mengacu pada lembaga &amp; penyedia data resmi Indonesia.
              </h2>
            </div>
            <Link
              href="/docs"
              className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold"
            >
              Pelajari arsitektur &amp; privasi &rarr;
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {dataSources.map((src) => (
              <div
                key={src.name}
                className="rounded-2xl border border-charcoal/10 bg-paper p-6 dark:border-paper/10 dark:bg-charcoal"
              >
                <p className="text-xs font-semibold text-gold">{src.role}</p>
                <h3 className="mt-1.5 text-lg font-bold text-charcoal dark:text-paper">{src.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">
                  {src.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
