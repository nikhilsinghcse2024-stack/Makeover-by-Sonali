import React from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface SectionProps {
  id?: string;
  surface?: "ivory" | "blush" | "espresso";
  className?: string;
  children: React.ReactNode;
}

const SURFACE_CLASSES: Record<NonNullable<SectionProps["surface"]>, string> = {
  ivory: "bg-[#FBF7F2] text-[#2A1A1F]",
  blush: "bg-[#F3E0DC]/55 text-[#2A1A1F]",
  espresso: "bg-[#2A1A1F] text-[#FBF7F2]",
};

export function BotanicalFlourish({
  className = "text-[#B76E79]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 16"
      fill="none"
      className={`h-3.5 w-10 shrink-0 ${className}`}
    >
      <path
        d="M2 8.5C9 8.5 14 4 24 8C34 12 39 7.5 46 7.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M24 8C24 4.5 26.8 2.2 29.5 2.5C29.2 5.4 26.8 7.5 24 8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="17" cy="6.2" r="1.1" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  emphasis,
  subtitle,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  emphasis?: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={
        isCenter
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] ${
          dark ? "text-[#E8D5B7]" : "text-[#7A6A6E]"
        }`}
      >
        <BotanicalFlourish
          className={dark ? "text-[#E8D5B7]" : "text-[#B76E79]"}
        />
        <span className="uppercase">{eyebrow}</span>
      </div>
      <h2
        className={`font-serif text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.85rem] ${
          dark ? "text-[#FBF7F2]" : "text-[#2A1A1F]"
        }`}
      >
        {title}{" "}
        {emphasis ? (
          <em
            className={`font-normal italic ${
              dark ? "text-[#E8D5B7]" : "text-[#B76E79]"
            }`}
          >
            {emphasis}
          </em>
        ) : null}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.025rem] ${
            dark ? "text-[#F3E0DC]/85" : "text-[#7A6A6E]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  surface = "ivory",
  className = "",
  children,
}: SectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id={id}
      className={`relative border-t border-[#E8D5B7]/55 py-16 sm:py-20 lg:py-24 ${SURFACE_CLASSES[surface]} ${className}`}
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
