import Link from "next/link";
import { DownloadApkButton } from "@/components/DownloadApkButton";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { formatBytes, formatDateId } from "@/lib/dates";
import { getLatestGitHubRelease } from "@/lib/server/github-releases";

export const dynamic = "force-dynamic";

const features = [
  {
    tag: "Mushaf",
    title: "Mushaf Teks Menyatu Klik per Ayat",
    description:
      "Ayat tersusun mengalir rapi layaknya mushaf cetak. Ketuk ayat mana saja untuk menyorot, membaca terjemahan Kemenag RI, menandai bacaan terakhir, atau memutar murattal.",
    highlight: true,
  },
  {
    tag: "Reader",
    title: "Mode Buku vs Scroll Bebas",
    description:
      "Beralih bebas antara tampilan geser per halaman ala buku fisik (Mode Buku) atau gulir vertikal tanpa batas (Scroll Bebas) sesuai kenyamanan mata.",
    highlight: false,
  },
  {
    tag: "Shalat",
    title: "Jadwal Shalat Kemenag RI & Animasi Langit",
    description:
      "Waktu shalat akurat untuk seluruh kabupaten/kota Indonesia mengacu Bimas Islam Kemenag RI, dengan latar langit dinamis yang mengikuti fajar hingga malam.",
    highlight: false,
  },
  {
    tag: "Adzan",
    title: "4 Suara Adzan Offline",
    description:
      "Empat pilihan muadzin sudah dibundel di dalam aplikasi sehingga pengingat shalat tetap berbunyi lantang walau perangkat tanpa koneksi internet.",
    highlight: false,
  },
  {
    tag: "Kiblat",
    title: "Kompas Kiblat Real-Time",
    description:
      "Penunjuk arah Ka'bah memanfaatkan sensor magnetik perangkat lengkap dengan indikator kalibrasi agar arah tetap presisi di mana pun Anda berada.",
    highlight: false,
  },
  {
    tag: "Ibadah",
    title: "Tasbih Haptic & Statistik Ngaji",
    description:
      "Hitung dzikir dengan getaran lembut tanpa menatap layar, serta pantau konsistensi bacaan harian dan target khatam melalui Statistik Ngaji lokal.",
    highlight: true,
  },
];

const installSteps = [
  {
    step: "01",
    title: "Unduh Quran.apk",
    desc: "Klik tombol Download APK di halaman ini untuk mengunduh berkas instalasi resmi dari GitHub Releases.",
  },
  {
    step: "02",
    title: "Izinkan Sumber Instalasi",
    desc: "Buka berkas APK lalu aktifkan izin 'Install unknown apps' untuk browser atau File Manager Anda.",
  },
  {
    step: "03",
    title: "Siap Mengaji Offline",
    desc: "Pilih kota jadwal shalat, pilih suara adzan offline favorit, dan mulai tilawah dengan tenang.",
  },
];

const dataSources = [
  {
    name: "Kementerian Agama RI",
    role: "Standar Teks & Terjemahan",
    detail:
      "Rujukan teks mushaf Al-Qur'an dan terjemahan resmi berbahasa Indonesia sesuai standar Lajnah Pentashihan Mushaf Al-Qur'an Kemenag RI.",
  },
  {
    name: "Bimas Islam Kemenag RI",
    role: "Jadwal Shalat Nasional",
    detail:
      "Hisab waktu shalat 5 waktu dan imsakiyah resmi per kabupaten/kota di seluruh Indonesia yang disinkronkan dan disimpan lokal.",
  },
  {
    name: "EQuran.id",
    role: "API Surah & Audio Murattal",
    detail:
      "Sumber data surah, transliterasi, tafsir ringkas, dan audio murattal yang di-cache secara offline-first melalui Android Room.",
  },
];

export default async function LandingPage() {
  const release = await getLatestGitHubRelease();

  return (
    <div>
      {/* Hero Section */}
      <section className="islamic-grid-bg relative overflow-hidden border-b border-charcoal/10 dark:border-paper/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(31,110,88,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-deep/25 bg-paper-elevated/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-deep shadow-xs dark:border-gold/30 dark:bg-charcoal-elevated/90 dark:text-gold">
                <span className="h-2 w-2 rounded-full bg-emerald-deep dark:bg-gold" />
                <span>Rilis Resmi v{release.versionName}</span>
                <span className="opacity-40">•</span>
                <span className="font-mono text-[11px] opacity-80">com.quran.digital</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Mushaf Al-Qur&apos;an Android yang{" "}
                <span className="text-emerald-deep dark:text-gold">tenang, offline,</span> dan bebas iklan.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-lg">
                Nikmati pengalaman membaca mushaf teks menyatu klik per ayat dengan nuansa kertas hangat, jadwal
                shalat resmi Kemenag RI, 4 suara adzan offline, kompas kiblat, tasbih haptic, hingga statistik
                ngaji—semua tersimpan aman di perangkat Anda.
              </p>

              {/* Tombol CTA Utama */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <DownloadApkButton
                  apkUrl={release.apkUrl}
                  versionName={release.versionName}
                  label="Download APK Gratis"
                />
                <Link
                  href="/panduan"
                  className="inline-flex items-center justify-center rounded-2xl border border-charcoal/15 bg-paper-elevated px-5 py-3.5 text-sm font-semibold text-charcoal transition hover:border-emerald-deep/50 hover:text-emerald-deep dark:border-paper/15 dark:bg-charcoal-elevated dark:text-paper dark:hover:border-gold/50 dark:hover:text-gold"
                >
                  Cara Instalasi &amp; Panduan
                </Link>
              </div>

              {/* Strip Spesifikasi Singkat */}
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 rounded-2xl border border-charcoal/10 bg-paper-elevated/90 p-4 text-xs backdrop-blur-sm dark:border-paper/10 dark:bg-charcoal-elevated/90 sm:grid-cols-4">
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Versi APK</dt>
                  <dd className="mt-1 font-bold text-charcoal dark:text-paper">v{release.versionName}</dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Min. Android</dt>
                  <dd className="mt-1 font-bold text-charcoal dark:text-paper">
                    Android {release.minAndroid ?? "8.0"}+
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Ukuran</dt>
                  <dd className="mt-1 font-bold text-charcoal dark:text-paper">
                    {release.fileSizeBytes ? formatBytes(release.fileSizeBytes) : "Ringan (APK)"}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/55 dark:text-paper/55">Diperbarui</dt>
                  <dd className="mt-1 font-bold text-charcoal dark:text-paper">
                    {formatDateId(release.publishedAt)}
                  </dd>
                </div>
              </dl>

              {/* Catatan rilis ringkas */}
              {release.changelog && (
                <div className="mt-5 max-w-xl rounded-2xl border border-emerald-deep/15 bg-emerald-deep/5 px-4 py-3 text-xs dark:border-gold/20 dark:bg-gold/5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-emerald-deep dark:text-gold">
                      Rilis GitHub ({release.tagName}) · v{release.versionName}
                    </p>
                    <a
                      href={release.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-deep underline hover:opacity-80 dark:text-gold"
                    >
                      Lihat di GitHub &rarr;
                    </a>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line leading-relaxed text-charcoal/75 dark:text-paper/75">
                    {release.changelog}
                  </p>
                </div>
              )}
            </div>

            {/* Mockup Smartphone Interaktif */}
            <div className="lg:col-span-5">
              <PhoneShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Fitur Unggulan (Bento Grid) */}
      <section id="fitur" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-deep dark:text-gold">
              Fitur Unggulan
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-3xl">
              Dirancang untuk kenyamanan tilawah dan ibadah harian.
            </h2>
          </div>
          <p className="max-w-md text-sm text-charcoal/65 dark:text-paper/65">
            Dibangun dengan arsitektur offline-first (Room) sehingga tetap cepat, hemat baterai, dan dapat dipakai
            tanpa kuota internet.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className={`rounded-3xl border p-6 transition hover:-translate-y-0.5 ${
                feature.highlight
                  ? "border-emerald-deep/25 bg-gradient-to-br from-paper-elevated to-emerald-deep/[0.04] dark:border-gold/25 dark:from-charcoal-elevated dark:to-gold/[0.04]"
                  : "border-charcoal/10 bg-paper-elevated dark:border-paper/10 dark:bg-charcoal-elevated"
              }`}
            >
              <span className="inline-flex items-center rounded-lg bg-emerald-deep/10 px-2.5 py-1 text-[11px] font-bold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                {feature.tag}
              </span>
              <h3 className="mt-4 text-base font-bold text-charcoal dark:text-paper">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Cara Instalasi Singkat */}
      <section className="border-y border-charcoal/10 bg-paper-elevated/70 dark:border-paper/10 dark:bg-charcoal-elevated/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-deep dark:text-gold">
                Mulai dalam 1 Menit
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-charcoal dark:text-paper">
                3 Langkah Mudah Instalasi APK
              </h2>
            </div>
            <Link
              href="/panduan"
              className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold"
            >
              Lihat panduan lengkap &amp; setting Adzan &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {installSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-charcoal/10 bg-paper p-6 dark:border-paper/10 dark:bg-charcoal"
              >
                <span className="font-mono text-2xl font-extrabold text-emerald-deep/30 dark:text-gold/35">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-charcoal dark:text-paper">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparansi Sumber Data Resmi */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-deep dark:text-gold">
              Transparansi Sumber Data
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-3xl">
              Mengacu pada sumber resmi &amp; tepercaya di Indonesia.
            </h2>
          </div>
          <Link href="/docs" className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold">
            Baca dokumentasi arsitektur &amp; privasi &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dataSources.map((src) => (
            <div
              key={src.name}
              className="rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated"
            >
              <p className="text-xs font-bold text-gold">{src.role}</p>
              <h3 className="mt-1.5 text-lg font-bold text-charcoal dark:text-paper">{src.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70 dark:text-paper/70">{src.detail}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner Penutup */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-emerald-deep px-6 py-10 text-paper shadow-lg sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-gold">Siap Mengaji Hari Ini</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Unduh Al-Qur&apos;an Digital untuk Android sekarang.
              </h2>
              <p className="mt-2 text-sm text-paper/80">
                Gratis selamanya, bebas iklan, tanpa pelacakan data sensitif, dan tetap lancar saat offline.
              </p>
            </div>
            <DownloadApkButton
              apkUrl={release.apkUrl}
              versionName={release.versionName}
              label="Download Quran.apk"
              className="bg-paper text-emerald-deep hover:bg-paper-muted shadow-none"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
