import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";
import { buildWhatsAppQuickUrl } from "../lib/booking";

export function FloatingActions() {
  const { openBooking } = useBookingModal();
  const waUrl = buildWhatsAppQuickUrl();

  return (
    <>
      {/* Desktop floating WhatsApp quick action */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("floating_whatsapp_click")}
        aria-label="Chat with Makeover by Sonali on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full border border-[#E8D5B7] bg-[#2A1A1F] px-5 py-3 text-sm font-medium text-[#FBF7F2] shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#3B252C] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4 text-[#E8D5B7]" aria-hidden="true" />
        <span className="whitespace-nowrap">Chat on WhatsApp</span>
      </a>

      {/* Compact mobile sticky bottom bar (keeps total sticky UI compact) */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8D5B7] bg-[#FBF7F2]/95 px-3 py-2 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            onClick={() => trackEvent("mobile_bar_call_click")}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#E8D5B7] bg-white px-3 text-xs font-medium text-[#2A1A1F]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B76E79]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent("mobile_bar_book_click");
              openBooking({ source: "mobile_bottom_bar" });
            }}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#B76E79] px-3 text-xs font-semibold text-white"
          >
            <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book</span>
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("mobile_bar_whatsapp_click")}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#2A1A1F] px-3 text-xs font-medium text-[#FBF7F2]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E8D5B7]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
}
