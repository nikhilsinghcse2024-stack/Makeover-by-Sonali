// Lightweight analytics dispatcher. Replace or wire to GA4 / Meta Pixel as needed.
export function trackEvent(
  eventName: string,
  payload?: Record<string, string | number | boolean | string[]>
): void {
  try {
    const win = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
    };

    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: eventName, ...payload });
    }
    if (typeof win.gtag === "function") {
      win.gtag("event", eventName, payload ?? {});
    }
  } catch {
    // Never allow analytics errors to affect user interactions.
  }
}
