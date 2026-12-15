import type { Metadata } from "next";
import { BatteryGuideTabs } from "@/components/BatteryGuideTabs";
import { DownloadApkButton } from "@/components/DownloadApkButton";
import { DEFAULT_RELEASE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Panduan Pengguna",
  description:
    "Panduan langkah demi langkah instalasi APK Al-Qur'an Digital, Mode Suara vs Mode Baca, pengaturan Adzan & Battery Optimization Xiaomi/Oppo/Vivo/Samsung, serta Backup/Restore JSON.",
};

export default function PanduanPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <header className="border-b border-charcoal/10 pb-8 dark:border-paper/10">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-deep dark:text-gold">
          Panduan Pengguna
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-4xl">
          Panduan Lengkap Al-Qur&apos;an Digital
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-base">
          Ikuti panduan langkah demi langkah berikut untuk menginstal APK dengan aman, memilih mode membaca,
          memastikan adzan berbunyi tepat waktu, dan mencadangkan data ngaji Anda.
        </p>

        {/* Daftar isi cepat */}
        <nav aria-label="Daftar isi panduan" className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
          {[
            { href: "#instalasi", label: "1. Instalasi APK" },
            { href: "#reader", label: "2. Mode Suara vs Baca" },
            { href: "#adzan", label: "3. Adzan & Baterai" },
            { href: "#backup", label: "4. Backup & Restore JSON" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl border border-charcoal/15 bg-paper-elevated px-3 py-1.5 text-charcoal/80 transition hover:border-emerald-deep hover:text-emerald-deep dark:border-paper/15 dark:bg-charcoal-elevated dark:text-paper/80 dark:hover:border-gold dark:hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-10 space-y-8">
        {/* 1. Instalasi APK */}
        <section
          id="instalasi"
          className="scroll-mt-24 rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-charcoal dark:text-paper">
              1. Cara Mengizinkan &amp; Menginstal File APK
            </h2>
            <DownloadApkButton
              apkUrl={DEFAULT_RELEASE.apkUrl}
              versionName={DEFAULT_RELEASE.versionName}
              label="Download Quran.apk"
              variant="secondary"
              className="px-4 py-2 text-xs"
            />
          </div>

          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-charcoal/80 dark:text-paper/80">
            <li>
              Unduh berkas{" "}
              <code className="rounded bg-charcoal/10 px-1.5 py-0.5 font-mono text-xs dark:bg-paper/10">
                Quran.apk
              </code>{" "}
              melalui tombol Download APK di atas atau dari halaman beranda.
            </li>
            <li>
              Buka berkas APK dari panel notifikasi unduhan atau melalui folder <strong>Download</strong> di File
              Manager.
            </li>
            <li>
              Jika Android menampilkan dialog keamanan <em>&ldquo;For your security, your phone isn&apos;t allowed to
              install unknown apps&rdquo;</em>, ketuk <strong>Pengaturan (Settings)</strong> lalu aktifkan{" "}
              <strong>Izinkan dari sumber ini (Allow from this source)</strong>.
            </li>
            <li>
              Kembali ke layar instalasi, ketuk <strong>Instal</strong>, dan tunggu beberapa detik hingga selesai.
            </li>
          </ol>
        </section>

        {/* 2. Mode Suara vs Mode Baca */}
        <section
          id="reader"
          className="scroll-mt-24 rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8"
        >
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            2. Memakai Mode Suara vs Mode Baca di Reader
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Reader mushaf menyediakan dua mode utama yang bisa diganti kapan saja lewat bilah atas halaman surah:
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-deep/20 bg-paper p-5 dark:border-gold/20 dark:bg-charcoal">
              <span className="inline-block rounded-md bg-emerald-deep/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                Tilawah Mandiri
              </span>
              <h3 className="mt-2.5 text-base font-bold text-charcoal dark:text-paper">Mode Baca</h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Menampilkan mushaf teks menyatu klik per ayat. Ketuk ayat untuk menampilkan terjemahan Kemenag RI,
                menyalin ayat, atau menandai bacaan terakhir. Pilih gaya <strong>Mode Buku</strong> (geser halaman)
                atau <strong>Scroll Bebas</strong> (gulir vertikal) dari pengaturan tampilan.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-deep/20 bg-paper p-5 dark:border-gold/20 dark:bg-charcoal">
              <span className="inline-block rounded-md bg-emerald-deep/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                Murojaah &amp; Simak
              </span>
              <h3 className="mt-2.5 text-base font-bold text-charcoal dark:text-paper">Mode Suara</h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Dirancang untuk mendengarkan murattal sambil menyimak bacaan. Ketuk ayat awal untuk mulai memutar;
                audio berjalan berurutan antar ayat sekaligus menyorot otomatis ayat yang sedang dibacakan.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Suara Adzan & Battery Optimization */}
        <section
          id="adzan"
          className="scroll-mt-24 rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8"
        >
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            3. Mengatur Suara Adzan &amp; Pengecualian Battery Optimization
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Buka tab <strong>Jadwal Shalat → Pengaturan Adzan</strong> untuk memilih salah satu dari{" "}
            <strong>4 suara adzan offline</strong>. Agar pengingat waktu shalat tidak tertunda oleh sistem
            penghemat baterai Android, pilih merek HP Anda di bawah ini dan ikuti langkahnya:
          </p>

          <BatteryGuideTabs />
        </section>

        {/* 4. Backup & Restore JSON */}
        <section
          id="backup"
          className="scroll-mt-24 rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8"
        >
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            4. Cara Backup &amp; Restore Data (JSON)
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Karena aplikasi tidak mewajibkan login cloud, semua bookmark, bacaan terakhir, dan statistik ngaji
            disimpan lokal. Gunakan fitur Backup/Restore JSON saat ingin pindah perangkat:
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Backup (Ekspor JSON)</h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                <li>Masuk ke <strong>Pengaturan → Backup &amp; Restore</strong>.</li>
                <li>Ketuk <strong>Ekspor Data ke JSON</strong>.</li>
                <li>
                  Simpan berkas <code className="font-mono">quran-digital-backup.json</code> ke penyimpanan lokal
                  atau Google Drive pribadi Anda.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Restore (Impor JSON)</h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                <li>Buka <strong>Pengaturan → Backup &amp; Restore</strong> di HP baru.</li>
                <li>Ketuk <strong>Impor dari JSON</strong> dan pilih berkas backup Anda.</li>
                <li>Konfirmasi pemulihan—seluruh bookmark dan statistik ngaji otomatis kembali.</li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
