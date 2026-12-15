import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { handleRouteError, jsonOk } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SESSION_COOKIE_NAME = "qd_admin_session";

export async function GET(): Promise<NextResponse> {
  try {
    const store = await cookies();
    const hasCookie = Boolean(store.get(SESSION_COOKIE_NAME)?.value);
    if (!hasCookie) {
      return jsonOk(
        { authenticated: false, user: null },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const { getAdminSession } = await import("@/lib/auth/session");
    const user = await getAdminSession();
    return jsonOk(
      { authenticated: Boolean(user), user },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return handleRouteError(error, "GET /api/auth/session");
  }
}
