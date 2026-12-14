import { CalendarPlus } from "lucide-react";
import { Button } from "../components/Button";
import { MediaFrame } from "../components/MediaFrame";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";

export function TeamSection() {
  const { openBooking } = useBookingModal();

  const mapSpecialtyService = (specialty: string): string[] => {
    if (specialty.includes("Nail Extensions")) return ["Bridal Nail Extensions"];
    if (specialty.includes("Silk Bliss")) return ["Silk Bliss Hair Treatment"];
    if (specialty.includes("Manicure")) return ["Manicure & Pedicure"];
    if (specialty.includes("Hair Styling")) return ["Hair Styling"];
    return ["Bridal Makeup"];
  };

  return (
    <Section id="team" surface="ivory">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Meet the Team"
          title="Specialists across"
          emphasis="makeup, hair & nails"
          subtitle="Every client review highlights the warmth and precision of our team. Titles and portrait photos below are marked for owner confirmation."
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SITE_CONFIG.team.map((member) => (
          <article
            key={member.id}
            className="flex flex-col justify-between rounded-[2rem] border border-[#E8D5B7] bg-white p-6"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-[#E8D5B7]/65">
                <MediaFrame
                  src={member.photo}
                  alt={`${member.name} — ${member.specialty}`}
                  placeholderTitle={member.name}
                  placeholderSub="Artist photo to be added"
                />
              </div>

              <p className="mt-5 text-xs font-medium tracking-[0.12em] text-[#B76E79] uppercase">
                {member.roleTitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#2A1A1F]">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#2A1A1F]">
                {member.specialty}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#7A6A6E]">
                {member.bio}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E8D5B7]/75 pt-4">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  trackEvent("team_book_click", { artist: member.name });
                  openBooking({
                    services: mapSpecialtyService(member.specialty),
                    message: `Requested specialist: ${member.name} (${member.specialty})`,
                    source: `team_${member.id}`,
                  });
                }}
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                Book with {member.name}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
