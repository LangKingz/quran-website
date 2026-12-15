"use client";

import { useState, type FormEvent } from "react";
import { GITHUB_RELEASE_PAGE_URL } from "@/lib/constants";
import { formatBytes, formatDateTimeId } from "@/lib/dates";
import type { AppRelease } from "@/lib/types";

interface GitHubReleaseItem extends AppRelease {
  htmlUrl: string;
  tagName: string;
  githubDownloads: number;
  assetName: string | null;
}

interface ReleaseManagerProps {
  releases: AppRelease[];
  onReleasesChange: (releases: AppRelease[]) => void;
}

export function ReleaseManager({ releases, onReleasesChange }: ReleaseManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [versionName, setVersionName] = useState("");
  const [versionCode, setVersionCode] = useState("");
  const [apkUrl, setApkUrl] = useState("");
  const [fileSizeBytes, setFileSizeBytes] = useState("");
  const [minAndroid, setMinAndroid] = useState("8.0");
  const [changelog, setChangelog] = useState("");
  const [isLatest, setIsLatest] = useState(true);
  const [checkingGithub, setCheckingGithub] = useState(false);
  const [githubReleases, setGithubReleases] = useState<GitHubReleaseItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function resetForm() {
    setEditingId(null);
    setVersionName("");
    setVersionCode("");
    setApkUrl("");
    setFileSizeBytes("");
    setMinAndroid("8.0");
    setChangelog("");
    setIsLatest(true);
  }

  function startEdit(release: AppRelease) {
    setEditingId(release.id);
    setVersionName(release.versionName);
    setVersionCode(String(release.versionCode));
    setApkUrl(release.apkUrl);
    setFileSizeBytes(release.fileSizeBytes ? String(release.fileSizeBytes) : "");
    setMinAndroid(release.minAndroid ?? "");
    setChangelog(release.changelog);
    setIsLatest(release.isLatest);
    setMessage(null);
  }

  function applyFromGitHub(gh: GitHubReleaseItem) {
    setEditingId(null);
    setVersionName(gh.versionName);
    setVersionCode(String(gh.versionCode));
    setApkUrl(gh.apkUrl);
    setFileSizeBytes(gh.fileSizeBytes ? String(gh.fileSizeBytes) : "");
    setMinAndroid(gh.minAndroid ?? "8.0");
    setChangelog(gh.changelog);
    setIsLatest(true);
    setMessage({ type: "ok", text: `Data rilis GitHub (${gh.tagName}) berhasil diisi ke form.` });
  }

  async function handleCheckGitHub() {
    setCheckingGithub(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/releases?source=github");
      const json = (await res.json()) as {
        ok: boolean;
        data?: { githubReleases: GitHubReleaseItem[] };
        error?: { message?: string };
      };
      if (!res.ok || !json.ok || !json.data) {
        setMessage({ type: "err", text: json.error?.message ?? "Gagal mengecek GitHub Releases." });
        return;
      }
      setGithubReleases(json.data.githubReleases);
      if (json.data.githubReleases.length === 0) {
        setMessage({
          type: "err",
          text: "Tidak ada rilis ditemukan atau GitHub API sedang rate-limit. Coba lagi beberapa menit lagi atau isi GITHUB_TOKEN di env.",
        });
      } else {
        applyFromGitHub(json.data.githubReleases[0]);
      }
    } catch {
      setMessage({ type: "err", text: "Gagal menghubungi server saat mengecek GitHub Releases." });
    } finally {
      setCheckingGithub(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        versionName: versionName.trim(),
        versionCode: Number(versionCode),
        apkUrl: apkUrl.trim(),
        storagePath: null,
        fileSizeBytes: fileSizeBytes.trim() ? Number(fileSizeBytes) : null,
        minAndroid: minAndroid.trim() || null,
        changelog: changelog.trim(),
        isLatest,
      };

      const res = await fetch("/api/admin/releases", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: { release: AppRelease };
        error?: { message?: string };
      };

      if (!res.ok || !json.ok || !json.data) {
        setMessage({ type: "err", text: json.error?.message ?? "Gagal menyimpan rilis." });
        return;
      }

      const listRes = await fetch("/api/admin/releases");
      const listJson = (await listRes.json()) as { ok: boolean; data?: { releases: AppRelease[] } };
      if (listJson.ok && listJson.data) {
        onReleasesChange(listJson.data.releases);
      }

      setMessage({
        type: "ok",
        text: editingId ? "Rilis berhasil diperbarui." : "Rilis baru berhasil dicatat.",
      });
      resetForm();
    } catch {
      setMessage({ type: "err", text: "Terjadi kesalahan jaringan saat menyimpan rilis." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-5 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-charcoal dark:text-paper">
            Manajemen Rilis APK (GitHub Releases)
          </h2>
          <p className="text-xs text-charcoal/60 dark:text-paper/60">
            Halaman utama otomatis mengecek rilis terbaru dari{" "}
            <a
              href={GITHUB_RELEASE_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-deep underline dark:text-gold"
            >
              GitHub Releases
            </a>
            .
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCheckGitHub}
            disabled={checkingGithub}
            className="rounded-xl border border-emerald-deep/30 bg-emerald-deep/10 px-3.5 py-2 text-xs font-semibold text-emerald-deep transition hover:bg-emerald-deep hover:text-paper disabled:opacity-60 dark:border-gold/30 dark:bg-gold/10 dark:text-gold dark:hover:bg-gold dark:hover:text-charcoal"
          >
            {checkingGithub ? "Mengecek GitHub..." : "Cek Rilis Terbaru dari GitHub"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-charcoal/15 px-3 py-1.5 text-xs font-semibold text-charcoal/75 hover:text-emerald-deep dark:border-paper/15 dark:text-paper/75"
            >
              Batal Edit
            </button>
          )}
        </div>
      </div>

      {message && (
        <div
          className={`mt-4 rounded-xl border px-4 py-2.5 text-xs font-medium ${
            message.type === "ok"
              ? "border-emerald-deep/30 bg-emerald-deep/10 text-emerald-deep dark:border-gold/30 dark:bg-gold/10 dark:text-gold"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      {githubReleases.length > 0 && (
        <div className="mt-4 rounded-xl border border-emerald-deep/20 bg-paper p-3.5 text-xs dark:border-gold/20 dark:bg-charcoal">
          <p className="font-bold text-emerald-deep dark:text-gold">
            Rilis terdeteksi di GitHub ({githubReleases.length}):
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {githubReleases.map((gh) => (
              <button
                key={gh.id}
                type="button"
                onClick={() => applyFromGitHub(gh)}
                className="rounded-lg border border-charcoal/15 bg-paper-elevated px-3 py-1.5 text-left transition hover:border-emerald-deep dark:border-paper/15 dark:bg-charcoal-elevated dark:hover:border-gold"
              >
                <span className="font-semibold">
                  {gh.tagName} (v{gh.versionName})
                </span>
                <span className="ml-2 text-[11px] opacity-65">
                  {formatBytes(gh.fileSizeBytes)} · {gh.githubDownloads}x unduh GitHub
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
            Nomor Versi (versionName)
          </label>
          <input
            type="text"
            required
            placeholder="1.0.0"
            value={versionName}
            onChange={(e) => setVersionName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
            Kode Versi (versionCode)
          </label>
          <input
            type="number"
            required
            min={1}
            placeholder="1"
            value={versionCode}
            onChange={(e) => setVersionCode(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
            URL File APK (GitHub Releases HTTPS)
          </label>
          <input
            type="url"
            required
            placeholder="https://github.com/LangKingz/quran-website/releases/download/Quran/Quran.apk"
            value={apkUrl}
            onChange={(e) => setApkUrl(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
            Ukuran File (byte, opsional)
          </label>
          <input
            type="number"
            min={0}
            placeholder="18450000"
            value={fileSizeBytes}
            onChange={(e) => setFileSizeBytes(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">
            Min. Android (opsional)
          </label>
          <input
            type="text"
            placeholder="8.0"
            value={minAndroid}
            onChange={(e) => setMinAndroid(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-charcoal/80 dark:text-paper/80">Changelog</label>
          <textarea
            required
            rows={3}
            placeholder="- Perbaikan animasi langit jadwal shalat&#10;- Peningkatan performa Mode Buku"
            value={changelog}
            onChange={(e) => setChangelog(e.target.value)}
            className="mt-1 w-full rounded-xl border border-charcoal/15 bg-paper px-3 py-2 text-sm dark:border-paper/15 dark:bg-charcoal"
          />
        </div>

        <div className="flex items-center justify-between gap-4 sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-charcoal/80 dark:text-paper/80">
            <input
              type="checkbox"
              checked={isLatest}
              onChange={(e) => setIsLatest(e.target.checked)}
              className="h-4 w-4 accent-emerald-deep"
            />
            Tandai sebagai rilis terbaru di catatan Firestore
          </label>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-emerald-deep px-5 py-2.5 text-xs font-semibold text-paper transition hover:bg-emerald-hover disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : editingId ? "Perbarui Rilis" : "Simpan Catatan Rilis"}
          </button>
        </div>
      </form>

      {/* Daftar rilis tersimpan */}
      <div className="mt-6 overflow-x-auto border-t border-charcoal/10 pt-5 dark:border-paper/10">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-charcoal/10 text-charcoal/60 dark:border-paper/10 dark:text-paper/60">
              <th className="py-2 pr-4 font-semibold">Versi</th>
              <th className="py-2 pr-4 font-semibold">Ukuran</th>
              <th className="py-2 pr-4 font-semibold">Dipublikasikan</th>
              <th className="py-2 pr-4 font-semibold">Status</th>
              <th className="py-2 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10 dark:divide-paper/10">
            {releases.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-charcoal/55 dark:text-paper/55">
                  Belum ada catatan rilis di Firestore — klik &ldquo;Cek Rilis Terbaru dari GitHub&rdquo; di atas.
                </td>
              </tr>
            ) : (
              releases.map((rel) => (
                <tr key={rel.id}>
                  <td className="py-2.5 pr-4 font-semibold text-charcoal dark:text-paper">
                    v{rel.versionName}{" "}
                    <span className="font-mono text-[11px] font-normal opacity-60">(#{rel.versionCode})</span>
                  </td>
                  <td className="py-2.5 pr-4">{formatBytes(rel.fileSizeBytes)}</td>
                  <td className="py-2.5 pr-4">{formatDateTimeId(rel.publishedAt)}</td>
                  <td className="py-2.5 pr-4">
                    {rel.isLatest ? (
                      <span className="rounded-full bg-emerald-deep/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-deep dark:bg-gold/15 dark:text-gold">
                        Terbaru
                      </span>
                    ) : (
                      <span className="text-charcoal/55 dark:text-paper/55">Arsip</span>
                    )}
                  </td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(rel)}
                      className="font-semibold text-emerald-deep hover:underline dark:text-gold"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
