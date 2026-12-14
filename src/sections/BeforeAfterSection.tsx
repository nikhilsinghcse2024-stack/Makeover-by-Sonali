import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { MediaFrame } from "../components/MediaFrame";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setPosition(Math.round(clamped));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <Section id="transformation" surface="ivory">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Skin-First Artistry"
            title="Balanced glow,"
            emphasis="never heavy"
            subtitle="Drag the divider to compare bare prepped skin against our luminous bridal finish. Focus stays on smooth texture, softly sculpted cheekbones, and natural warmth."
          />

          <div className="mt-6 space-y-2 border-t border-[#E8D5B7] pt-5 text-sm text-[#7A6A6E]">
            <p>
              <strong className="font-medium text-[#2A1A1F]">Left:</strong> Bare,
              moisturised skin before colour correction or foundation.
            </p>
            <p>
              <strong className="font-medium text-[#2A1A1F]">Right:</strong>{" "}
              Luminous bridal soft-glam tailored for daylight and flash.
            </p>
            <p className="pt-2 text-xs italic text-[#7A6A6E]">
              {SITE_CONFIG.beforeAfter.consentNote}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after bridal makeup comparison slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={position}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[3/4] max-h-[560px] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[2.25rem] border border-[#E8D5B7] bg-[#F3E0DC]/40 shadow-[0_24px_50px_-24px_rgba(42,26,31,0.2)] sm:aspect-[4/4]"
          >
            {/* After image (full frame underneath) */}
            <MediaFrame
              src={SITE_CONFIG.beforeAfter.afterImage}
              alt={SITE_CONFIG.beforeAfter.afterAlt}
              placeholderTitle="After Transformation"
              imgClassName="object-top pointer-events-none"
            />

            {/* Before image (clipped via clip-path) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <MediaFrame
                src={SITE_CONFIG.beforeAfter.beforeImage}
                alt={SITE_CONFIG.beforeAfter.beforeAlt}
                placeholderTitle="Before Transformation"
                imgClassName="object-top pointer-events-none"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#2A1A1F]/75 px-3 py-1 text-xs font-medium text-[#FBF7F2] backdrop-blur-xs">
              Before
            </span>
            <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#2A1A1F]/75 px-3 py-1 text-xs font-medium text-[#FBF7F2] backdrop-blur-xs">
              After
            </span>

            {/* Vertical Divider & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FBF7F2] shadow-md"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D5B7] bg-[#FBF7F2] text-[#2A1A1F] shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
