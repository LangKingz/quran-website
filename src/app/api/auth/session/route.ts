import { NextResponse } from "next/server";
import { handleRouteError, jsonOk } from "@/lib/api";
import { getAdminSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  try {
    const user = await getAdminSession();
    return jsonOk(
      { authenticated: Boolean(user), user },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return handleRouteError(error, "GET /api/auth/session");
  }
}
