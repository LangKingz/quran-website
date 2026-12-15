import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: { index: false, follow: false },
};

function hasFirebaseAdminEnv(): boolean {
  return Boolean(
    (process.env.FIREBASE_PROJECT_ID?.trim() &&
      process.env.FIREBASE_CLIENT_EMAIL?.trim() &&
      process.env.FIREBASE_PRIVATE_KEY?.trim()) ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim()
  );
}

export default async function AdminDashboardPage() {
  const store = await cookies();
  if (!hasFirebaseAdminEnv() || !store.get("qd_admin_session")?.value) {
    redirect("/admin/login");
  }

  let session = null;
  try {
    const { getAdminSession } = await import("@/lib/auth/session");
    session = await getAdminSession();
  } catch {
    redirect("/admin/login");
  }

  if (!session) redirect("/admin/login");

  const [{ getTrafficSummary }, { listAppUsers }, { listReleases }] = await Promise.all([
    import("@/lib/server/traffic"),
    import("@/lib/server/users"),
    import("@/lib/server/releases"),
  ]);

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
