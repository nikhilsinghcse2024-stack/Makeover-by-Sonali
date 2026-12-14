import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "../components/Button";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";

const COMPARISON_ROWS: Array<{
  key: keyof (typeof SITE_CONFIG.packages)[number]["inclusions"];
  label: string;
}> = [
  { key: "trialLook", label: "Trial / Consultation" },
  { key: "makeupType", label: "Makeup Finish" },
  { key: "hairStyling", label: "Hair Styling" },
  { key: "drapingAndSetting", label: "Outfit & Dupatta Draping" },
  { key: "nailService", label: "Nail Care" },
  { key: "familyAddOn", label: "Family Makeup Add-On" },
  { key: "venueTravel", label: "Studio / Venue Travel" },
];

export function PackagesSection() {
  const [viewMode, setViewMode] = useState<"cards" | "compare">("cards");
  const { openBooking } = useBookingModal();

  const handleCheckDate = (pkgName: string) => {
    trackEvent("package_check_date_click", { package: pkgName });
    openBooking({
      occasion: "Bridal / Wedding",
      services: ["Bridal Makeup", "Hair Styling"],
      message: `Interested in the ${pkgName} Bridal Package (please share exact inclusions and pricing).`,
      source: `package_${pkgName.toLowerCase()}`,
    });
  };

  return (
    <Section id="packages" surface="ivory">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Bridal Packages"
          title="Thoughtful tiers for"
          emphasis="intimate & grand celebrations"
          subtitle="Compare single-ceremony styling with multi-day wedding trousseau coverage. All package prices and inclusions below are editable placeholders."
        />

        <div
          role="group"
          aria-label="Package view mode"
          className="inline-flex self-start rounded-full border border-[#E8D5B7] bg-white p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === "cards"}
            onClick={() => setViewMode("cards")}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === "cards"
                ? "bg-[#2A1A1F] text-[#FBF7F2]"
                : "text-[#7A6A6E] hover:text-[#2A1A1F]"
            }`}
          >
            Package Cards
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "compare"}
            onClick={() => setViewMode("compare")}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === "compare"
                ? "bg-[#2A1A1F] text-[#FBF7F2]"
                : "text-[#7A6A6E] hover:text-[#2A1A1F]"
            }`}
          >
            Compare Table
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SITE_CONFIG.packages.map((pkg) => {
            const highlight = Boolean(pkg.isPopular);
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[2rem] border p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                  highlight
                    ? "border-[#B76E79] bg-[#2A1A1F] text-[#FBF7F2] shadow-[0_24px_50px_-24px_rgba(42,26,31,0.45)]"
                    : "border-[#E8D5B7] bg-white text-[#2A1A1F]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`tracking-[0.14em] uppercase ${
                        highlight ? "text-[#E8D5B7]" : "text-[#7A6A6E]"
                      }`}
                    >
                      {pkg.subtitle}
                    </span>
                    {pkg.badgeText ? (
                      <span className="font-semibold tracking-wide text-[#E8D5B7]">
                        {pkg.badgeText}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 font-serif text-3xl font-medium">
                    {pkg.name}
                  </h3>

                  <p
                    className={`mt-2 text-lg font-semibold tabular-nums ${
                      highlight ? "text-[#F3E0DC]" : "text-[#B76E79]"
                    }`}
                  >
                    {pkg.startingPrice}
                  </p>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      highlight ? "text-[#F3E0DC]/80" : "text-[#7A6A6E]"
                    }`}
                  >
                    {pkg.idealFor}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-5 text-sm ${
                      highlight
                        ? "border-[#E8D5B7]/20 text-[#FBF7F2]/90"
                        : "border-[#E8D5B7]/80 text-[#2A1A1F]"
                    }`}
                  >
                    {COMPARISON_ROWS.map((row) => (
                      <li key={row.key} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            highlight ? "text-[#E8D5B7]" : "text-[#B76E79]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-medium">{row.label}:</strong>{" "}
                          <span
                            className={
                              highlight ? "text-[#F3E0DC]/85" : "text-[#7A6A6E]"
                            }
                          >
                            {pkg.inclusions[row.key]}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    variant={highlight ? "primary" : "outline"}
                    className="w-full"
                    onClick={() => handleCheckDate(pkg.name)}
                  >
                    Check my date
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto rounded-[2rem] border border-[#E8D5B7] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E8D5B7] bg-[#F3E0DC]/35">
                <th className="px-6 py-5 font-medium text-[#7A6A6E]">
                  Inclusions (Placeholders)
                </th>
                {SITE_CONFIG.packages.map((pkg) => (
                  <th key={pkg.id} className="px-6 py-5">
                    <div className="flex flex-col">
                      {pkg.badgeText ? (
                        <span className="text-[11px] font-semibold tracking-wider text-[#B76E79] uppercase">
                          {pkg.badgeText}
                        </span>
                      ) : null}
                      <span className="font-serif text-2xl font-medium text-[#2A1A1F]">
                        {pkg.name}
                      </span>
                      <span className="mt-0.5 text-xs font-semibold text-[#7A6A6E] tabular-nums">
                        {pkg.startingPrice}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D5B7]/65">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.key} className="hover:bg-[#FBF7F2]/70">
                  <td className="px-6 py-4 font-medium text-[#2A1A1F]">
                    {row.label}
                  </td>
                  {SITE_CONFIG.packages.map((pkg) => (
                    <td
                      key={`${pkg.id}-${row.key}`}
                      className={`px-6 py-4 text-[#7A6A6E] ${
                        pkg.isPopular ? "bg-[#F3E0DC]/18 text-[#2A1A1F]" : ""
                      }`}
                    >
                      {pkg.inclusions[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-6 py-5 text-xs text-[#7A6A6E]">
                  Confirm exact inclusions &amp; pricing at consultation
                </td>
                {SITE_CONFIG.packages.map((pkg) => (
                  <td key={`${pkg.id}-cta`} className="px-6 py-5">
                    <Button
                      size="sm"
                      variant={pkg.isPopular ? "primary" : "outline"}
                      onClick={() => handleCheckDate(pkg.name)}
                    >
                      Check my date
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}
