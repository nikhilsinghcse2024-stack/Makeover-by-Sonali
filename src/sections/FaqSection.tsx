import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);

  return (
    <Section id="faq" surface="blush">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="Questions & Policies"
            title="Everything you need"
            emphasis="before you book"
            subtitle="Clear answers on bridal trials, timing, family looks, venue travel, and studio policies."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#E8D5B7] rounded-[2rem] border border-[#E8D5B7] bg-[#FBF7F2] px-6 sm:px-8">
            {SITE_CONFIG.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-btn-${faq.id}`;

              return (
                <div key={faq.id} className="py-5">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 text-left font-serif text-xl font-medium text-[#2A1A1F] transition-colors hover:text-[#B76E79] sm:text-2xl"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#B76E79] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-3 pr-6 text-sm leading-relaxed text-[#7A6A6E]"
                    >
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
