"use client";

type GalleryDescriptionRevealProps = {
  text: string;
  className?: string;
};

const ACCENT_PATTERN =
  /(competition-grade|true bounce|batch-to-batch consistency)/gi;

export function GalleryDescriptionReveal({
  text,
  className = "",
}: GalleryDescriptionRevealProps) {
  const parts = text.split(ACCENT_PATTERN).filter((part) => part.length > 0);

  return (
    <p
      data-gallery-desc
      className={`mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-charcoal md:mt-6 md:text-base ${className}`}
    >
      {parts.map((part, index) => {
        if (/^\s+$/.test(part)) {
          return part;
        }

        const isAccent =
          /^(competition-grade|true bounce|batch-to-batch consistency)$/i.test(
            part.trim()
          );

        if (isAccent) {
          return (
            <span
              key={`${index}-${part}`}
              data-gallery-desc-word
              data-gallery-desc-accent="true"
              className="inline-block font-semibold text-primary will-change-[transform,opacity]"
              style={{
                opacity: 0,
                transform: "translateY(0.85rem) rotateX(12deg)",
                transformOrigin: "50% 100%",
              }}
            >
              {part}
            </span>
          );
        }

        return part.split(/(\s+)/).map((token, tokenIndex) => {
          if (token.length === 0) return null;
          if (/^\s+$/.test(token)) {
            return <span key={`${index}-sp-${tokenIndex}`}>{token}</span>;
          }

          return (
            <span
              key={`${index}-w-${tokenIndex}`}
              data-gallery-desc-word
              className="inline-block will-change-[transform,opacity]"
              style={{
                opacity: 0,
                transform: "translateY(0.85rem) rotateX(12deg)",
                transformOrigin: "50% 100%",
              }}
            >
              {token}
            </span>
          );
        });
      })}
    </p>
  );
}
