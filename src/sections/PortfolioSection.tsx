import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { LightboxModal } from "../components/LightboxModal";
import { MediaFrame } from "../components/MediaFrame";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG, type ServiceCategory } from "../data/site";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Bridal",
  "Engagement",
  "Party",
  "Hair",
  "Nails",
];

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceCategory
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return SITE_CONFIG.portfolio;
    return SITE_CONFIG.portfolio.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const aspectClass = (aspect: "portrait" | "landscape" | "square") => {
    if (aspect === "portrait") return "aspect-[3/4]";
    if (aspect === "landscape") return "aspect-[4/3]";
    return "aspect-square";
  };

  return (
    <Section id="portfolio" surface="blush">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Portfolio Lookbook"
          title="Real finishes &"
          emphasis="editorial studies"
          subtitle="Browse sample bridal, reception, hair, and nail artistry visuals. Replace placeholder tiles directly from the studio content file."
        />

        <div
          role="group"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[#2A1A1F] text-[#FBF7F2]"
                    : "border border-[#E8D5B7] bg-[#FBF7F2] text-[#7A6A6E] hover:text-[#2A1A1F]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="group break-inside-avoid overflow-hidden rounded-[2rem] border border-[#E8D5B7] bg-[#FBF7F2]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block w-full text-left focus-visible:outline-offset-[-4px]"
              aria-label={`View ${item.title} in lightbox`}
            >
              <div
                className={`relative w-full overflow-hidden ${aspectClass(
                  item.aspect
                )}`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.title}
                  placeholderTitle={item.title}
                  placeholderSub={item.placeholderLabel}
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF7F2]/90 text-[#2A1A1F] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <figcaption className="p-5">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#B76E79] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#2A1A1F]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#7A6A6E]">
                  {item.caption}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </Section>
  );
}
