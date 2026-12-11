/** Utilitas tanggal berbasis zona waktu Asia/Jakarta (WIB). */

export const APP_TIME_ZONE = "Asia/Jakarta";

const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: APP_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Menghasilkan kunci hari `YYYY-MM-DD` dalam WIB. */
export function toDayKey(date: Date = new Date()): string {
  return dayKeyFormatter.format(date);
}

/** Daftar kunci hari dari terlama ke terbaru, termasuk hari ini. */
export function lastNDayKeys(days: number, now: Date = new Date()): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    keys.push(toDayKey(new Date(now.getTime() - i * 86_400_000)));
  }
  return keys;
}

export function formatDateTimeId(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: APP_TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function formatDateId(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", { timeZone: APP_TIME_ZONE, dateStyle: "long" }).format(new Date(iso));
}

export function formatShortDay(dayKey: string): string {
  const [y, m, d] = dayKey.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d))
  );
}

export function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "-";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}
