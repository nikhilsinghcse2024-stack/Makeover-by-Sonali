import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "../components/Button";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { trackEvent } from "../lib/analytics";

export function LocationSection() {
  return (
    <Section id="location" surface="blush">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Visit the Studio"
            title="Find us in"
            emphasis="Khandari, Agra"
            subtitle="Conveniently located at Shanti City Center, open all seven days from morning till evening."
          />

          <div className="mt-8 space-y-5 rounded-[2rem] border border-[#E8D5B7] bg-[#FBF7F2] p-6">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#B76E79]"
                aria-hidden="true"
              />
              <address className="not-italic text-sm leading-relaxed text-[#2A1A1F]">
                {SITE_CONFIG.contact.addressLine1}
                <br />
                {SITE_CONFIG.contact.addressLine2}
                <br />
                {SITE_CONFIG.contact.addressPostal}
              </address>
            </div>

            <div className="flex items-center gap-3 border-t border-[#E8D5B7]/75 pt-4">
              <Phone
                className="h-4 w-4 shrink-0 text-[#B76E79]"
                aria-hidden="true"
              />
              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent("location_call_click")}
                className="text-sm font-semibold text-[#2A1A1F] underline underline-offset-4 hover:text-[#B76E79] tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>

            <div className="border-t border-[#E8D5B7]/75 pt-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#2A1A1F] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#B76E79]" aria-hidden="true" />
                <span>Studio Hours</span>
              </div>
              <p className="text-sm text-[#7A6A6E] tabular-nums">
                {SITE_CONFIG.hours.daysSummary} · {SITE_CONFIG.hours.displayDaily}
              </p>
            </div>

            <div className="pt-2">
              <Button
                href={SITE_CONFIG.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                onClick={() => trackEvent("get_directions_click")}
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="h-full min-h-[380px] overflow-hidden rounded-[2.25rem] border border-[#E8D5B7] bg-white shadow-[0_20px_50px_-28px_rgba(42,26,31,0.16)] lg:min-h-[480px]">
            <iframe
              title="Map showing Makeover by Sonali at Shanti City Center, Khandari, Agra"
              src={SITE_CONFIG.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full border-0 lg:min-h-[480px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
