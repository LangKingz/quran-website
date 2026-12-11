import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Panduan Pengguna",
  description:
    "Panduan langkah demi langkah instalasi APK Al-Qur'an Digital, Mode Suara vs Mode Baca, pengaturan Adzan & Battery Optimization Xiaomi/Oppo/Vivo/Samsung, serta Backup/Restore JSON.",
};

const oemGuides = [
  {
    brand: "Xiaomi / Redmi / POCO (MIUI / HyperOS)",
    steps: [
      "Buka Pengaturan → Aplikasi → Kelola Aplikasi → Al-Qur'an Digital.",
      "Aktifkan Mulai Otomatis (Autostart).",
      "Masuk ke Penghemat Baterai → pilih Tidak ada pembatasan (No restrictions).",
      "Pada menu Notifikasi, pastikan izin suara & layar kunci aktif.",
    ],
  },
  {
    brand: "OPPO / Realme (ColorOS / Realme UI)",
    steps: [
      "Buka Pengaturan → Manajemen Aplikasi → Daftar Aplikasi → Al-Qur'an Digital.",
      "Pilih Penggunaan Baterai → aktifkan Izinkan aktivitas latar belakang & Izinkan mulai otomatis.",
      "Kunci aplikasi di Recent Apps (tarik ke bawah atau ketuk ikon titik tiga → Kunci) bila perlu.",
    ],
  },
  {
    brand: "Vivo / iQOO (Funtouch OS)",
    steps: [
      "Buka Pengaturan → Baterai → Konsumsi daya latar belakang tinggi → aktifkan untuk Al-Qur'an Digital.",
      "Masuk ke Aplikasi → Al-Qur'an Digital → Izin → aktifkan Mulai Otomatis.",
      "Pastikan mode Jangan Ganggu (DND) tidak membisukan alarm shalat.",
    ],
  },
  {
    brand: "Samsung (One UI)",
    steps: [
      "Buka Pengaturan → Aplikasi → Al-Qur'an Digital → Baterai → pilih Tidak dibatasi (Unrestricted).",
      "Buka Pengaturan → Perawatan Perangkat → Baterai → Batas penggunaan latar belakang → tambahkan Al-Qur'an Digital ke Aplikasi yang tidak pernah tidur.",
    ],
  },
];

export default function PanduanPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <header className="border-b border-charcoal/10 pb-8 dark:border-paper/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-deep dark:text-gold">
          Panduan Pengguna
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-4xl">
          Langkah Demi Langkah Menggunakan Al-Qur&apos;an Digital
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-base">
          Ikuti panduan singkat berikut untuk menginstal APK dengan aman, memaksimalkan reader mushaf,
          memastikan suara adzan berbunyi tepat waktu, dan mencadangkan data ngaji Anda.
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {/* Bagian 1: Instalasi APK */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            1. Cara Mengizinkan &amp; Menginstal File APK
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-charcoal/80 dark:text-paper/80">
            <li>
              Unduh berkas APK terbaru melalui tombol <strong>Download APK</strong> di{" "}
              <Link href="/" className="font-semibold text-emerald-deep underline dark:text-gold">
                halaman beranda
              </Link>
              .
            </li>
            <li>
              Buka berkas <code className="rounded bg-charcoal/10 px-1.5 py-0.5 font-mono text-xs dark:bg-paper/10">.apk</code>{" "}
              dari panel notifikasi atau folder <em>Download</em> di File Manager.
            </li>
            <li>
              Jika Android menampilkan peringatan keamanan, ketuk <strong>Pengaturan (Settings)</strong> lalu
              aktifkan <strong>Izinkan dari sumber ini (Allow from this source)</strong> untuk browser/File Manager
              yang Anda pakai.
            </li>
            <li>
              Kembali ke layar instalasi, ketuk <strong>Instal</strong>, lalu tunggu hingga selesai dan buka
              aplikasi Al-Qur&apos;an Digital.
            </li>
          </ol>
        </section>

        {/* Bagian 2: Mode Suara vs Mode Baca */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            2. Memakai Mode Suara vs Mode Baca di Reader
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Di dalam halaman baca surah, Anda dapat berpindah antara dua mode utama sesuai kebutuhan:
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Mode Baca</h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Fokus pada tilawah tenang dengan teks menyatu klik per ayat. Ketuk ayat untuk melihat terjemahan,
                menyalin teks, atau menandai bacaan terakhir. Anda juga dapat memilih tata letak{" "}
                <strong>Mode Buku</strong> (geser halaman) atau <strong>Scroll Bebas</strong> dari menu tampilan.
              </p>
            </div>
            <div className="rounded-xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Mode Suara</h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Dirancang untuk murojaah dan menyimak bacaan qari. Ketuk ayat awal yang ingin diputar, lalu audio
                akan berjalan berurutan sambil menyorot ayat yang sedang dibaca secara otomatis.
              </p>
            </div>
          </div>
        </section>

        {/* Bagian 3: Suara Adzan & Battery Optimization */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            3. Mengatur Suara Adzan &amp; Pengecualian Battery Optimization
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Buka tab <strong>Jadwal Shalat → Pengaturan Adzan</strong> untuk memilih salah satu dari{" "}
            <strong>4 suara adzan offline</strong> dan menentukan waktu shalat mana yang mengaktifkan adzan penuh
            atau notifikasi senyap. Agar alarm adzan tidak tertunda oleh penghemat daya Android, kecualikan aplikasi
            dari <em>Battery Optimization</em> sesuai merek HP Anda:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {oemGuides.map((oem) => (
              <div
                key={oem.brand}
                className="rounded-xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal"
              >
                <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">{oem.brand}</h3>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                  {oem.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Bagian 4: Backup & Restore JSON */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            4. Cara Backup &amp; Restore Data (JSON)
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Karena seluruh bookmark, catatan bacaan terakhir, preferensi tampilan, dan statistik ngaji disimpan
            secara lokal tanpa akun cloud, Anda dapat memindahkannya ke HP baru melalui berkas JSON:
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Backup (Ekspor JSON)</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                <li>Buka menu <strong>Pengaturan → Backup &amp; Restore</strong>.</li>
                <li>Ketuk <strong>Ekspor Data ke JSON</strong>.</li>
                <li>Simpan berkas <code className="font-mono">quran-digital-backup.json</code> ke penyimpanan lokal atau Google Drive pribadi Anda.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Restore (Impor JSON)</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                <li>Buka <strong>Pengaturan → Backup &amp; Restore</strong> di perangkat tujuan.</li>
                <li>Ketuk <strong>Impor dari JSON</strong> dan pilih berkas backup Anda.</li>
                <li>Konfirmasi pemulihan—bookmark dan statistik ngaji langsung kembali seperti semula.</li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
