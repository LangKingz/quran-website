import { NextResponse } from "next/server";
import { handleRouteError, parseWith, readJson } from "@/lib/api";
import { cookieOptions, createAdminSession, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/session";
import { loginSchema } from "@/lib/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = parseWith(loginSchema, await readJson(request));
    const { cookie, user } = await createAdminSession(body.idToken);

    const response = NextResponse.json({ ok: true, data: { user } });
    response.cookies.set({ ...cookieOptions(SESSION_MAX_AGE_SECONDS), value: cookie });
    return response;
  } catch (error) {
    return handleRouteError(error, "POST /api/auth/login");
  }
}
