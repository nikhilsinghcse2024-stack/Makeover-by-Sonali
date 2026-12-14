import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";

export function WhyChooseUsSection() {
  return (
    <Section id="why-us" surface="ivory">
      <SectionHeader
        eyebrow="Why Brides & Families Choose Us"
        title="Grounded in what clients"
        emphasis="genuinely experience"
        subtitle="Every promise here reflects recurring themes from real visitor reviews at our Khandari, Agra studio."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SITE_CONFIG.whyChooseUs.map((item, idx) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-[2rem] border border-[#E8D5B7] bg-white p-7"
          >
            <div>
              <p className="font-serif text-xl italic text-[#B76E79] tabular-nums">
                0{idx + 1}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#2A1A1F]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#7A6A6E]">
                {item.description}
              </p>
            </div>
            <p className="mt-5 border-t border-[#E8D5B7]/75 pt-4 text-xs font-medium text-[#7A6A6E]">
              {item.themeSource}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
