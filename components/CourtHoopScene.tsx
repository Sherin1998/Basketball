import Image from "next/image";

const COURT_SRC = "/images/hero-courts-reference.png";

/**
 * ASSET CHECK: Verify `public/images/hero-courts-reference.png` is at least 2K (2560px wide)
 * or 4K (3840px wide). The app cannot upscale beyond the source file — the current asset
 * is ~1024×563px. Replace with 2560px+ (2K) or 3840px+ (4K) wide artwork.
 */
const courtImageProps = {
  src: COURT_SRC,
  alt: "",
  fill: true as const,
  priority: true,
  quality: 100,
  /** Bypass optimizer compression while validating sharpness; remove if a 4K source + optimizer looks better. */
  unoptimized: true,
  sizes:
    "(min-width: 1920px) 960px, (min-width: 1280px) 50vw, (min-width: 768px) 48vw, 100vw",
};

/** Side panels — capped so they never overlap the center (mock nav lives there in the PNG). */
const sidePanelClass =
  "absolute bottom-0 top-20 overflow-hidden w-[min(40vw,calc(50vw-2rem))] max-w-[560px] md:top-24";

/**
 * Left/right courts only. Top band is solid white to hide the reference file’s baked-in
 * “Hoop Craft” nav (logo + HOME / ABOUT US / CONTACT, etc.).
 */
export function CourtHoopScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <div className="absolute inset-x-0 top-0 z-[2] h-20 bg-white md:h-24" />

      <div className={`left-0 ${sidePanelClass}`}>
        <div
          data-court-floor-ref
          className="relative h-full w-full min-h-[420px]"
          style={{ clipPath: "inset(12% 0 0 0)" }}
        >
          <Image
            {...courtImageProps}
            className="object-cover"
            style={{ objectPosition: "left 88%" }}
          />
        </div>
      </div>

      <div className={`right-0 ${sidePanelClass}`}>
        <div
          data-court-floor-ref
          className="relative h-full w-full min-h-[420px]"
          style={{ clipPath: "inset(12% 0 0 0)" }}
        >
          <Image
            {...courtImageProps}
            className="object-cover"
            style={{ objectPosition: "right 88%" }}
          />
        </div>
      </div>
    </div>
  );
}
