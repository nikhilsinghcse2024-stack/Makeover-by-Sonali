import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "../components/Button";
import { MediaFrame } from "../components/MediaFrame";
import { BotanicalFlourish } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { useBookingModal } from "../hooks/useBookingModal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { trackEvent } from "../lib/analytics";
import { buildWhatsAppQuickUrl } from "../lib/booking";

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, reducedMotion]);

  return (
    <span className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const { openBooking } = useBookingModal();
  const reducedMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#FBF7F2] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#7A6A6E]">
              <span className="inline-flex items-center gap-2 font-medium tracking-[0.16em] uppercase">
                <BotanicalFlourish className="text-[#B76E79]" />
                {SITE_CONFIG.brand.eyebrow}
              </span>
            </div>

            <h1 className="font-serif text-[2.65rem] leading-[1.06] font-medium tracking-tight text-[#2A1A1F] sm:text-5xl lg:text-[4rem]">
              {SITE_CONFIG.hero.headlinePrefix}{" "}
              <em className="font-normal italic text-[#B76E79]">
                {SITE_CONFIG.hero.headlineEmphasis}
              </em>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#7A6A6E] sm:text-lg">
              {SITE_CONFIG.hero.subtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                onClick={() => {
                  trackEvent("hero_book_click");
                  openBooking({ source: "hero" });
                }}
              >
                {SITE_CONFIG.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                href={buildWhatsAppQuickUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("hero_whatsapp_click")}
              >
                <MessageCircle
                  className="h-4 w-4 text-[#B76E79]"
                  aria-hidden="true"
                />
                {SITE_CONFIG.hero.secondaryCta}
              </Button>
            </div>

            <p className="mt-5 text-xs text-[#7A6A6E]">
              {SITE_CONFIG.contact.fullAddress} ·{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-medium text-[#2A1A1F] underline underline-offset-4 hover:text-[#B76E79] tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[2.25rem] border border-[#E8D5B7] bg-[#F3E0DC]/40 shadow-[0_24px_60px_-24px_rgba(42,26,31,0.22)] sm:min-h-[480px]">
              <motion.div
                style={reducedMotion ? undefined : { y: imageY }}
                className="h-full w-full will-change-transform"
              >
                <MediaFrame
                  src={SITE_CONFIG.hero.image}
                  alt={SITE_CONFIG.hero.imageAlt}
                  placeholderTitle="Bridal Editorial Portrait"
                  priority
                  className="h-full w-full"
                  imgClassName="scale-[1.03] object-top"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2A1A1F]/45 via-[#2A1A1F]/10 to-transparent"
              />
              <p className="absolute right-5 bottom-4 left-5 text-xs font-medium tracking-wide text-[#FBF7F2]/95">
                Bridal &amp; Occasion Studio · Khandari, Agra
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Trust Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E8D5B7] rounded-[1.75rem] border border-[#E8D5B7] bg-white/75 sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-between px-6 py-4 sm:justify-center sm:gap-3">
            <div className="flex items-center gap-1.5 text-[#B76E79]">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              <span className="font-serif text-2xl font-semibold text-[#2A1A1F]">
                <AnimatedNumber target={SITE_CONFIG.reviewsSummary.rating} decimals={1} />
              </span>
            </div>
            <span className="text-sm font-medium text-[#7A6A6E]">
              Google Rating
            </span>
          </div>

          <div className="flex items-center justify-between px-6 py-4 sm:justify-center sm:gap-3">
            <span className="font-serif text-2xl font-semibold text-[#2A1A1F]">
              <AnimatedNumber target={SITE_CONFIG.reviewsSummary.count} suffix="+" />
            </span>
            <span className="text-sm font-medium text-[#7A6A6E]">
              Reviews on Google
            </span>
          </div>

          <div className="flex items-center justify-between px-6 py-4 sm:justify-center sm:gap-3">
            <span className="font-serif text-xl font-medium text-[#2A1A1F]">
              {SITE_CONFIG.reviewsSummary.specialtyText}
            </span>
            <span className="text-xs text-[#7A6A6E] sm:hidden">
              {SITE_CONFIG.hours.displayDaily}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
