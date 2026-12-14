import { Instagram, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { buildWhatsAppQuickUrl } from "../lib/booking";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8D5B7] bg-[#FBF7F2] pt-14 pb-24 text-[#2A1A1F] md:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#E8D5B7] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-tight text-[#2A1A1F]"
            >
              {SITE_CONFIG.brand.name}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#7A6A6E]">
              {SITE_CONFIG.brand.tagline} Bridal, engagement, Nikah, reception
              and occasion artistry in Khandari, Agra.
            </p>
            <p className="mt-4 text-xs text-[#7A6A6E]">
              {SITE_CONFIG.contact.fullAddress}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7A6A6E] uppercase">
              Quick Links
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#2A1A1F]"
            >
              <a href="#services" className="hover:text-[#B76E79]">
                Services
              </a>
              <a href="#packages" className="hover:text-[#B76E79]">
                Bridal Packages
              </a>
              <a href="#portfolio" className="hover:text-[#B76E79]">
                Portfolio
              </a>
              <a href="#look-finder" className="hover:text-[#B76E79]">
                Find My Look
              </a>
              <a href="#team" className="hover:text-[#B76E79]">
                Meet the Team
              </a>
              <a href="#academy" className="hover:text-[#B76E79]">
                Makeup Academy
              </a>
              <a href="#reviews" className="hover:text-[#B76E79]">
                Reviews
              </a>
              <a href="#faq" className="hover:text-[#B76E79]">
                FAQ
              </a>
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7A6A6E] uppercase">
              Connect
            </p>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2 text-[#2A1A1F] hover:text-[#B76E79] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#7A6A6E] tabular-nums">
                {SITE_CONFIG.hours.daysSummary} · {SITE_CONFIG.hours.displayDaily}
              </p>

              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F] transition-colors hover:border-[#B76E79] hover:text-[#B76E79]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppQuickUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F] transition-colors hover:border-[#B76E79] hover:text-[#B76E79]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#7A6A6E] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brand.name}. All rights reserved.
          </p>
          <p>4.9 Google Rating · 445+ Reviews · Khandari, Agra</p>
        </div>
      </div>
    </footer>
  );
}
