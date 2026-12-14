import { SITE_CONFIG } from "../data/site";

export interface StudioOpenStatus {
  isOpen: boolean;
  label: string;
  hoursLabel: string;
}

/**
 * Computes whether the Khandari, Agra studio is currently open based on
 * India Standard Time (Asia/Kolkata) so visitors anywhere see real studio hours.
 */
export function getStudioOpenStatus(now: Date = new Date()): StudioOpenStatus {
  const { openHour24, closeHour24, displayDaily } = SITE_CONFIG.hours;

  let hour = now.getHours();
  let minute = now.getMinutes();

  try {
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const hPart = parts.find((p) => p.type === "hour")?.value;
    const mPart = parts.find((p) => p.type === "minute")?.value;
    if (hPart !== undefined && mPart !== undefined) {
      hour = Number(hPart) % 24;
      minute = Number(mPart);
    }
  } catch {
    // Fallback to local clock if Intl timezone is unavailable.
  }

  const totalMinutes = hour * 60 + minute;
  const openMinutes = openHour24 * 60;
  const closeMinutes = closeHour24 * 60;

  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen ? "Open now until 10:00 PM" : "Opens daily at 10:00 AM",
    hoursLabel: displayDaily,
  };
}
