"use client";

import { useState } from "react";

type ScreenTab = "mushaf" | "shalat" | "ibadah";

const ayatList = [
  {
    num: 1,
    arabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
    marker: "﴿١﴾",
    translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.",
  },
  {
    num: 2,
    arabic: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ",
    marker: "﴿٢﴾",
    translation: "Segala puji bagi Allah, Tuhan seluruh alam.",
  },
  {
    num: 3,
    arabic: "الرَّحْمٰنِ الرَّحِيْمِ",
    marker: "﴿٣﴾",
    translation: "Yang Maha Pengasih, Maha Penyayang.",
  },
];

const prayerTimes = [
  { name: "Subuh", time: "04:21", active: false },
  { name: "Dzuhur", time: "11:48", active: false },
  { name: "Ashar", time: "15:11", active: true },
  { name: "Maghrib", time: "17:56", active: false },
  { name: "Isya", time: "19:09", active: false },
];

export function PhoneShowcase() {
  const [tab, setTab] = useState<ScreenTab>("mushaf");
  const [selectedAyat, setSelectedAyat] = useState<number>(1);
  const [tasbihCount, setTasbihCount] = useState<number>(33);

  const currentAyat = ayatList.find((a) => a.num === selectedAyat) ?? ayatList[0];

  return (
    <div className="mx-auto w-full max-w-[330px]">
      {/* Frame Smartphone Android */}
      <div className="relative rounded-[2.6rem] border-[7px] border-charcoal bg-charcoal p-2 shadow-2xl shadow-charcoal/20 dark:border-charcoal-muted dark:bg-black dark:shadow-black/50">
        {/* Camera Punch-Hole */}
        <div className="mx-auto mb-1.5 flex h-5 w-24 items-center justify-center rounded-full bg-black/80">
          <span className="h-2 w-2 rounded-full bg-charcoal-muted ring-1 ring-white/10" />
        </div>

        {/* Layar Aplikasi */}
        <div className="overflow-hidden rounded-[2rem] bg-paper text-charcoal dark:bg-charcoal-elevated dark:text-paper">
          {/* Status bar mini */}
          <div className="flex items-center justify-between bg-emerald-deep px-4 py-2.5 text-[11px] font-medium text-paper">
            <span>Al-Qur&apos;an Digital</span>
            <span className="rounded-full bg-paper/15 px-2 py-0.5 text-[10px]">Offline Ready</span>
          </div>

          {/* Konten Layar */}
          <div className="min-h-[345px] p-4">
            {tab === "mushaf" && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-emerald-deep dark:text-gold">1. Al-Fatihah</span>
                  <span className="rounded-md bg-emerald-deep/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                    Mode Buku · Klik Ayat
                  </span>
                </div>

                {/* Teks menyatu klik per ayat */}
                <div
                  dir="rtl"
                  className="rounded-2xl border border-gold/30 bg-paper-elevated p-3.5 text-right text-xl leading-[2.2] shadow-inner dark:border-gold/20 dark:bg-charcoal"
                >
                  {ayatList.map((ayat) => {
                    const active = ayat.num === selectedAyat;
                    return (
                      <button
                        key={ayat.num}
                        type="button"
                        onClick={() => setSelectedAyat(ayat.num)}
                        className={`mx-0.5 inline rounded-lg px-1 transition ${
                          active
                            ? "bg-emerald-deep/15 text-emerald-deep dark:bg-gold/20 dark:text-gold"
                            : "hover:bg-charcoal/5 dark:hover:bg-paper/5"
                        }`}
                      >
                        {ayat.arabic}{" "}
                        <span className="text-base text-gold">{ayat.marker}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Kartu terjemahan ayat terpilih */}
                <div className="rounded-xl border border-charcoal/10 bg-paper-elevated p-3 dark:border-paper/10 dark:bg-charcoal">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-emerald-deep dark:text-gold">
                    <span>Terjemahan Kemenag · Ayat {currentAyat.num}</span>
                    <span>Ketuk ayat lain</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal/80 dark:text-paper/80">
                    &ldquo;{currentAyat.translation}&rdquo;
                  </p>
                </div>
              </div>
            )}

            {tab === "shalat" && (
              <div className="space-y-3">
                {/* Kartu Animasi Langit */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1F6E58] via-[#184E43] to-[#0E2A26] p-4 text-paper">
                  <div className="flex items-center justify-between text-[10px] opacity-85">
                    <span>Jakarta Pusat · Kemenag RI</span>
                    <span className="rounded-full bg-gold/25 px-2 py-0.5 text-gold">Adzan Offline</span>
                  </div>
                  <p className="mt-3 text-xs opacity-80">Menuju Ashar</p>
                  <p className="text-2xl font-extrabold tracking-tight">15:11 WIB</p>
                  <p className="mt-1 text-[11px] text-gold">4 suara muadzin siap tanpa internet</p>
                </div>

                {/* Daftar 5 Waktu */}
                <div className="divide-y divide-charcoal/10 rounded-xl border border-charcoal/10 bg-paper-elevated px-3 dark:divide-paper/10 dark:border-paper/10 dark:bg-charcoal">
                  {prayerTimes.map((p) => (
                    <div
                      key={p.name}
                      className={`flex items-center justify-between py-2 text-xs ${
                        p.active ? "font-bold text-emerald-deep dark:text-gold" : "text-charcoal/75 dark:text-paper/75"
                      }`}
                    >
                      <span>{p.name}</span>
                      <span className="font-mono">{p.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "ibadah" && (
              <div className="space-y-3">
                {/* Kompas Kiblat mini */}
                <div className="flex items-center justify-between rounded-2xl border border-charcoal/10 bg-paper-elevated p-3.5 dark:border-paper/10 dark:bg-charcoal">
                  <div>
                    <p className="text-[11px] font-semibold text-emerald-deep dark:text-gold">Kompas Kiblat</p>
                    <p className="mt-0.5 text-lg font-extrabold">295° Barat Laut</p>
                    <p className="text-[10px] text-charcoal/60 dark:text-paper/60">Sensor terkalibrasi</p>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-deep/30 bg-emerald-deep/10 dark:border-gold/40 dark:bg-gold/10">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7 -rotate-45 text-emerald-deep dark:text-gold"
                      fill="currentColor"
                    >
                      <path d="M12 2 16 14 12 11 8 14 12 2Z" />
                    </svg>
                  </div>
                </div>

                {/* Tasbih Haptic interaktif */}
                <div className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-4 text-center dark:border-paper/10 dark:bg-charcoal">
                  <p className="text-[11px] font-semibold text-charcoal/60 dark:text-paper/60">
                    Tasbih Haptic (Coba Klik)
                  </p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-emerald-deep dark:text-gold">
                    {tasbihCount}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTasbihCount((c) => c + 1)}
                      className="rounded-xl bg-emerald-deep px-4 py-2 text-xs font-semibold text-paper transition hover:bg-emerald-hover active:scale-95"
                    >
                      + Dzikir
                    </button>
                    <button
                      type="button"
                      onClick={() => setTasbihCount(0)}
                      className="rounded-xl border border-charcoal/15 px-3 py-2 text-xs font-semibold text-charcoal/70 hover:text-charcoal dark:border-paper/15 dark:text-paper/70"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation Bar di dalam mockup HP */}
          <div className="grid grid-cols-3 border-t border-charcoal/10 bg-paper-elevated p-1.5 text-[11px] font-semibold dark:border-paper/10 dark:bg-charcoal">
            {(
              [
                { id: "mushaf", label: "Mushaf" },
                { id: "shalat", label: "Shalat" },
                { id: "ibadah", label: "Kiblat & Tasbih" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl py-2 transition ${
                  tab === item.id
                    ? "bg-emerald-deep text-paper"
                    : "text-charcoal/65 hover:text-emerald-deep dark:text-paper/65 dark:hover:text-gold"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-charcoal/55 dark:text-paper/55">
        Pratinjau interaktif — ketuk ayat, tab bawah, atau tombol tasbih di atas.
      </p>
    </div>
  );
}
