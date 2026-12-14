import { ArrowUpRight } from "lucide-react";
import { Button } from "../components/Button";
import { MediaFrame } from "../components/MediaFrame";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG, type ServiceItem } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";

export function ServicesSection() {
  const { openBooking } = useBookingModal();

  const mapServiceOption = (title: string): string => {
    if (title.includes("Engagement")) return "Engagement / Nikah / Reception";
    if (title.includes("Party")) return "Party / Family Makeup";
    return title;
  };

  return (
    <Section id="services" surface="blush">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Signature Menu"
          title="Crafted rituals for"
          emphasis="every ceremony"
          subtitle="From luminous bridal skin and Silk Bliss hair care to custom bridal nail extensions — every appointment is tailored around your schedule and lighting."
        />
        <p className="text-xs text-[#7A6A6E]">
          Rates &amp; timings shown are placeholders — confirm exact quotes at consultation.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(SITE_CONFIG.services as ServiceItem[]).map((service, index) => (
          <article
            key={service.id}
            className={`group flex flex-col justify-between rounded-[2rem] border border-[#E8D5B7] bg-[#FBF7F2] p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
              index === 0 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div>
              {service.image ? (
                <div className="mb-5 aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-[#E8D5B7]/60">
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    placeholderTitle={service.title}
                    imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-2 text-xs text-[#7A6A6E]">
                <span className="font-medium tracking-[0.12em] uppercase">
                  {service.category}
                </span>
                <span className="tabular-nums">{service.duration}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-medium text-[#2A1A1F]">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#7A6A6E]">
                {service.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E8D5B7]/80 pt-4">
              <div>
                <p className="text-[11px] tracking-wider text-[#7A6A6E] uppercase">
                  Indicative Rate
                </p>
                <p className="text-sm font-semibold text-[#2A1A1F] tabular-nums">
                  {service.startingPrice}
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const mapped = mapServiceOption(service.title);
                  trackEvent("service_book_click", { service: service.title });
                  openBooking({
                    services: [mapped],
                    source: `service_${service.id}`,
                  });
                }}
              >
                Book this
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
