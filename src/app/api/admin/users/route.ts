import { NextResponse } from "next/server";
import { handleRouteError, jsonOk, parseWith, readJson } from "@/lib/api";
import { requireAdmin } from "@/lib/auth/session";
import { createAppUserSchema, listAppUsersQuerySchema, updateAppUserSchema } from "@/lib/schemas";
import { listAppUsers, updateAppUser, upsertAppUser } from "@/lib/server/users";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const { searchParams } = new URL(request.url);
    const query = parseWith(listAppUsersQuerySchema, {
      status: searchParams.get("status") ?? "all",
      q: searchParams.get("q") ?? undefined,
      limit: searchParams.get("limit") ?? "200",
    });

    const data = await listAppUsers(query);
    return jsonOk(data, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleRouteError(error, "GET /api/admin/users");
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const body = parseWith(createAppUserSchema, await readJson(request));
    const result = await upsertAppUser(body);
    return jsonOk(result, { status: result.created ? 201 : 200 });
  } catch (error) {
    return handleRouteError(error, "POST /api/admin/users");
  }
}

export async function PATCH(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const body = parseWith(updateAppUserSchema, await readJson(request));
    const user = await updateAppUser(body);
    return jsonOk({ user });
  } catch (error) {
    return handleRouteError(error, "PATCH /api/admin/users");
  }
}
