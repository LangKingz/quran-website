import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getAdminSession } from "@/lib/auth/session";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { getTrafficSummary } from "@/lib/server/traffic";
import { listAppUsers } from "@/lib/server/users";
import { listReleases } from "@/lib/server/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  if (!isFirebaseAdminConfigured()) {
    redirect("/admin/login");
  }

  let session = null;
  try {
    session = await getAdminSession();
  } catch {
    redirect("/admin/login");
  }

  if (!session) redirect("/admin/login");

  const [traffic, usersResult, releases] = await Promise.all([
    getTrafficSummary(30, 150),
    listAppUsers({ status: "all", limit: 200 }),
    listReleases(50),
  ]);

  return (
    <AdminDashboardClient
      admin={session}
      initialTraffic={traffic}
      initialUsers={usersResult.users}
      initialUserCounts={usersResult.counts}
      initialReleases={releases}
    />
  );
}
