import { NextResponse } from "next/server";
import { handleRouteError, jsonOk, parseWith, readJson } from "@/lib/api";
import { requireAdmin } from "@/lib/auth/session";
import { trafficEventSchema } from "@/lib/schemas";
import { getTrafficSummary, recordTrafficEvent } from "@/lib/server/traffic";
import { parseUserAgent } from "@/lib/user-agent";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() ?? "unknown";
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = parseWith(trafficEventSchema, await readJson(request, 8_192));
    const userAgent = request.headers.get("user-agent") ?? "";
    const ua = parseUserAgent(userAgent);
    const ip = extractClientIp(request);

    const saved = await recordTrafficEvent({
      type: body.type,
      path: body.path,
      appVersion: body.appVersion ?? null,
      referrer: body.referrer ?? request.headers.get("referer")?.slice(0, 500) ?? null,
      clientTimestamp: body.timestamp ?? null,
      ua,
      visitorFingerprint: `${ip}|${userAgent.slice(0, 200)}`,
    });

    return jsonOk(saved, { status: 201 });
  } catch (error) {
    return handleRouteError(error, "POST /api/analytics/traffic");
  }
}

export async function GET(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const { searchParams } = new URL(request.url);
    const daysParam = Number(searchParams.get("days") ?? "30");
    const rangeDays = daysParam === 7 ? 7 : daysParam === 14 ? 14 : 30;
    const limitParam = Number(searchParams.get("limit") ?? "200");
    const logLimit = Number.isFinite(limitParam) ? Math.min(Math.max(Math.trunc(limitParam), 1), 500) : 200;

    const summary = await getTrafficSummary(rangeDays, logLimit);
    return jsonOk(summary, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return handleRouteError(error, "GET /api/analytics/traffic");
  }
}
