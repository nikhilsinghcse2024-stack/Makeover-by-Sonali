import { useState } from "react";
import { X } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const { openBooking } = useBookingModal();

  if (!SITE_CONFIG.announcement.enabled || dismissed) {
    return null;
  }

  return (
    <div className="relative z-40 border-b border-[#E8D5B7]/60 bg-[#2A1A1F] px-4 py-2 text-[#FBF7F2]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 text-xs sm:justify-center sm:text-[13px]">
        <p className="truncate text-[#F3E0DC]">
          {SITE_CONFIG.announcement.message}
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              trackEvent("announcement_cta_click");
              openBooking({ source: "announcement_bar" });
            }}
            className="whitespace-nowrap font-medium text-[#E8D5B7] underline underline-offset-4 transition-colors hover:text-white"
          >
            {SITE_CONFIG.announcement.ctaLabel}
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss seasonal notice"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#F3E0DC]/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
