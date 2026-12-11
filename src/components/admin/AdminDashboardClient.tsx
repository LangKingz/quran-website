"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrafficChart } from "@/components/admin/TrafficChart";
import { ReleaseManager } from "@/components/admin/ReleaseManager";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";
import { formatDateTimeId } from "@/lib/dates";
import type { AdminSessionUser, AppRelease, AppUser, TrafficSummary } from "@/lib/types";

interface AdminDashboardClientProps {
  admin: AdminSessionUser;
  initialTraffic: TrafficSummary;
  initialUsers: AppUser[];
  initialUserCounts: { total: number; active: number; inactive: number };
  initialReleases: AppRelease[];
}

export function AdminDashboardClient({
  admin,
  initialTraffic,
  initialUsers,
  initialUserCounts,
  initialReleases,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [traffic, setTraffic] = useState<TrafficSummary>(initialTraffic);
  const [rangeDays, setRangeDays] = useState<7 | 30>(30);
  const [loadingChart, setLoadingChart] = useState(false);

  const [users, setUsers] = useState<AppUser[]>(initialUsers);
  const [userCounts, setUserCounts] = useState(initialUserCounts);
  const [userSearch, setUserSearch] = useState("");
  const [userStatusFilter, setUserStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  const [logSearch, setLogSearch] = useState("");
  const [logTypeFilter, setLogTypeFilter] = useState<"all" | "page_view" | "apk_download">("all");

  const [releases, setReleases] = useState<AppRelease[]>(initialReleases);
  const [signingOut, setSigningOut] = useState(false);

  const latestRelease = useMemo(
    () => releases.find((r) => r.isLatest) ?? releases[0] ?? null,
    [releases]
  );

  async function handleRangeChange(days: 7 | 30) {
    setRangeDays(days);
    setLoadingChart(true);
    try {
      const res = await fetch(`/api/analytics/traffic?days=${days}&limit=150`);
      const json = (await res.json()) as { ok: boolean; data?: TrafficSummary };
      if (json.ok && json.data) setTraffic(json.data);
    } finally {
      setLoadingChart(false);
    }
  }

  async function handleToggleUserStatus(user: AppUser) {
    setUpdatingUserId(user.id);
    const nextStatus = user.status === "active" ? "inactive" : "active";
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user.id, status: nextStatus }),
      });
      const json = (await res.json()) as { ok: boolean; data?: { user: AppUser } };
      if (json.ok && json.data) {
        setUsers((prev) => prev.map((u) => (u.id === user.id ? json.data!.user : u)));
        setUserCounts((prev) => ({
          ...prev,
          active: prev.active + (nextStatus === "active" ? 1 : -1),
          inactive: prev.inactive + (nextStatus === "inactive" ? 1 : -1),
        }));
      }
    } finally {
      setUpdatingUserId(null);
    }
  }

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      if (isFirebaseClientConfigured()) {
        await signOut(getClientAuth()).catch(() => {});
      }
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (userStatusFilter !== "all" && u.status !== userStatusFilter) return false;
      if (!q) return true;
      return [u.deviceId, u.appVersion, u.prayerCity ?? "", u.deviceModel ?? "", u.androidVersion ?? ""].some(
        (f) => f.toLowerCase().includes(q)
      );
    });
  }, [users, userSearch, userStatusFilter]);

  const filteredLogs = useMemo(() => {
    const q = logSearch.trim().toLowerCase();
    return traffic.recentLogs.filter((log) => {
      if (logTypeFilter !== "all" && log.type !== logTypeFilter) return false;
      if (!q) return true;
      return [log.path, log.os, log.browser, log.deviceType, log.appVersion ?? ""].some((f) =>
        f.toLowerCase().includes(q)
      );
    });
  }, [traffic.recentLogs, logSearch, logTypeFilter]);

  const kpis = [
    { label: "Total Download APK", value: traffic.totals.downloads.toLocaleString("id-ID"), sub: `Hari ini: ${traffic.today.downloads}` },
    { label: "Pengunjung Hari Ini", value: traffic.today.uniqueVisitors.toLocaleString("id-ID"), sub: `Page views: ${traffic.today.pageViews}` },
    { label: "Pengguna Aktif", value: userCounts.active.toLocaleString("id-ID"), sub: `Total perangkat: ${userCounts.total}` },
    {
      label: "Versi Terbaru",
      value: latestRelease ? `v${latestRelease.versionName}` : "-",
      sub: latestRelease ? `Build #${latestRelease.versionCode}` : "Belum ada rilis",
    },
  ];

  return (
    <div className="min-h-screen bg-paper dark:bg-charcoal">
      {/* Header Admin */}
      <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-paper/90 backdrop-blur-md dark:border-paper/10 dark:bg-charcoal/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo size={34} />
            <div>
              <h1 className="text-sm font-bold text-charcoal dark:text-paper">Dashboard Admin</h1>
              <p className="text-[11px] text-charcoal/60 dark:text-paper/60">{admin.email ?? admin.uid}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-lg border border-charcoal/15 px-3 py-1.5 text-xs font-semibold text-charcoal/80 hover:border-emerald-deep/50 hover:text-emerald-deep dark:border-paper/15 dark:text-paper/80 dark:hover:border-gold/50 dark:hover:text-gold"
            >
              Lihat Situs
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="rounded-lg bg-charcoal px-3 py-1.5 text-xs font-semibold text-paper transition hover:opacity-90 dark:bg-paper dark:text-charcoal"
            >
              {signingOut ? "Keluar..." : "Keluar"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-5 dark:border-paper/10 dark:bg-charcoal-elevated"
            >
              <p className="text-xs font-medium text-charcoal/60 dark:text-paper/60">{kpi.label}</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-emerald-deep dark:text-gold">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-charcoal/55 dark:text-paper/55">{kpi.sub}</p>
            </div>
          ))}
        </section>

        {/* Grafik Tren */}
        <TrafficChart
          data={traffic.daily}
          rangeDays={rangeDays}
          onChangeRange={handleRangeChange}
          loading={loadingChart}
        />

        {/* Tabel Data Pengguna (app_users) */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-5 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-charcoal dark:text-paper">Data Perangkat / Pengguna</h2>
              <p className="text-xs text-charcoal/60 dark:text-paper/60">
                Ringkasan perangkat dari <code className="font-mono">app_users</code> tanpa data sensitif.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Cari kota, versi, model..."
                className="rounded-xl border border-charcoal/15 bg-paper px-3 py-1.5 text-xs dark:border-paper/15 dark:bg-charcoal"
              />
              <select
                value={userStatusFilter}
                onChange={(e) => setUserStatusFilter(e.target.value as "all" | "active" | "inactive")}
                className="rounded-xl border border-charcoal/15 bg-paper px-3 py-1.5 text-xs dark:border-paper/15 dark:bg-charcoal"
              >
                <option value="all">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="inactive">Nonaktif</option>
              </select>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-charcoal/10 text-charcoal/60 dark:border-paper/10 dark:text-paper/60">
                  <th className="py-2 pr-4 font-semibold">ID Perangkat</th>
                  <th className="py-2 pr-4 font-semibold">Versi App</th>
                  <th className="py-2 pr-4 font-semibold">Kota Shalat</th>
                  <th className="py-2 pr-4 font-semibold">Terakhir Aktif</th>
                  <th className="py-2 pr-4 font-semibold">Status</th>
                  <th className="py-2 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 dark:divide-paper/10">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-charcoal/55 dark:text-paper/55">
                      Tidak ada data perangkat yang cocok.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="py-2.5 pr-4 font-mono text-[11px]">{u.deviceId}</td>
                      <td className="py-2.5 pr-4 font-semibold">v{u.appVersion}</td>
                      <td className="py-2.5 pr-4">{u.prayerCity ?? "-"}</td>
                      <td className="py-2.5 pr-4">{formatDateTimeId(u.lastSeenAt)}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            u.status === "active"
                              ? "bg-emerald-deep/15 text-emerald-deep dark:bg-gold/15 dark:text-gold"
                              : "bg-charcoal/10 text-charcoal/60 dark:bg-paper/10 dark:text-paper/60"
                          }`}
                        >
                          {u.status === "active" ? "Aktif" : "Nonaktif"}
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          disabled={updatingUserId === u.id}
                          onClick={() => handleToggleUserStatus(u)}
                          className="font-semibold text-emerald-deep hover:underline disabled:opacity-50 dark:text-gold"
                        >
                          {u.status === "active" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tabel Log Traffic Terbaru */}
        <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-5 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-charcoal dark:text-paper">Log Traffic Terbaru</h2>
              <p className="text-xs text-charcoal/60 dark:text-paper/60">
                Kunjungan halaman &amp; unduhan APK dari <code className="font-mono">traffic_logs</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Cari path, OS, browser..."
                className="rounded-xl border border-charcoal/15 bg-paper px-3 py-1.5 text-xs dark:border-paper/15 dark:bg-charcoal"
              />
              <select
                value={logTypeFilter}
                onChange={(e) => setLogTypeFilter(e.target.value as "all" | "page_view" | "apk_download")}
                className="rounded-xl border border-charcoal/15 bg-paper px-3 py-1.5 text-xs dark:border-paper/15 dark:bg-charcoal"
              >
                <option value="all">Semua Event</option>
                <option value="page_view">Kunjungan Halaman</option>
                <option value="apk_download">Download APK</option>
              </select>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-charcoal/10 text-charcoal/60 dark:border-paper/10 dark:text-paper/60">
                  <th className="py-2 pr-4 font-semibold">Waktu</th>
                  <th className="py-2 pr-4 font-semibold">Event</th>
                  <th className="py-2 pr-4 font-semibold">Path</th>
                  <th className="py-2 pr-4 font-semibold">Versi</th>
                  <th className="py-2 pr-4 font-semibold">Perangkat / OS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 dark:divide-paper/10">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-charcoal/55 dark:text-paper/55">
                      Belum ada log traffic yang cocok.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.slice(0, 50).map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 pr-4 whitespace-nowrap">{formatDateTimeId(log.createdAt)}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            log.type === "apk_download"
                              ? "bg-gold/20 text-charcoal dark:text-gold"
                              : "bg-emerald-deep/10 text-emerald-deep dark:bg-emerald-deep/25 dark:text-paper"
                          }`}
                        >
                          {log.type === "apk_download" ? "Download APK" : "Page View"}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-[11px]">{log.path}</td>
                      <td className="py-2.5 pr-4">{log.appVersion ? `v${log.appVersion}` : "-"}</td>
                      <td className="py-2.5 pr-4">
                        {log.deviceType} · {log.os} ({log.browser})
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Manajemen Rilis APK */}
        <ReleaseManager releases={releases} onReleasesChange={setReleases} />
      </main>
    </div>
  );
}
