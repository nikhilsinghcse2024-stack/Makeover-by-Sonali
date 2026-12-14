import { SITE_CONFIG } from "../data/site";

export interface BookingPayload {
  name: string;
  phone: string;
  occasion: string;
  eventDate: string;
  services: string[];
  locationPreference: "At studio" | "At my venue";
  message: string;
  honeypot?: string;
}

const RATE_LIMIT_KEY = "mbs_last_booking_ts";
const RATE_LIMIT_MS = 20_000;

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateBooking(payload: BookingPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!isValidIndianPhone(payload.phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!payload.occasion.trim()) {
    errors.occasion = "Please choose an occasion.";
  }

  if (!payload.eventDate) {
    errors.eventDate = "Please pick your event date.";
  } else if (payload.eventDate < getTodayIsoDate()) {
    errors.eventDate = "Please select today or an upcoming date.";
  }

  if (payload.services.length === 0) {
    errors.services = "Select at least one service you are interested in.";
  }

  return errors;
}

export function checkRateLimit(): boolean {
  try {
    const last = Number(window.localStorage.getItem(RATE_LIMIT_KEY) || "0");
    if (Date.now() - last < RATE_LIMIT_MS) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

export function recordBookingSubmission(): void {
  try {
    window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // Ignore storage unavailability
  }
}

export function buildWhatsAppBookingUrl(payload: BookingPayload): string {
  const lines = [
    `Hello ${SITE_CONFIG.brand.name}, I would like to enquire for a consultation / booking.`,
    `Name: ${payload.name.trim()}`,
    `Phone: +91 ${normalizeIndianPhone(payload.phone)}`,
    `Occasion: ${payload.occasion}`,
    `Event Date: ${payload.eventDate}`,
    `Services: ${payload.services.join(", ")}`,
    `Preference: ${payload.locationPreference}`,
  ];

  if (payload.message.trim()) {
    lines.push(`Notes: ${payload.message.trim()}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export function buildWhatsAppQuickUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ??
      `Hello ${SITE_CONFIG.brand.name}, I would like to enquire about booking a consultation.`
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export async function postBookingWebhook(payload: BookingPayload): Promise<void> {
  const webhookUrl = SITE_CONFIG.integrations.bookingWebhookUrl.trim();
  if (!webhookUrl) return;

  try {
    // Google Apps Script webhooks commonly require no-cors mode from static browsers.
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submittedAt: new Date().toISOString(),
        name: payload.name.trim(),
        phone: normalizeIndianPhone(payload.phone),
        occasion: payload.occasion,
        eventDate: payload.eventDate,
        services: payload.services.join(", "),
        locationPreference: payload.locationPreference,
        message: payload.message.trim(),
      }),
    });
  } catch {
    // Webhook failure should never block the user's WhatsApp confirmation flow.
  }
}
