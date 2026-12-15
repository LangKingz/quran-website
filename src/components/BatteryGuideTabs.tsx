"use client";

import { useState } from "react";

const oemGuides = [
  {
    id: "xiaomi",
    label: "Xiaomi / POCO",
    os: "MIUI / HyperOS",
    steps: [
      "Buka Pengaturan → Aplikasi → Kelola Aplikasi → Al-Qur'an Digital.",
      "Aktifkan Mulai Otomatis (Autostart).",
      "Masuk ke Penghemat Baterai → pilih Tidak ada pembatasan (No restrictions).",
      "Pada menu Notifikasi, pastikan izin suara, getar, dan tampil di layar kunci aktif.",
    ],
  },
  {
    id: "oppo",
    label: "OPPO / Realme",
    os: "ColorOS / Realme UI",
    steps: [
      "Buka Pengaturan → Manajemen Aplikasi → Daftar Aplikasi → Al-Qur'an Digital.",
      "Ketuk Penggunaan Baterai → aktifkan Izinkan aktivitas latar belakang & Izinkan mulai otomatis.",
      "Kunci aplikasi di Recent Apps (ketuk ikon titik tiga → Kunci) agar proses adzan tidak dihentikan sistem.",
    ],
  },
  {
    id: "vivo",
    label: "Vivo / iQOO",
    os: "Funtouch OS",
    steps: [
      "Buka Pengaturan → Baterai → Konsumsi daya latar belakang tinggi → aktifkan untuk Al-Qur'an Digital.",
      "Masuk ke Aplikasi → Al-Qur'an Digital → Izin → aktifkan Mulai Otomatis.",
      "Pastikan mode Jangan Ganggu (DND) tidak membisukan kanal notifikasi alarm shalat.",
    ],
  },
  {
    id: "samsung",
    label: "Samsung",
    os: "One UI",
    steps: [
      "Buka Pengaturan → Aplikasi → Al-Qur'an Digital → Baterai → pilih Tidak dibatasi (Unrestricted).",
      "Buka Pengaturan → Perawatan Perangkat → Baterai → Batas penggunaan latar belakang.",
      "Tambahkan Al-Qur'an Digital ke daftar Aplikasi yang tidak pernah tidur (Never sleeping apps).",
    ],
  },
] as const;

export function BatteryGuideTabs() {
  const [activeId, setActiveId] = useState<(typeof oemGuides)[number]["id"]>("xiaomi");
  const current = oemGuides.find((g) => g.id === activeId) ?? oemGuides[0];

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {oemGuides.map((guide) => {
          const active = guide.id === activeId;
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => setActiveId(guide.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "bg-emerald-deep text-paper shadow-xs"
                  : "border border-charcoal/15 bg-paper text-charcoal/75 hover:border-emerald-deep/40 hover:text-emerald-deep dark:border-paper/15 dark:bg-charcoal dark:text-paper/75 dark:hover:border-gold/40 dark:hover:text-gold"
              }`}
            >
              {guide.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-charcoal/10 bg-paper p-5 dark:border-paper/10 dark:bg-charcoal">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-emerald-deep dark:text-gold">{current.label}</h3>
          <span className="rounded-md bg-emerald-deep/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-deep dark:bg-gold/15 dark:text-gold">
            {current.os}
          </span>
        </div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-charcoal/80 dark:text-paper/80">
          {current.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
