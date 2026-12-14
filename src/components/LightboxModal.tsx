import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioItem } from "../data/site";
import { MediaFrame } from "./MediaFrame";

interface LightboxModalProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !currentItem || activeIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
    >
      <div
        className="fixed inset-0 bg-[#2A1A1F]/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-[#E8D5B7]/40 bg-[#FBF7F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8D5B7] px-5 py-4">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#7A6A6E] uppercase">
              {currentItem.category} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-serif text-xl font-medium text-[#2A1A1F]">
              {currentItem.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] text-[#2A1A1F] hover:bg-[#F3E0DC]/60"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] w-full bg-[#F3E0DC]/40 sm:aspect-[16/11]">
          <MediaFrame
            src={currentItem.image}
            alt={currentItem.title}
            placeholderTitle={currentItem.title}
            placeholderSub={currentItem.placeholderLabel}
            className="h-full w-full"
          />

          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous look"
                className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FBF7F2]/90 text-[#2A1A1F] shadow-md transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next look"
                className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FBF7F2]/90 text-[#2A1A1F] shadow-md transition-colors hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        <div className="px-5 py-4">
          <p className="text-sm text-[#7A6A6E]">{currentItem.caption}</p>
        </div>
      </div>
    </div>
  );
}
