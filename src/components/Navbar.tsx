import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";
import { Button } from "./Button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Academy", href: "#academy" },
  { label: "Reviews", href: "#reviews" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBooking } = useBookingModal();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E8D5B7]/65 bg-[#FBF7F2]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#2A1A1F] whitespace-nowrap shrink-0 sm:text-2xl"
          >
            {SITE_CONFIG.brand.name}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#7A6A6E] underline-offset-4 transition-colors duration-150 hover:text-[#2A1A1F] hover:underline whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                trackEvent("navbar_book_click");
                openBooking({ source: "navbar" });
              }}
            >
              Book Consultation
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F] transition-colors hover:bg-[#F3E0DC]/50 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Menu */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#2A1A1F]/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col justify-between bg-[#FBF7F2] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#E8D5B7] pb-4">
                <span className="font-serif text-xl font-semibold text-[#2A1A1F]">
                  {SITE_CONFIG.brand.name}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile links"
                className="mt-6 flex flex-col gap-1"
              >
                {[
                  ...NAV_LINKS,
                  { label: "Look Finder", href: "#look-finder" },
                  { label: "Team", href: "#team" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Location", href: "#location" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium text-[#2A1A1F] transition-colors hover:bg-[#F3E0DC]/55"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E8D5B7] pt-5">
              <Button
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  trackEvent("mobile_menu_book_click");
                  openBooking({ source: "mobile_menu" });
                }}
              >
                Book Consultation
              </Button>
              <p className="mt-3 text-center text-xs text-[#7A6A6E]">
                {SITE_CONFIG.hours.daysSummary} · {SITE_CONFIG.hours.displayDaily}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
