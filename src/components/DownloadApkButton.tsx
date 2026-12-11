"use client";

import { useState } from "react";

interface DownloadApkButtonProps {
  apkUrl: string | null;
  versionName: string | null;
  className?: string;
  label?: string;
}

export function DownloadApkButton({
  apkUrl,
  versionName,
  className = "",
  label = "Download APK",
}: DownloadApkButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    if (!apkUrl || loading) return;
    setLoading(true);
    try {
      await fetch("/api/analytics/traffic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "apk_download",
          path: window.location.pathname || "/",
          appVersion: versionName,
          referrer: document.referrer || null,
          timestamp: new Date().toISOString(),
        }),
        keepalive: true,
      }).catch(() => {
        // Tetap lanjutkan unduhan walau logging gagal.
      });

      const anchor = document.createElement("a");
      anchor.href = apkUrl;
      anchor.rel = "noopener noreferrer";
      anchor.target = "_blank";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } finally {
      setLoading(false);
    }
  }

  if (!apkUrl) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal/15 px-6 py-3.5 text-sm font-semibold text-charcoal/60 dark:bg-paper/10 dark:text-paper/50 cursor-not-allowed ${className}`}
      >
        Rilis APK belum tersedia
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-deep px-6 py-3.5 text-sm font-semibold text-paper shadow-sm transition hover:bg-emerald-hover active:scale-[0.99] disabled:opacity-70 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
      </svg>
      <span>{loading ? "Menyiapkan unduhan..." : label}</span>
      {versionName && (
        <span className="rounded-md bg-paper/15 px-2 py-0.5 text-xs font-medium text-paper">
          v{versionName}
        </span>
      )}
    </button>
  );
}
