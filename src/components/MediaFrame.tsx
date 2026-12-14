import { useState } from "react";
import { ImageIcon } from "lucide-react";

interface MediaFrameProps {
  src: string | null | undefined;
  alt: string;
  placeholderTitle: string;
  placeholderSub?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  placeholderTitle,
  placeholderSub = "Photo to be added",
  className = "",
  imgClassName = "",
  priority = false,
}: MediaFrameProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3E0DC]/75 via-[#FBF7F2] to-[#E8D5B7]/45 p-6 text-center ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-[#B76E79]/15"
        >
          <path
            d="M20 96C42 74 52 44 88 22C78 58 64 82 20 96Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="88" cy="22" r="4" fill="currentColor" />
        </svg>
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B7] bg-[#FBF7F2]/90 text-[#B76E79]">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-lg font-medium text-[#2A1A1F]">
          {placeholderTitle}
        </p>
        <p className="mt-1 text-xs tracking-wide text-[#7A6A6E]">
          {placeholderSub}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  );
}
