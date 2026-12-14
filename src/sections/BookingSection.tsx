import { CalendarHeart, Clock, Phone } from "lucide-react";
import { BookingForm } from "../components/BookingForm";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";

export function BookingSection() {
  return (
    <Section id="book" surface="ivory">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Reserve Your Date"
            title="Book your bridal or"
            emphasis="studio consultation"
            subtitle="Share your event date, preferred services, and whether you prefer visiting our Khandari studio or venue styling. We respond promptly on WhatsApp."
          />

          <div className="mt-8 space-y-4 border-t border-[#E8D5B7] pt-6 text-sm text-[#7A6A6E]">
            <div className="flex items-start gap-3">
              <CalendarHeart
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E79]"
                aria-hidden="true"
              />
              <p>
                <strong className="font-medium text-[#2A1A1F]">
                  Bridal dates fill fast. Book your trial early.
                </strong>{" "}
                Multi-day enquiries (e.g. Engagement + Wedding, or Nikah +
                Reception) can be requested in a single form.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E79]"
                aria-hidden="true"
              />
              <p className="tabular-nums">
                {SITE_CONFIG.hours.daysSummary}, {SITE_CONFIG.hours.displayDaily}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E79]"
                aria-hidden="true"
              />
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-medium text-[#2A1A1F] underline underline-offset-4 hover:text-[#B76E79] tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2.25rem] border border-[#E8D5B7] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(42,26,31,0.14)] sm:p-8">
            <BookingForm idPrefix="section-booking" />
          </div>
        </div>
      </div>
    </Section>
  );
}
