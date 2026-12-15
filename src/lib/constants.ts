import type { AppRelease } from "@/lib/types";

export const GITHUB_REPO = "LangKingz/quran-website";
export const GITHUB_RELEASE_TAG = "Quran";
export const GITHUB_RELEASE_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases/tag/${GITHUB_RELEASE_TAG}`;
export const DEFAULT_APK_URL = `https://github.com/${GITHUB_REPO}/releases/download/${GITHUB_RELEASE_TAG}/Quran.apk`;

/**
 * Rilis bawaan sebagai fallback otomatis bila GitHub API sedang rate-limit
 * atau tidak terjangkau.
 */
export const DEFAULT_RELEASE: AppRelease = {
  id: "github-release-quran",
  versionName: "1.0.0",
  versionCode: 1,
  changelog:
    "- Mushaf teks menyatu klik per ayat (Mode Buku & Scroll Bebas)\n- Jadwal Shalat resmi Bimas Islam Kemenag RI dengan animasi langit\n- 4 suara Adzan offline, Kompas Kiblat, Tasbih Haptic & Statistik Ngaji\n- Backup & Restore data lokal via JSON",
  apkUrl: DEFAULT_APK_URL,
  storagePath: null,
  fileSizeBytes: null,
  minAndroid: "8.0",
  isLatest: true,
  publishedAt: "2026-12-01T00:00:00.000Z",
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
};

/**
 * Mengembalikan URL situs yang selalu valid untuk Next.js `metadataBase`,
 * sehingga build/deploy tidak pernah gagal walau NEXT_PUBLIC_SITE_URL kosong.
 */
export function resolveSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol);
  } catch {
    return new URL("http://localhost:3000");
  }
}
