import { z } from "zod";

/** Skema validasi bersama (dipakai route handler & form client). */

const trimmed = (max: number) => z.string().trim().min(1).max(max);
const nullableText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .optional()
    .transform((v) => (v === undefined ? undefined : v && v.length > 0 ? v : null));

export const VERSION_NAME_REGEX = /^\d+\.\d+(?:\.\d+)?(?:[-+][0-9A-Za-z.-]+)?$/;

// ---------- Traffic ----------
export const trafficEventSchema = z
  .object({
    type: z.enum(["page_view", "apk_download"]),
    path: z
      .string()
      .trim()
      .min(1)
      .max(300)
      .regex(/^\/[^\s]*$/, "Path harus diawali '/'."),
    appVersion: z.string().trim().regex(VERSION_NAME_REGEX, "Format versi tidak valid.").max(40).nullable().optional(),
    referrer: z.string().trim().max(500).nullable().optional(),
    timestamp: z.iso.datetime({ offset: true }).optional(),
  })
  .strict();

export type TrafficEventInput = z.infer<typeof trafficEventSchema>;

// ---------- App users (tanpa data sensitif: tidak ada nama, email, nomor HP, atau lokasi presisi) ----------
const userFields = {
  appVersion: z.string().trim().regex(VERSION_NAME_REGEX, "Format versi tidak valid.").max(40),
  prayerCity: nullableText(80),
  deviceModel: nullableText(80),
  androidVersion: nullableText(20),
  status: z.enum(["active", "inactive"]),
};

export const createAppUserSchema = z
  .object({
    deviceId: z
      .string()
      .trim()
      .min(8)
      .max(128)
      .regex(/^[A-Za-z0-9_-]+$/, "deviceId hanya boleh huruf, angka, '_' atau '-'."),
    ...userFields,
    status: userFields.status.default("active"),
  })
  .strict();

export const updateAppUserSchema = z
  .object({
    id: trimmed(128),
    appVersion: userFields.appVersion.optional(),
    prayerCity: userFields.prayerCity,
    deviceModel: userFields.deviceModel,
    androidVersion: userFields.androidVersion,
    status: userFields.status.optional(),
    touchLastSeen: z.boolean().optional(),
  })
  .strict()
  .refine((v) => Object.keys(v).some((k) => k !== "id"), { message: "Tidak ada field yang diperbarui." });

export const listAppUsersQuerySchema = z.object({
  status: z.enum(["active", "inactive", "all"]).default("all"),
  q: z.string().trim().max(80).optional(),
  limit: z.coerce.number().int().min(1).max(500).default(200),
});

// ---------- Releases ----------
const httpsUrl = z
  .string()
  .trim()
  .url("URL tidak valid.")
  .max(2048)
  .refine((u) => u.startsWith("https://"), "URL APK wajib menggunakan HTTPS.");

const releaseFields = {
  versionName: z.string().trim().regex(VERSION_NAME_REGEX, "Format versi, contoh: 2.4.0").max(40),
  versionCode: z.coerce.number().int().positive().max(2_100_000_000),
  changelog: z.string().trim().min(3).max(5000),
  apkUrl: httpsUrl,
  storagePath: nullableText(400),
  fileSizeBytes: z.coerce.number().int().nonnegative().max(2_000_000_000).nullable().optional(),
  minAndroid: nullableText(20),
  isLatest: z.boolean(),
  publishedAt: z.iso.datetime({ offset: true }).optional(),
};

export const createReleaseSchema = z
  .object({ ...releaseFields, isLatest: releaseFields.isLatest.default(true) })
  .strict();

export const updateReleaseSchema = z
  .object({
    id: trimmed(128),
    versionName: releaseFields.versionName.optional(),
    versionCode: releaseFields.versionCode.optional(),
    changelog: releaseFields.changelog.optional(),
    apkUrl: releaseFields.apkUrl.optional(),
    storagePath: releaseFields.storagePath,
    fileSizeBytes: releaseFields.fileSizeBytes,
    minAndroid: releaseFields.minAndroid,
    isLatest: releaseFields.isLatest.optional(),
    publishedAt: releaseFields.publishedAt,
  })
  .strict()
  .refine((v) => Object.keys(v).some((k) => k !== "id"), { message: "Tidak ada field yang diperbarui." });

// ---------- Auth ----------
export const loginSchema = z.object({ idToken: z.string().min(100).max(8192) }).strict();
