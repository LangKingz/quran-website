import "server-only";

import { Timestamp, type DocumentData } from "firebase-admin/firestore";
import type { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError } from "@/lib/api";
import { numOrNull, str, toIso } from "@/lib/server/firestore-utils";
import type { createReleaseSchema, updateReleaseSchema } from "@/lib/schemas";
import type { AppRelease } from "@/lib/types";

export const APP_RELEASES = "app_releases";

type CreateInput = z.infer<typeof createReleaseSchema>;
type UpdateInput = z.infer<typeof updateReleaseSchema>;

function mapRelease(id: string, data: DocumentData): AppRelease {
  return {
    id,
    versionName: str(data.versionName) ?? "0.0.0",
    versionCode: numOrNull(data.versionCode) ?? 0,
    changelog: str(data.changelog) ?? "",
    apkUrl: str(data.apkUrl) ?? "",
    storagePath: str(data.storagePath),
    fileSizeBytes: numOrNull(data.fileSizeBytes),
    minAndroid: str(data.minAndroid),
    isLatest: data.isLatest === true,
    publishedAt: toIso(data.publishedAt),
    createdAt: toIso(data.createdAt),
    updatedAt: toIso(data.updatedAt),
  };
}

export async function listReleases(limit = 50): Promise<AppRelease[]> {
  const snap = await adminDb().collection(APP_RELEASES).orderBy("versionCode", "desc").limit(limit).get();
  return snap.docs.map((d) => mapRelease(d.id, d.data()));
}

/** Rilis terbaru untuk halaman publik: yang ditandai `isLatest`, atau versionCode tertinggi. */
export async function getLatestRelease(): Promise<AppRelease | null> {
  const col = adminDb().collection(APP_RELEASES);
  const latest = await col.where("isLatest", "==", true).limit(1).get();
  if (!latest.empty) return mapRelease(latest.docs[0].id, latest.docs[0].data());
  const fallback = await col.orderBy("versionCode", "desc").limit(1).get();
  return fallback.empty ? null : mapRelease(fallback.docs[0].id, fallback.docs[0].data());
}

async function assertUniqueVersionCode(versionCode: number, exceptId?: string): Promise<void> {
  const dup = await adminDb().collection(APP_RELEASES).where("versionCode", "==", versionCode).limit(2).get();
  if (dup.docs.some((d) => d.id !== exceptId)) {
    throw new HttpError(409, `versionCode ${versionCode} sudah digunakan rilis lain.`);
  }
}

export async function createRelease(input: CreateInput): Promise<AppRelease> {
  await assertUniqueVersionCode(input.versionCode);

  const db = adminDb();
  const ref = db.collection(APP_RELEASES).doc();
  const now = Timestamp.now();
  const batch = db.batch();

  if (input.isLatest) {
    const current = await db.collection(APP_RELEASES).where("isLatest", "==", true).get();
    current.docs.forEach((d) => batch.update(d.ref, { isLatest: false, updatedAt: now }));
  }

  batch.set(ref, {
    versionName: input.versionName,
    versionCode: input.versionCode,
    changelog: input.changelog,
    apkUrl: input.apkUrl,
    storagePath: input.storagePath ?? null,
    fileSizeBytes: input.fileSizeBytes ?? null,
    minAndroid: input.minAndroid ?? null,
    isLatest: input.isLatest,
    publishedAt: input.publishedAt ? Timestamp.fromDate(new Date(input.publishedAt)) : now,
    createdAt: now,
    updatedAt: now,
  });

  await batch.commit();
  const fresh = await ref.get();
  return mapRelease(fresh.id, fresh.data() ?? {});
}

export async function updateRelease(input: UpdateInput): Promise<AppRelease> {
  const db = adminDb();
  const ref = db.collection(APP_RELEASES).doc(input.id);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpError(404, "Rilis tidak ditemukan.");

  if (input.versionCode !== undefined) await assertUniqueVersionCode(input.versionCode, input.id);

  const now = Timestamp.now();
  const patch: Record<string, unknown> = { updatedAt: now };
  if (input.versionName !== undefined) patch.versionName = input.versionName;
  if (input.versionCode !== undefined) patch.versionCode = input.versionCode;
  if (input.changelog !== undefined) patch.changelog = input.changelog;
  if (input.apkUrl !== undefined) patch.apkUrl = input.apkUrl;
  if (input.storagePath !== undefined) patch.storagePath = input.storagePath;
  if (input.fileSizeBytes !== undefined) patch.fileSizeBytes = input.fileSizeBytes;
  if (input.minAndroid !== undefined) patch.minAndroid = input.minAndroid;
  if (input.publishedAt !== undefined) patch.publishedAt = Timestamp.fromDate(new Date(input.publishedAt));
  if (input.isLatest !== undefined) patch.isLatest = input.isLatest;

  const batch = db.batch();
  if (input.isLatest === true) {
    const current = await db.collection(APP_RELEASES).where("isLatest", "==", true).get();
    current.docs.filter((d) => d.id !== input.id).forEach((d) => batch.update(d.ref, { isLatest: false, updatedAt: now }));
  }
  batch.update(ref, patch);
  await batch.commit();

  const fresh = await ref.get();
  return mapRelease(fresh.id, fresh.data() ?? {});
}
