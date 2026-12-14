import React, { useState } from "react";
import { Lock, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { Section, SectionHeader } from "../components/Section";
import { useBookingModal } from "../hooks/useBookingModal";
import { trackEvent } from "../lib/analytics";
import {
  findMyLook,
  type LookFinish,
  type LookOccasion,
  type LookRecommendation,
  type LookSkinTone,
  type OutfitColourFamily,
} from "../lib/lookFinder";

const OCCASIONS: LookOccasion[] = [
  "Wedding",
  "Engagement",
  "Reception",
  "Party",
  "Photoshoot",
];

const SKIN_TONES: LookSkinTone[] = ["Fair", "Wheatish", "Medium", "Deep"];

const FINISHES: LookFinish[] = ["Natural glow", "Soft glam", "Full glam"];

const OUTFIT_COLOURS: OutfitColourFamily[] = [
  "Crimson & Maroon",
  "Ivory, Cream & Champagne",
  "Blush, Rose & Peach",
  "Emerald & Sage",
  "Midnight, Wine & Jewel Tones",
  "Mustard, Gold & Rust",
];

export function LookFinderSection() {
  const { openBooking } = useBookingModal();

  const [occasion, setOccasion] = useState<LookOccasion | "">("");
  const [skinTone, setSkinTone] = useState<LookSkinTone | "">("");
  const [finish, setFinish] = useState<LookFinish | "">("");
  const [outfitColour, setOutfitColour] = useState<OutfitColourFamily | "">("");

  const [validationError, setValidationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LookRecommendation | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!occasion || !skinTone || !finish || !outfitColour) {
      setValidationError(
        "Please select your occasion, skin tone, preferred finish, and outfit colour family to preview your look."
      );
      return;
    }

    setValidationError(null);
    setLoading(true);

    const recommendation = await findMyLook({
      occasion,
      skinTone,
      finish,
      outfitColour,
    });

    trackEvent("look_finder_generated", {
      occasion,
      skinTone,
      finish,
      outfitColour,
    });

    setResult(recommendation);
    setLoading(false);
  };

  const handleBookFromLook = () => {
    trackEvent("look_finder_unlock_book_click", {
      occasion: occasion || "Not selected",
      finish: finish || "Not selected",
    });

    const mappedOccasion =
      occasion === "Wedding"
        ? "Bridal / Wedding"
        : occasion === "Party" || occasion === "Photoshoot"
          ? "Party / Sangeet"
          : occasion || "Bridal / Wedding";

    const mappedService =
      occasion === "Wedding"
        ? "Bridal Makeup"
        : occasion === "Engagement" || occasion === "Reception"
          ? "Engagement / Nikah / Reception"
          : "Party / Family Makeup";

    const summaryNote = [
      "Request: Full look plan",
      occasion ? `Occasion: ${occasion}` : "",
      skinTone ? `Skin tone: ${skinTone}` : "",
      finish ? `Preferred finish: ${finish}` : "",
      outfitColour ? `Outfit colour family: ${outfitColour}` : "",
      result ? `Preview style: ${result.styleName}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    openBooking({
      occasion: mappedOccasion,
      services: [mappedService, "Hair Styling"],
      message: summaryNote,
      source: "look_finder",
    });
  };

  return (
    <Section id="look-finder" surface="espresso">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Quiz Column */}
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="Find My Look"
            title="Preview your"
            emphasis="bridal direction"
            subtitle="Choose four quick preferences to preview a tailored makeup finish and skin prep note before your studio consultation."
            dark
          />

          <form onSubmit={handleGenerate} noValidate className="mt-8 space-y-6">
            <div>
              <span className="mb-2.5 block text-xs font-medium tracking-[0.14em] text-[#E8D5B7] uppercase">
                1. Occasion
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((opt) => {
                  const active = occasion === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setOccasion(opt);
                        setValidationError(null);
                      }}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? "border-[#B76E79] bg-[#B76E79] text-white"
                          : "border-[#E8D5B7]/30 bg-white/5 text-[#F3E0DC] hover:border-[#E8D5B7]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2.5 block text-xs font-medium tracking-[0.14em] text-[#E8D5B7] uppercase">
                2. Skin Tone
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SKIN_TONES.map((opt) => {
                  const active = skinTone === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSkinTone(opt);
                        setValidationError(null);
                      }}
                      className={`rounded-2xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#B76E79] bg-[#B76E79] text-white"
                          : "border-[#E8D5B7]/30 bg-white/5 text-[#F3E0DC] hover:border-[#E8D5B7]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2.5 block text-xs font-medium tracking-[0.14em] text-[#E8D5B7] uppercase">
                3. Preferred Finish
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {FINISHES.map((opt) => {
                  const active = finish === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setFinish(opt);
                        setValidationError(null);
                      }}
                      className={`rounded-2xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#B76E79] bg-[#B76E79] text-white"
                          : "border-[#E8D5B7]/30 bg-white/5 text-[#F3E0DC] hover:border-[#E8D5B7]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="look-outfit-colour"
                className="mb-2.5 block text-xs font-medium tracking-[0.14em] text-[#E8D5B7] uppercase"
              >
                4. Outfit Colour Family
              </label>
              <select
                id="look-outfit-colour"
                value={outfitColour}
                onChange={(e) => {
                  setOutfitColour(e.target.value as OutfitColourFamily | "");
                  setValidationError(null);
                }}
                className="w-full rounded-2xl border border-[#E8D5B7]/35 bg-[#362329] px-4 py-3 text-sm text-[#FBF7F2] focus:border-[#B76E79] focus:outline-none"
              >
                <option value="">Choose outfit colour family...</option>
                {OUTFIT_COLOURS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {validationError ? (
              <p
                role="alert"
                className="rounded-2xl border border-[#B76E79]/50 bg-[#B76E79]/15 px-4 py-3 text-xs text-[#F3E0DC]"
              >
                {validationError}
              </p>
            ) : null}

            <div className="pt-1">
              <Button type="submit" size="lg" disabled={loading}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {loading ? "Curating Your Preview..." : "Preview My Look"}
              </Button>
            </div>
          </form>
        </div>

        {/* Preview Column */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div className="rounded-[2.25rem] border border-[#E8D5B7]/25 bg-[#FBF7F2] p-6 text-[#2A1A1F] shadow-2xl sm:p-8">
            {loading ? (
              <div aria-busy="true" aria-label="Preparing your look preview" className="space-y-5">
                <div className="h-4 w-32 animate-pulse rounded bg-[#E8D5B7]/60" />
                <div className="h-8 w-3/4 animate-pulse rounded bg-[#E8D5B7]/70" />
                <div className="h-16 w-full animate-pulse rounded-2xl bg-[#F3E0DC]/70" />
                <div className="space-y-3 border-t border-[#E8D5B7] pt-5">
                  <div className="h-14 w-full animate-pulse rounded-2xl bg-[#F3E0DC]/60" />
                  <div className="h-14 w-full animate-pulse rounded-2xl bg-[#F3E0DC]/60" />
                </div>
              </div>
            ) : result ? (
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#B76E79] uppercase">
                  Your Look Preview
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-medium text-[#2A1A1F]">
                  {result.styleName}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#7A6A6E]">
                  {result.styleSummary}
                </p>

                {/* Visible Tip */}
                <div className="mt-5 rounded-2xl border border-[#E8D5B7] bg-white p-4">
                  <p className="text-xs font-semibold tracking-wider text-[#2A1A1F] uppercase">
                    Base &amp; Finish Tip
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#7A6A6E]">
                    {result.baseTip}
                  </p>
                </div>

                {/* Blurred & Locked Details */}
                <div className="mt-4 space-y-3">
                  {[
                    {
                      label: "Eye & Lip Colour Direction",
                      value: result.eyeAndLipDirection,
                    },
                    {
                      label: "Hair Styling Suggestion",
                      value: result.hairSuggestion,
                    },
                    {
                      label: "Bridal Nail Suggestion",
                      value: result.nailSuggestion,
                    },
                  ].map((locked) => (
                    <div
                      key={locked.label}
                      className="relative overflow-hidden rounded-2xl border border-[#E8D5B7]/80 bg-[#F3E0DC]/35 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wider text-[#2A1A1F] uppercase">
                          {locked.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9C5662]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          Locked
                        </span>
                      </div>
                      <p
                        aria-hidden="true"
                        className="mt-1.5 select-none text-sm text-[#7A6A6E] blur-[5px]"
                      >
                        {locked.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex min-h-[300px] flex-col justify-center text-center">
                <p className="text-xs font-medium tracking-[0.16em] text-[#B76E79] uppercase">
                  Personalised Preview
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#2A1A1F] sm:text-3xl">
                  Discover a finish tailored to your outfit &amp; undertone
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#7A6A6E]">
                  Select your four preferences on the left to unlock an instant
                  style preview and base preparation tip.
                </p>
              </div>
            )}

            {/* Unlock CTA Card */}
            <div className="mt-6 rounded-2xl border border-[#B76E79]/35 bg-[#F3E0DC]/50 p-5">
              <p className="font-serif text-xl font-medium text-[#2A1A1F]">
                Unlock your full personalised look with a consultation with our
                artists
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Button onClick={handleBookFromLook}>
                  Book a Consultation
                </Button>
                <p className="text-xs text-[#7A6A6E]">
                  General styling guidance. Final look is decided at your
                  consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
