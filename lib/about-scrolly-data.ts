import { colors } from "@/lib/design-system";

/** Gallery exit (point C) — keep in sync with `hero-gallery` right-rim metrics */
export const galleryHandoff = {
  xRatio: 0.86,
  yRatio: 0.36,
} as const;

/**
 * Zig-zag path in the About scrolly stage (matches net → down-right → down-left …).
 * `netDrop` is directly under the hoop at the top of the white area.
 */
export const aboutBallPath = {
  netDropXRatio: 0.5,
  netDropYRatio: 0.1,
  /** Match beat `max-w-[34vw]` — ball stays outside this column + gutter */
  textColumnMaxVw: 0.34,
  ballGutterPx: 48,
  /** One Y ratio per scrolly beat bounce (6 beats) */
  zigYRatios: [0.28, 0.4, 0.52, 0.64, 0.76, 0.88] as const,
} as const;

/** ScrollTrigger / timeline tuning for About scrolly ball */
export const aboutScrollMotion = {
  scrub: 2.5,
  spacerHeightVh: { base: 720, md: 840 },
  /** Linear motion along each zig leg (straight diagonal, not curved) */
  pathEase: "none" as const,
  /** Bounce squash at each corner */
  bounceEase: "sine.inOut" as const,
  /** Per-beat timeline: travel vs hold vs gap before next leg */
  moveShare: 0.54,
  holdShare: 0.4,
  gapShare: 0.06,
} as const;

export type ScrollyBeat = {
  id: string;
  title: string;
  body: string;
  /** Text block sits opposite the ball */
  textSide: "left" | "right";
  /** Pinned stage background — brand palette only */
  stageBackground: string;
};

export const scrollyBeats: ScrollyBeat[] = [
  {
    id: "legacy",
    title: "The Legacy",
    textSide: "left",
    stageBackground: colors.background.about,
    body: "Founded in 2018 with one goal: engineer basketballs that unite craftsmanship, innovation, and uncompromising performance.",
  },
  {
    id: "court",
    title: "The Court",
    textSide: "right",
    stageBackground: colors.background.offWhite,
    body: "From academies to professional organizations, every ball is built for grip, durability, and game-ready consistency.",
  },
  {
    id: "culture",
    title: "The Culture",
    textSide: "left",
    stageBackground: colors.background.primary,
    body: "A basketball is the link between preparation and performance—the moment practice becomes instinct.",
  },
  {
    id: "standard",
    title: "The Standard",
    textSide: "right",
    stageBackground: colors.background.testimonials,
    body: "Material selection, advanced manufacturing, and quality testing—controlled end to end to meet international standards.",
  },
  {
    id: "craft",
    title: "The Craft",
    textSide: "left",
    stageBackground: colors.surface,
    body: "Hand-checked panels, balanced weight, and pebble geometry tuned in our lab—every detail is refined before a ball leaves the floor.",
  },
  {
    id: "partnership",
    title: "The Partnership",
    textSide: "right",
    stageBackground: colors.background.offWhite,
    body: "We work with brands, leagues, and institutions worldwide—custom builds, reliable supply, and support from first sample to final delivery.",
  },
];
