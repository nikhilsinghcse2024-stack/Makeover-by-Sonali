import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Star } from "lucide-react";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { trackEvent } from "../lib/analytics";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = SITE_CONFIG.reviews;
  const current = reviews[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setActiveIndex((i) => (i + 1) % reviews.length);

  return (
    <Section id="reviews" surface="blush">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Client Stories"
          title="4.9 Google Rating from"
          emphasis="445+ reviews"
          subtitle="Unedited feedback shared by clients for bridal makeup, Nikah & reception looks, Silk Bliss hair care, and bridal nail extensions."
        />

        <a
          href={SITE_CONFIG.reviewsSummary.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("google_reviews_link_click")}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2A1A1F] underline underline-offset-4 transition-colors hover:text-[#B76E79] whitespace-nowrap shrink-0"
        >
          <span>Read all reviews on Google</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-10 rounded-[2.25rem] border border-[#E8D5B7] bg-[#FBF7F2] p-7 shadow-[0_20px_50px_-28px_rgba(42,26,31,0.16)] sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#7A6A6E]">
            <span className="font-semibold tracking-[0.14em] text-[#2A1A1F] uppercase">
              Google Review
            </span>
            <span aria-hidden="true">·</span>
            <span>{current.category}</span>
          </div>

          <div
            className="flex items-center gap-1 text-[#B76E79]"
            aria-label={`${current.rating} out of 5 stars`}
          >
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <blockquote className="mt-6 font-serif text-2xl leading-[1.4] font-normal text-[#2A1A1F] sm:text-3xl">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#E8D5B7] pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#2A1A1F]">
              {current.reviewerName}
            </p>
            <p className="text-xs text-[#7A6A6E]">
              Verified Google Review · {activeIndex + 1} of {reviews.length}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {reviews.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-7 bg-[#B76E79]"
                      : "w-2.5 bg-[#E8D5B7] hover:bg-[#B76E79]/50"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 pl-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] bg-white text-[#2A1A1F] transition-colors hover:border-[#B76E79]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] bg-white text-[#2A1A1F] transition-colors hover:border-[#B76E79]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
