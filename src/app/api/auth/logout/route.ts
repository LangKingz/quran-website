import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/api";
import { cookieOptions, revokeCurrentSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(): Promise<NextResponse> {
  try {
    await revokeCurrentSession();
    const response = NextResponse.json({ ok: true, data: { signedOut: true } });
    response.cookies.set({ ...cookieOptions(0), value: "" });
    return response;
  } catch (error) {
    return handleRouteError(error, "POST /api/auth/logout");
  }
}
