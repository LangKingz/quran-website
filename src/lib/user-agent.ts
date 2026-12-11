import type { DeviceType } from "@/lib/types";

export interface ParsedUserAgent {
  os: string;
  osVersion: string | null;
  browser: string;
  deviceType: DeviceType;
}

const BOT_PATTERN = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python-requests|axios|go-http-client/i;

/** Parser user-agent ringan: hanya kategori umum, tanpa fingerprint detail. */
export function parseUserAgent(ua: string | null | undefined): ParsedUserAgent {
  const agent = (ua ?? "").slice(0, 512);
  if (!agent) return { os: "Unknown", osVersion: null, browser: "Unknown", deviceType: "unknown" };

  if (BOT_PATTERN.test(agent)) return { os: "Bot", osVersion: null, browser: "Bot", deviceType: "bot" };

  let os = "Other";
  let osVersion: string | null = null;
  let match: RegExpMatchArray | null;

  if ((match = agent.match(/Android\s([\d.]+)/i))) {
    os = "Android";
    osVersion = match[1];
  } else if ((match = agent.match(/(?:iPhone|iPad|iPod).*?OS\s([\d_]+)/i))) {
    os = "iOS";
    osVersion = match[1].replace(/_/g, ".");
  } else if ((match = agent.match(/Windows NT\s([\d.]+)/i))) {
    os = "Windows";
    osVersion = match[1];
  } else if (/CrOS/i.test(agent)) {
    os = "ChromeOS";
  } else if ((match = agent.match(/Mac OS X\s([\d_.]+)/i))) {
    os = "macOS";
    osVersion = match[1].replace(/_/g, ".");
  } else if (/Linux/i.test(agent)) {
    os = "Linux";
  }

  let browser = "Other";
  if (/Edg\//i.test(agent)) browser = "Edge";
  else if (/OPR\/|Opera/i.test(agent)) browser = "Opera";
  else if (/SamsungBrowser/i.test(agent)) browser = "Samsung Internet";
  else if (/MiuiBrowser/i.test(agent)) browser = "Mi Browser";
  else if (/Firefox\//i.test(agent)) browser = "Firefox";
  else if (/Chrome\//i.test(agent)) browser = "Chrome";
  else if (/Safari\//i.test(agent)) browser = "Safari";

  let deviceType: DeviceType = "desktop";
  if (/iPad|Tablet/i.test(agent) || (os === "Android" && !/Mobile/i.test(agent))) deviceType = "tablet";
  else if (/Mobi|iPhone|iPod|Android/i.test(agent)) deviceType = "mobile";

  return { os, osVersion, browser, deviceType };
}
