import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dokumentasi Teknis",
  description:
    "Arsitektur teknis Al-Qur'an Digital (com.quran.digital): sumber data API resmi, penyimpanan offline-first Room, dan kebijakan privasi tanpa pelacakan sensitif.",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <header className="border-b border-charcoal/10 pb-8 dark:border-paper/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-deep dark:text-gold">
          Dokumentasi Teknis
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-4xl">
          Arsitektur Aplikasi &amp; Kebijakan Privasi
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-base">
          Penjelasan transparan mengenai cara aplikasi Android{" "}
          <code className="rounded bg-charcoal/10 px-1.5 py-0.5 font-mono text-xs dark:bg-paper/10">
            com.quran.digital
          </code>{" "}
          mengambil data, menyimpannya secara lokal dengan Room, dan menjaga privasi pengguna.
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {/* 1. Sumber Data API */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">1. Sumber Data &amp; Integrasi API</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Seluruh konten keagamaan diambil dari sumber tepercaya di Indonesia agar konsisten dengan standar
            bacaan dan jadwal ibadah masyarakat:
          </p>
          <ul className="mt-4 space-y-3 text-sm text-charcoal/80 dark:text-paper/80">
            <li className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">Kementerian Agama RI:</strong> Standar teks
              mushaf Al-Qur&apos;an dan terjemahan resmi berbahasa Indonesia.
            </li>
            <li className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">Bimas Islam Kemenag RI:</strong> Endpoint
              jadwal shalat bulanan per kabupaten/kota di seluruh Indonesia (Subuh, Terbit, Dhuha, Dzuhur, Ashar,
              Maghrib, Isya).
            </li>
            <li className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">EQuran.id:</strong> Antarmuka API untuk daftar
              114 surah, ayat, transliterasi Latin, tafsir ringkas, serta tautan audio murattal per ayat/surah.
            </li>
          </ul>
        </section>

        {/* 2. Mekanisme Offline-First Room */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            2. Mekanisme Offline-First dengan Android Room
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Aplikasi dibangun dengan prinsip <em>offline-first</em> menggunakan{" "}
            <strong className="text-charcoal dark:text-paper">Android Room (SQLite)</strong> sebagai{" "}
            <em>single source of truth</em> di perangkat:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">Cache Mushaf &amp; Jadwal</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Surah yang telah dibuka dan jadwal shalat bulanan langsung disimpan ke tabel Room. Saat offline,
                UI membaca langsung dari database lokal tanpa menunggu jaringan.
              </p>
            </div>
            <div className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">4 Audio Adzan Lokal</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Keempat berkas suara adzan dibundel di dalam aset aplikasi sehingga alarm shalat tetap berbunyi
                walau perangkat dalam mode pesawat atau tanpa koneksi data.
              </p>
            </div>
            <div className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">
                Bookmark, Tasbih &amp; Statistik
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Riwayat bacaan terakhir, penanda ayat, hitungan tasbih, dan log statistik ngaji disimpan lokal
                dan dapat diekspor/diimpor kapan saja melalui berkas JSON.
              </p>
            </div>
            <div className="rounded-xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">AlarmManager &amp; WorkManager</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75 dark:text-paper/75">
                Penjadwalan notifikasi shalat menggunakan exact alarm sistem agar tepat waktu, disertai pembaruan
                jadwal otomatis di latar belakang setiap pergantian bulan.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Kebijakan Privasi */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            3. Kebijakan Privasi Tanpa Pelacakan Sensitif
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75">
            Al-Qur&apos;an Digital dirancang untuk ibadah yang tenang tanpa pengumpulan data pribadi:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-charcoal/80 dark:text-paper/80">
            <li>
              <strong>Tidak ada akun wajib &amp; tidak ada iklan pihak ketiga:</strong> Pengguna tidak perlu
              mendaftar menggunakan email, nomor telepon, atau media sosial.
            </li>
            <li>
              <strong>Tidak menyimpan lokasi GPS presisi di server:</strong> Penentuan kota jadwal shalat dan arah
              kiblat diproses di perangkat; jika ada ringkasan statistik, hanya nama kabupaten/kota dan versi
              aplikasi yang dicatat tanpa koordinat rumah atau identitas personal.
            </li>
            <li>
              <strong>Analitik web ramah privasi:</strong> Website pendamping ini hanya mencatat kunjungan halaman
              dan klik unduhan APK secara agregat. Alamat IP tidak pernah disimpan mentah—hanya di-hash harian
              bersama salt acak untuk menghitung pengunjung unik.
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-deep/20 bg-emerald-deep/5 p-6 dark:border-gold/25 dark:bg-gold/5">
        <div>
          <p className="text-sm font-bold text-charcoal dark:text-paper">Butuh panduan pemakaian harian?</p>
          <p className="mt-1 text-xs text-charcoal/70 dark:text-paper/70">
            Lihat langkah instalasi APK, pengaturan Adzan di berbagai merek HP, dan cara Backup/Restore JSON.
          </p>
        </div>
        <Link
          href="/panduan"
          className="rounded-xl bg-emerald-deep px-4 py-2.5 text-xs font-semibold text-paper transition hover:bg-emerald-hover"
        >
          Buka Panduan Pengguna
        </Link>
      </div>
    </div>
  );
}
