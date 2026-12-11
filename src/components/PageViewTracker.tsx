"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function PageViewTracker({ appVersion }: { appVersion?: string | null }) {
  const pathname = usePathname();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/analytics/traffic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "page_view",
        path: pathname || "/",
        appVersion: appVersion ?? null,
        referrer: document.referrer || null,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
      signal: controller.signal,
    }).catch(() => {
      // Gagal kirim analitik tidak boleh mengganggu pengalaman baca pengguna.
    });

    return () => controller.abort();
  }, [pathname, appVersion]);

  return null;
}
