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
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-deep dark:text-gold">
          Dokumentasi Teknis
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal dark:text-paper sm:text-4xl">
          Arsitektur Offline-First &amp; Privasi
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 dark:text-paper/75 sm:text-base">
          Transparansi penuh mengenai sumber data API, penyimpanan lokal Android Room, dan komitmen privasi pada
          aplikasi{" "}
          <code className="rounded bg-charcoal/10 px-1.5 py-0.5 font-mono text-xs dark:bg-paper/10">
            com.quran.digital
          </code>
          .
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {/* Diagram Alur Offline-First */}
        <section className="rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">1. Alur Arsitektur Offline-First</h2>
          <p className="mt-2 text-sm text-charcoal/75 dark:text-paper/75">
            Aplikasi menempatkan <strong>Android Room (SQLite)</strong> sebagai <em>single source of truth</em>{" "}
            agar tampilan mushaf dan jadwal shalat selalu instan meski tanpa koneksi data:
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <p className="font-mono text-[11px] font-bold text-emerald-deep dark:text-gold">STEP 1 · SUMBER</p>
              <p className="mt-1 text-sm font-bold">API Resmi &amp; Aset Lokal</p>
              <p className="mt-1 text-xs text-charcoal/70 dark:text-paper/70">
                EQuran.id (mushaf &amp; audio), Bimas Islam Kemenag RI (jadwal shalat), serta 4 audio Adzan offline
                di dalam APK.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-deep/30 bg-emerald-deep/5 p-4 dark:border-gold/30 dark:bg-gold/5">
              <p className="font-mono text-[11px] font-bold text-emerald-deep dark:text-gold">STEP 2 · PENYIMPANAN</p>
              <p className="mt-1 text-sm font-bold">Android Room (SQLite)</p>
              <p className="mt-1 text-xs text-charcoal/70 dark:text-paper/70">
                Cache 114 surah, jadwal shalat bulanan, bookmark, riwayat bacaan terakhir, tasbih, dan statistik
                ngaji harian.
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <p className="font-mono text-[11px] font-bold text-emerald-deep dark:text-gold">STEP 3 · ANTARMUKA</p>
              <p className="mt-1 text-sm font-bold">UI Reader &amp; AlarmManager</p>
              <p className="mt-1 text-xs text-charcoal/70 dark:text-paper/70">
                UI membaca langsung dari Room; AlarmManager menjadwalkan adzan tepat waktu bahkan saat perangkat
                offline.
              </p>
            </div>
          </div>
        </section>

        {/* Sumber Data API */}
        <section className="rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">2. Rincian Sumber Data Resmi</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-charcoal/10 text-charcoal/60 dark:border-paper/10 dark:text-paper/60">
                  <th className="py-2.5 pr-4 font-bold">Sumber</th>
                  <th className="py-2.5 pr-4 font-bold">Cakupan Data</th>
                  <th className="py-2.5 font-bold">Mekanisme Cache</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 text-charcoal/80 dark:divide-paper/10 dark:text-paper/80">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-emerald-deep dark:text-gold">Kementerian Agama RI</td>
                  <td className="py-3 pr-4">Standar teks Al-Qur&apos;an &amp; terjemahan bahasa Indonesia</td>
                  <td className="py-3">Disimpan lokal pada database Room</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-emerald-deep dark:text-gold">
                    Bimas Islam Kemenag RI
                  </td>
                  <td className="py-3 pr-4">Jadwal shalat 5 waktu &amp; imsakiyah per kabupaten/kota</td>
                  <td className="py-3">Sinkronisasi bulanan &amp; cache lokal</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-emerald-deep dark:text-gold">EQuran.id</td>
                  <td className="py-3 pr-4">API 114 surah, transliterasi, tafsir ringkas, &amp; murattal</td>
                  <td className="py-3">Cache surah otomatis saat dibuka</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Kebijakan Privasi */}
        <section className="rounded-3xl border border-charcoal/10 bg-paper-elevated p-6 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-8">
          <h2 className="text-xl font-bold text-charcoal dark:text-paper">
            3. Kebijakan Privasi Tanpa Pelacakan Sensitif
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal/80 dark:text-paper/80">
            <li className="rounded-2xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">Tanpa akun wajib &amp; tanpa SDK iklan:</strong>{" "}
              Pengguna tidak diminta email, nomor HP, atau data identitas pribadi untuk memakai seluruh fitur.
            </li>
            <li className="rounded-2xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">Lokasi tidak dilacak:</strong> Arah kiblat
              dihitung langsung di perangkat menggunakan sensor lokal; data jadwal shalat cukup berdasarkan nama
              kabupaten/kota.
            </li>
            <li className="rounded-2xl border border-charcoal/10 bg-paper p-4 dark:border-paper/10 dark:bg-charcoal">
              <strong className="text-emerald-deep dark:text-gold">Analitik web agregat &amp; ter-hash:</strong>{" "}
              Website pendamping hanya menghitung kunjungan halaman dan klik unduhan APK. IP mentah tidak pernah
              disimpan di database—hanya di-hash harian bersama salt rahasia server.
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-deep/20 bg-emerald-deep/5 p-6 dark:border-gold/25 dark:bg-gold/5">
        <div>
          <p className="text-sm font-bold text-charcoal dark:text-paper">Ingin tahu cara instalasi &amp; setting Adzan?</p>
          <p className="mt-1 text-xs text-charcoal/70 dark:text-paper/70">
            Buka halaman Panduan Pengguna untuk langkah detail di HP Xiaomi, OPPO, Vivo, dan Samsung.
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
