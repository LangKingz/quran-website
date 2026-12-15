"use client";

import { useState } from "react";
import { DEFAULT_APK_URL } from "@/lib/constants";

interface DownloadApkButtonProps {
  apkUrl?: string | null;
  versionName?: string | null;
  className?: string;
  label?: string;
  variant?: "primary" | "secondary";
}

export function DownloadApkButton({
  apkUrl,
  versionName,
  className = "",
  label = "Download APK",
  variant = "primary",
}: DownloadApkButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const resolvedUrl = apkUrl?.trim() || DEFAULT_APK_URL;

  function handleDownloadClick() {
    setDownloading(true);

    const payload = JSON.stringify({
      type: "apk_download",
      path: typeof window !== "undefined" ? window.location.pathname || "/" : "/",
      appVersion: versionName ?? null,
      referrer: typeof document !== "undefined" ? document.referrer || null : null,
      timestamp: new Date().toISOString(),
    });

    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        navigator.sendBeacon(
          "/api/analytics/traffic",
          new Blob([payload], { type: "application/json" })
        );
      } else {
        void fetch("/api/analytics/traffic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Abaikan kegagalan analitik agar proses unduhan tetap mulus.
    }

    setTimeout(() => setDownloading(false), 1800);
  }

  const baseStyle =
    variant === "primary"
      ? "bg-emerald-deep text-paper shadow-md shadow-emerald-deep/20 hover:bg-emerald-hover dark:shadow-black/30"
      : "border border-emerald-deep/30 bg-paper-elevated text-emerald-deep hover:border-emerald-deep hover:bg-emerald-deep/5 dark:border-gold/35 dark:bg-charcoal-elevated dark:text-gold dark:hover:bg-gold/10";

  return (
    <a
      href={resolvedUrl}
      download="Quran.apk"
      rel="noopener noreferrer"
      onClick={handleDownloadClick}
      className={`inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold transition active:scale-[0.99] ${baseStyle} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
      </svg>
      <span>{downloading ? "Memulai Unduhan..." : label}</span>
      {versionName && (
        <span
          className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${
            variant === "primary"
              ? "bg-paper/15 text-paper"
              : "bg-emerald-deep/10 text-emerald-deep dark:bg-gold/15 dark:text-gold"
          }`}
        >
          v{versionName}
        </span>
      )}
    </a>
  );
}
