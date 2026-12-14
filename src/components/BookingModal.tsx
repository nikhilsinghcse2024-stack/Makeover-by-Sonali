import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { BookingForm } from "./BookingForm";

export function BookingModal() {
  const { isOpen, prefill, closeBooking } = useBookingModal();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeBooking();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#2A1A1F]/55 backdrop-blur-xs"
        onClick={closeBooking}
      />

      <div
        ref={dialogRef}
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[#E8D5B7] bg-[#FBF7F2] p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E8D5B7] pb-5">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#B76E79] uppercase">
              {SITE_CONFIG.brand.name} · Khandari, Agra
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#2A1A1F] sm:text-3xl"
            >
              Book Your <em className="italic text-[#B76E79]">Consultation</em>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeBooking}
            aria-label="Close booking dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F] transition-colors hover:bg-[#F3E0DC]/60"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <BookingForm
          idPrefix="modal-booking"
          initialServices={prefill.services}
          initialOccasion={prefill.occasion}
          initialMessage={prefill.message}
        />
      </div>
    </div>
  );
}
