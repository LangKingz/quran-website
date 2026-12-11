import "server-only";

import { createHash } from "node:crypto";
import { FieldValue, Timestamp, type DocumentData } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { lastNDayKeys, toDayKey } from "@/lib/dates";
import { num, str, toIso } from "@/lib/server/firestore-utils";
import type { DailyStat, DeviceType, TrafficEventType, TrafficLog, TrafficSummary } from "@/lib/types";
import type { ParsedUserAgent } from "@/lib/user-agent";

export const TRAFFIC_LOGS = "traffic_logs";
export const DAILY_STATS = "daily_stats";
export const GLOBAL_STATS_DOC = "site_stats/global";

export interface RecordTrafficInput {
  type: TrafficEventType;
  path: string;
  appVersion?: string | null;
  referrer?: string | null;
  clientTimestamp?: string | null;
  ua: ParsedUserAgent;
  /** Identitas mentah (IP + UA) yang langsung di-hash; tidak pernah disimpan apa adanya. */
  visitorFingerprint: string;
}

function visitorHash(fingerprint: string, dayKey: string): string {
  const salt = process.env.TRAFFIC_HASH_SALT ?? process.env.FIREBASE_PROJECT_ID ?? "quran-digital";
  return createHash("sha256").update(`${salt}|${dayKey}|${fingerprint}`).digest("hex").slice(0, 32);
}

/**
 * Menyimpan satu event traffic ke `traffic_logs` dan memperbarui agregasi harian `daily_stats/{YYYY-MM-DD}`
 * serta total global secara atomik dalam satu transaksi.
 */
export async function recordTrafficEvent(input: RecordTrafficInput): Promise<{ id: string; date: string }> {
  const db = adminDb();
  const now = new Date();
  const date = toDayKey(now);
  const hash = visitorHash(input.visitorFingerprint, date);

  const logRef = db.collection(TRAFFIC_LOGS).doc();
  const dailyRef = db.collection(DAILY_STATS).doc(date);
  const visitorRef = dailyRef.collection("visitors").doc(hash);
  const globalRef = db.doc(GLOBAL_STATS_DOC);

  await db.runTransaction(async (tx) => {
    const visitorSnap = await tx.get(visitorRef);
    const isNewVisitor = !visitorSnap.exists;
    const isView = input.type === "page_view";
    const isDownload = input.type === "apk_download";

    tx.set(logRef, {
      type: input.type,
      path: input.path,
      appVersion: input.appVersion ?? null,
      referrer: input.referrer ?? null,
      os: input.ua.os,
      osVersion: input.ua.osVersion,
      browser: input.ua.browser,
      deviceType: input.ua.deviceType,
      visitorHash: hash,
      clientTimestamp: input.clientTimestamp ?? null,
      date,
      createdAt: Timestamp.fromDate(now),
    });

    if (isNewVisitor) {
      tx.set(visitorRef, { firstSeenAt: Timestamp.fromDate(now) });
    }

    tx.set(
      dailyRef,
      {
        date,
        pageViews: FieldValue.increment(isView ? 1 : 0),
        downloads: FieldValue.increment(isDownload ? 1 : 0),
        uniqueVisitors: FieldValue.increment(isNewVisitor ? 1 : 0),
        os: { [input.ua.os]: FieldValue.increment(1) },
        devices: { [input.ua.deviceType]: FieldValue.increment(1) },
        ...(isDownload && input.appVersion
          ? { downloadsByVersion: { [input.appVersion.replace(/[^\w-]/g, "_")]: FieldValue.increment(1) } }
          : {}),
        updatedAt: Timestamp.fromDate(now),
      },
      { merge: true }
    );

    tx.set(
      globalRef,
      {
        totalPageViews: FieldValue.increment(isView ? 1 : 0),
        totalDownloads: FieldValue.increment(isDownload ? 1 : 0),
        updatedAt: Timestamp.fromDate(now),
      },
      { merge: true }
    );
  });

  return { id: logRef.id, date };
}

function mapTrafficLog(id: string, data: DocumentData): TrafficLog {
  return {
    id,
    type: data.type === "apk_download" ? "apk_download" : "page_view",
    path: str(data.path) ?? "/",
    appVersion: str(data.appVersion),
    referrer: str(data.referrer),
    os: str(data.os) ?? "Unknown",
    osVersion: str(data.osVersion),
    browser: str(data.browser) ?? "Unknown",
    deviceType: (str(data.deviceType) ?? "unknown") as DeviceType,
    clientTimestamp: str(data.clientTimestamp),
    createdAt: toIso(data.createdAt),
    date: str(data.date) ?? "",
  };
}

/** Ringkasan traffic untuk dashboard admin. */
export async function getTrafficSummary(rangeDays: number, logLimit = 200): Promise<TrafficSummary> {
  const db = adminDb();
  const keys = lastNDayKeys(rangeDays);

  const [globalSnap, dailySnaps, logsSnap] = await Promise.all([
    db.doc(GLOBAL_STATS_DOC).get(),
    db.getAll(...keys.map((k) => db.collection(DAILY_STATS).doc(k))),
    db.collection(TRAFFIC_LOGS).orderBy("createdAt", "desc").limit(logLimit).get(),
  ]);

  const daily: DailyStat[] = dailySnaps.map((snap, idx) => {
    const data = snap.data() ?? {};
    return {
      date: keys[idx],
      pageViews: num(data.pageViews),
      downloads: num(data.downloads),
      uniqueVisitors: num(data.uniqueVisitors),
    };
  });

  const globalData = globalSnap.data() ?? {};

  return {
    totals: { pageViews: num(globalData.totalPageViews), downloads: num(globalData.totalDownloads) },
    today: daily[daily.length - 1],
    rangeDays,
    daily,
    recentLogs: logsSnap.docs.map((d) => mapTrafficLog(d.id, d.data())),
  };
}
