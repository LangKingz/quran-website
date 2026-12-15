import "server-only";

import { DEFAULT_APK_URL, DEFAULT_RELEASE, GITHUB_RELEASE_PAGE_URL, GITHUB_REPO } from "@/lib/constants";
import type { AppRelease } from "@/lib/types";

interface GitHubAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  updated_at?: string;
}

interface GitHubReleaseApi {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  html_url: string;
  published_at: string | null;
  created_at: string;
  assets: GitHubAsset[];
}

export interface GitHubReleaseInfo extends AppRelease {
  htmlUrl: string;
  tagName: string;
  githubDownloads: number;
  assetName: string | null;
}

function extractVersionName(tagName: string, title: string | null, body: string | null): string {
  const candidates = [tagName, title ?? "", body ?? ""];
  for (const text of candidates) {
    const match = text.match(/v?(\d+\.\d+(?:\.\d+)?)/i);
    if (match?.[1]) return match[1];
  }
  const cleanTag = tagName.replace(/^v/i, "").trim();
  return cleanTag || DEFAULT_RELEASE.versionName;
}

function deriveVersionCode(versionName: string, fallbackId: number): number {
  const parts = versionName.split(".").map((n) => Number.parseInt(n, 10));
  if (parts.length >= 2 && parts.every((n) => Number.isFinite(n))) {
    const major = parts[0] ?? 1;
    const minor = parts[1] ?? 0;
    const patch = parts[2] ?? 0;
    return major * 10000 + minor * 100 + patch;
  }
  return Math.max(1, fallbackId % 100000);
}

function mapGitHubRelease(rel: GitHubReleaseApi, isLatest: boolean): GitHubReleaseInfo {
  const apkAsset = rel.assets.find((a) => a.name.toLowerCase().endsWith(".apk")) ?? null;
  const versionName = extractVersionName(rel.tag_name, rel.name, rel.body);
  const publishedAt = apkAsset?.updated_at ?? rel.published_at ?? rel.created_at;

  return {
    id: `gh-${rel.id}`,
    versionName,
    versionCode: deriveVersionCode(versionName, rel.id),
    changelog: rel.body?.trim() || DEFAULT_RELEASE.changelog,
    apkUrl: apkAsset?.browser_download_url ?? DEFAULT_APK_URL,
    storagePath: null,
    fileSizeBytes: apkAsset?.size ?? null,
    minAndroid: DEFAULT_RELEASE.minAndroid,
    isLatest,
    publishedAt,
    createdAt: rel.created_at,
    updatedAt: publishedAt,
    htmlUrl: rel.html_url || GITHUB_RELEASE_PAGE_URL,
    tagName: rel.tag_name,
    githubDownloads: apkAsset?.download_count ?? 0,
    assetName: apkAsset?.name ?? "Quran.apk",
  };
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "quran-digital-website",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/**
 * Mengambil daftar rilis dari GitHub Releases repo `LangKingz/quran-website`.
 * Hasil di-cache 5 menit agar cepat dan hemat kuota GitHub API.
 */
export async function fetchGitHubReleases(bypassCache = false): Promise<GitHubReleaseInfo[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=10`, {
      headers: githubHeaders(),
      ...(bypassCache ? { cache: "no-store" as const } : { next: { revalidate: 300 } }),
    });

    if (!res.ok) return [];
    const raw = (await res.json()) as GitHubReleaseApi[];
    if (!Array.isArray(raw)) return [];

    const published = raw.filter((r) => !r.draft);
    return published.map((rel, idx) => mapGitHubRelease(rel, idx === 0));
  } catch {
    return [];
  }
}

/**
 * Mengambil rilis terbaru langsung dari GitHub Releases.
 * Selalu fallback aman ke DEFAULT_RELEASE (tag `Quran`) bila GitHub API sedang limit/offline.
 */
export async function getLatestGitHubRelease(): Promise<GitHubReleaseInfo> {
  const releases = await fetchGitHubReleases(false);
  if (releases.length > 0) {
    // Prioritaskan rilis terbaru yang memiliki file .apk
    return releases.find((r) => r.apkUrl.toLowerCase().endsWith(".apk")) ?? releases[0];
  }

  return {
    ...DEFAULT_RELEASE,
    htmlUrl: GITHUB_RELEASE_PAGE_URL,
    tagName: "Quran",
    githubDownloads: 0,
    assetName: "Quran.apk",
  };
}
