/** Tipe data bersama yang aman dipakai di server maupun client. */

export type TrafficEventType = "page_view" | "apk_download";
export type DeviceType = "mobile" | "tablet" | "desktop" | "bot" | "unknown";

export interface TrafficLog {
  id: string;
  type: TrafficEventType;
  path: string;
  appVersion: string | null;
  referrer: string | null;
  os: string;
  osVersion: string | null;
  browser: string;
  deviceType: DeviceType;
  clientTimestamp: string | null;
  createdAt: string;
  date: string;
}

export interface DailyStat {
  date: string;
  pageViews: number;
  downloads: number;
  uniqueVisitors: number;
}

export interface TrafficSummary {
  totals: { pageViews: number; downloads: number };
  today: DailyStat;
  rangeDays: number;
  daily: DailyStat[];
  recentLogs: TrafficLog[];
}

export type AppUserStatus = "active" | "inactive";

export interface AppUser {
  id: string;
  deviceId: string;
  appVersion: string;
  prayerCity: string | null;
  deviceModel: string | null;
  androidVersion: string | null;
  status: AppUserStatus;
  firstSeenAt: string;
  lastSeenAt: string;
  updatedAt: string;
}

export interface AppRelease {
  id: string;
  versionName: string;
  versionCode: number;
  changelog: string;
  apkUrl: string;
  storagePath: string | null;
  fileSizeBytes: number | null;
  minAndroid: string | null;
  isLatest: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSessionUser {
  uid: string;
  email: string | null;
  name: string | null;
}
