import React, { useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#B76E79] text-white hover:bg-[#9C5662] shadow-[0_8px_24px_-8px_rgba(183,110,121,0.55)]",
  secondary:
    "bg-[#2A1A1F] text-[#FBF7F2] hover:bg-[#3F2930] shadow-[0_8px_24px_-10px_rgba(42,26,31,0.4)]",
  outline:
    "border border-[#E8D5B7] bg-transparent text-[#2A1A1F] hover:border-[#B76E79] hover:bg-[#F3E0DC]/40",
  ghost:
    "bg-transparent text-[#2A1A1F] hover:bg-[#F3E0DC]/50",
  light:
    "bg-[#FBF7F2] text-[#2A1A1F] hover:bg-[#F3E0DC] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.3)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs font-medium min-h-[38px]",
  md: "px-6 py-3 text-sm font-medium min-h-[44px]",
  lg: "px-7 py-3.5 text-sm font-semibold min-h-[48px]",
};

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;

  const reducedMotion = usePrefersReducedMotion();
  const [glow, setGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const elRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || variant !== "primary" || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    if (glow.active) {
      setGlow((prev) => ({ ...prev, active: false }));
    }
  };

  const sharedClasses = [
    "relative inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0",
    "transition-[background-color,border-color,transform,box-shadow] duration-200 ease-out",
    "active:scale-[0.985] overflow-hidden select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  const glowLayer =
    variant === "primary" && !reducedMotion ? (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(circle 90px at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.26), transparent 70%)`,
        }}
      />
    ) : null;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorProps;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={sharedClasses}
        {...anchorRest}
      >
        {glowLayer}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  const buttonRest = rest as ButtonProps;
  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={buttonRest.type ?? "button"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={sharedClasses}
      {...buttonRest}
    >
      {glowLayer}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
