import { Instagram } from "lucide-react";
import { Button } from "../components/Button";
import { MediaFrame } from "../components/MediaFrame";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { trackEvent } from "../lib/analytics";

export function InstagramSection() {
  return (
    <Section id="instagram" surface="ivory">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Studio Journal"
          title="Recent moments &"
          emphasis="behind the chair"
          subtitle={`Follow ${SITE_CONFIG.social.instagramHandle} for real bridal looks, Silk Bliss hair finishes, and nail artistry updates.`}
        />

        <Button
          variant="outline"
          href={SITE_CONFIG.social.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("instagram_follow_click")}
        >
          <Instagram className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
          Follow us
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SITE_CONFIG.instagramTiles.map((tile) => (
          <a
            key={tile.id}
            href={SITE_CONFIG.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("instagram_tile_click", { tile: tile.id })}
            aria-label={`${tile.title} on Instagram`}
            className="group relative aspect-square overflow-hidden rounded-[1.5rem] border border-[#E8D5B7] bg-[#F3E0DC]/30"
          >
            <MediaFrame
              src={tile.image}
              alt={tile.title}
              placeholderTitle={tile.title}
              placeholderSub={tile.category}
              imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </a>
        ))}
      </div>
    </Section>
  );
}
