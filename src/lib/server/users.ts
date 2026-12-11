import "server-only";

import { Timestamp, type DocumentData } from "firebase-admin/firestore";
import type { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { HttpError } from "@/lib/api";
import { str, toIso } from "@/lib/server/firestore-utils";
import type { createAppUserSchema, listAppUsersQuerySchema, updateAppUserSchema } from "@/lib/schemas";
import type { AppUser } from "@/lib/types";

export const APP_USERS = "app_users";

type CreateInput = z.infer<typeof createAppUserSchema>;
type UpdateInput = z.infer<typeof updateAppUserSchema>;
type ListQuery = z.infer<typeof listAppUsersQuerySchema>;

function mapUser(id: string, data: DocumentData): AppUser {
  return {
    id,
    deviceId: str(data.deviceId) ?? id,
    appVersion: str(data.appVersion) ?? "-",
    prayerCity: str(data.prayerCity),
    deviceModel: str(data.deviceModel),
    androidVersion: str(data.androidVersion),
    status: data.status === "inactive" ? "inactive" : "active",
    firstSeenAt: toIso(data.firstSeenAt),
    lastSeenAt: toIso(data.lastSeenAt),
    updatedAt: toIso(data.updatedAt),
  };
}

export interface AppUserListResult {
  users: AppUser[];
  counts: { total: number; active: number; inactive: number };
}

export async function listAppUsers(query: ListQuery): Promise<AppUserListResult> {
  const col = adminDb().collection(APP_USERS);
  const base = query.status === "all" ? col : col.where("status", "==", query.status);

  const [snap, totalAgg, activeAgg] = await Promise.all([
    query.status === "all"
      ? col.orderBy("lastSeenAt", "desc").limit(query.limit).get()
      : base.limit(query.limit).get(),
    col.count().get(),
    col.where("status", "==", "active").count().get(),
  ]);

  let users = snap.docs.map((d) => mapUser(d.id, d.data()));
  if (query.status !== "all") {
    users.sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));
  }

  const q = query.q?.toLowerCase();
  if (q) {
    users = users.filter((u) =>
      [u.deviceId, u.appVersion, u.prayerCity ?? "", u.deviceModel ?? "", u.androidVersion ?? ""].some((field) =>
        field.toLowerCase().includes(q)
      )
    );
  }

  const total = totalAgg.data().count;
  const active = activeAgg.data().count;
  return { users, counts: { total, active, inactive: Math.max(0, total - active) } };
}

/** Mendaftarkan perangkat baru atau memperbarui perangkat yang sudah ada (upsert berdasarkan deviceId). */
export async function upsertAppUser(input: CreateInput): Promise<{ user: AppUser; created: boolean }> {
  const db = adminDb();
  const ref = db.collection(APP_USERS).doc(input.deviceId);
  const now = Timestamp.now();

  const created = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const payload = {
      deviceId: input.deviceId,
      appVersion: input.appVersion,
      prayerCity: input.prayerCity ?? null,
      deviceModel: input.deviceModel ?? null,
      androidVersion: input.androidVersion ?? null,
      status: input.status,
      lastSeenAt: now,
      updatedAt: now,
    };
    if (snap.exists) {
      tx.update(ref, payload);
      return false;
    }
    tx.set(ref, { ...payload, firstSeenAt: now });
    return true;
  });

  const fresh = await ref.get();
  return { user: mapUser(fresh.id, fresh.data() ?? {}), created };
}

export async function updateAppUser(input: UpdateInput): Promise<AppUser> {
  const ref = adminDb().collection(APP_USERS).doc(input.id);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpError(404, "Pengguna/perangkat tidak ditemukan.");

  const now = Timestamp.now();
  const patch: Record<string, unknown> = { updatedAt: now };
  if (input.appVersion !== undefined) patch.appVersion = input.appVersion;
  if (input.prayerCity !== undefined) patch.prayerCity = input.prayerCity;
  if (input.deviceModel !== undefined) patch.deviceModel = input.deviceModel;
  if (input.androidVersion !== undefined) patch.androidVersion = input.androidVersion;
  if (input.status !== undefined) patch.status = input.status;
  if (input.touchLastSeen) patch.lastSeenAt = now;

  await ref.update(patch);
  const fresh = await ref.get();
  return mapUser(fresh.id, fresh.data() ?? {});
}
