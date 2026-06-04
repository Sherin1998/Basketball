/**
 * About page (`/about`) — copy & assets.
 * Layout: hero video, scrolly stage, then prose.
 */

export const aboutBanner = {
  src: "/images/about-hero-banner.png",
  alt: "Professional basketball player on an indoor court under arena lights",
} as const;

/** Full-bleed strip between scrolly stage and About prose */
export const aboutCourtImage = {
  src: "/images/about-court-action.png",
  alt: "Basketball player dribbling on a professional indoor court",
  /** Matches cropped asset (~68% of source height, cut at mid-torso) */
  aspectRatio: 1024 / 380,
  objectPosition: "center top",
} as const;

export const aboutHeroVideo = {
  src: "/videos/about-hero.mp4",
  poster: aboutBanner.src,
  description: "Apex Sphere manufacturing and basketball craftsmanship",
  /** Top-left overlay on the hero video */
  legacyHeading: "Our Legacy",
} as const;

/** Rephrased, shorter than source draft — ready for About section */

/** Right-side marquee on About prose — 10 portraits, drift right → left */
export const aboutPlayerMarquee = [
  {
    id: "marquee-1",
    src: "/images/about/marquee/player-01.png",
    laneTop: "0%",
    width: "clamp(8.5rem, 38%, 10.5rem)",
    depth: 1,
  },
  {
    id: "marquee-2",
    src: "/images/about/marquee/player-02.png",
    laneTop: "10%",
    width: "clamp(9rem, 40%, 11rem)",
    depth: 3,
  },
  {
    id: "marquee-3",
    src: "/images/about/marquee/player-03.png",
    laneTop: "20%",
    width: "clamp(9.5rem, 42%, 11.5rem)",
    depth: 2,
  },
  {
    id: "marquee-4",
    src: "/images/about/marquee/player-04.png",
    laneTop: "30%",
    width: "clamp(8.25rem, 36%, 10rem)",
    depth: 4,
  },
  {
    id: "marquee-5",
    src: "/images/about/marquee/player-05.png",
    laneTop: "40%",
    width: "clamp(9rem, 41%, 11.25rem)",
    depth: 2,
  },
  {
    id: "marquee-6",
    src: "/images/about/marquee/player-06.png",
    laneTop: "48%",
    width: "clamp(8.5rem, 38%, 10.5rem)",
    depth: 5,
  },
  {
    id: "marquee-7",
    src: "/images/about/marquee/player-07.png",
    laneTop: "56%",
    width: "clamp(9.25rem, 43%, 12rem)",
    depth: 3,
  },
  {
    id: "marquee-8",
    src: "/images/about/marquee/player-08.png",
    laneTop: "64%",
    width: "clamp(8.75rem, 39%, 10.75rem)",
    depth: 4,
  },
  {
    id: "marquee-9",
    src: "/images/about/marquee/player-09.png",
    laneTop: "72%",
    width: "clamp(9rem, 40%, 11rem)",
    depth: 2,
  },
  {
    id: "marquee-10",
    src: "/images/about/marquee/player-10.png",
    laneTop: "80%",
    width: "clamp(9.5rem, 44%, 12rem)",
    depth: 5,
  },
] as const;

export const aboutCopy = {
  eyebrow: "Apex Sphere",
  title: "About",
  paragraphs: [
    "Founded in 2018, Apex Sphere set out to build basketballs that unite superior craftsmanship, innovative materials, and uncompromising on-court performance.",
    "What began as a focused manufacturing initiative is now a trusted production partner for sports brands, academies, institutions, retailers, and professional organizations across multiple markets. Every ball we ship is engineered for exceptional grip, durability, consistency, and game-ready feel.",
    "We see a basketball as more than equipment—it is the link between preparation and performance. From material selection through advanced manufacturing and quality testing, each stage is controlled to meet international standards.",
  ],
} as const;

/**
 * Tailwind intent when implementing:
 * - Banner: `relative w-full h-[clamp(11rem,28vh,18rem)] overflow-hidden`
 * - Image: `absolute inset-0 h-full w-full object-cover object-[center_35%]`
 * - Section bg: `#FAFAF8` (brand about surface)
 * - Banner spans edge-to-edge (break out of container or use full-width wrapper)
 */
