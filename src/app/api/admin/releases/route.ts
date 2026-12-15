import { NextResponse } from "next/server";
import { handleRouteError, jsonOk, parseWith, readJson } from "@/lib/api";
import { requireAdmin } from "@/lib/auth/session";
import { createReleaseSchema, updateReleaseSchema } from "@/lib/schemas";
import { fetchGitHubReleases } from "@/lib/server/github-releases";
import { createRelease, listReleases, updateRelease } from "@/lib/server/releases";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const { searchParams } = new URL(request.url);
    if (searchParams.get("source") === "github") {
      const githubReleases = await fetchGitHubReleases(true);
      return jsonOk({ githubReleases }, { headers: { "Cache-Control": "no-store" } });
    }

    const releases = await listReleases(50);
    return jsonOk({ releases }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleRouteError(error, "GET /api/admin/releases");
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const body = parseWith(createReleaseSchema, await readJson(request));
    const release = await createRelease(body);
    return jsonOk({ release }, { status: 201 });
  } catch (error) {
    return handleRouteError(error, "POST /api/admin/releases");
  }
}

export async function PATCH(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const body = parseWith(updateReleaseSchema, await readJson(request));
    const release = await updateRelease(body);
    return jsonOk({ release });
  } catch (error) {
    return handleRouteError(error, "PATCH /api/admin/releases");
  }
}
