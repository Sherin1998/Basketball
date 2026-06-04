export type PlayerTestimonial = {
  id: string;
  name: string;
  team: string;
  quote: string;
  imageSrc: string;
  imageFallbacks?: readonly string[];
  /** Where the hover detail box should appear */
  tooltipPlacement?: "above" | "below";
  /** Slightly larger tile for visual hierarchy */
  featured?: boolean;
};

export type TestimonialGridColumn = {
  id: string;
  offsetClass: string;
  floatDelay: string;
  playerIds: string[];
};

export const testimonialsSectionCopy = {
  badge: "Testimonials",
  title: "Trusted by players",
  subtitle: "from elite programs worldwide",
  description:
    "Learn why athletes and programs trust Apex Sphere basketballs to complete every possession with true bounce and grip.",
  ctaLabel: "Book a call",
} as const;

/** Portraits from `player-grid-source.png` (4×3 split) */
export const playerTestimonials: PlayerTestimonial[] = [
  {
    id: "p1",
    name: "James Harden",
    team: "Philadelphia 76ers",
    quote:
      "Grip and weight stay locked in through shootaround and late-game reps. This is our practice standard now.",
    imageSrc: "/images/testimonials/player-03.png",
    imageFallbacks: ["/images/testimonials/player-01.png"],
    tooltipPlacement: "below",
  },
  {
    id: "p2",
    name: "Zach LaVine",
    team: "Chicago Bulls",
    quote:
      "True bounce off the hardwood — handles like game night from the first dribble of the week.",
    imageSrc: "/images/testimonials/player-06.png",
    imageFallbacks: ["/images/testimonials/player-02.png"],
    tooltipPlacement: "below",
    featured: true,
  },
  {
    id: "p3",
    name: "Kevin Durant",
    team: "Brooklyn Nets",
    quote:
      "Consistent pebble and cover through heavy volume. Our staff stopped rotating brands mid-season.",
    imageSrc: "/images/testimonials/player-07.png",
    imageFallbacks: ["/images/testimonials/player-03.png"],
    tooltipPlacement: "below",
    featured: true,
  },
  {
    id: "p4",
    name: "Jayson Tatum",
    team: "Boston Celtics",
    quote:
      "Humidity used to change the feel by halftime. Apex Sphere holds the same touch all four quarters.",
    imageSrc: "/images/testimonials/player-08.png",
    tooltipPlacement: "below",
  },
  {
    id: "p5",
    name: "Chris Paul",
    team: "Phoenix Suns",
    quote:
      "From up-tempo sessions to playoff intensity, the ball responds the same — that's rare at our level.",
    imageSrc: "/images/testimonials/player-09.png",
    tooltipPlacement: "above",
  },
  {
    id: "p6",
    name: "Russell Westbrook",
    team: "Los Angeles Lakers",
    quote:
      "Our guards trust the touch on pull-ups. No dead spots after a month of high-mileage runs.",
    imageSrc: "/images/testimonials/player-04.png",
    imageFallbacks: ["/images/testimonials/player-05.png"],
    tooltipPlacement: "below",
  },
  {
    id: "p7",
    name: "Anthony Davis",
    team: "Los Angeles Lakers",
    quote:
      "Equipment managers love the batch consistency. Players notice the difference the first week.",
    imageSrc: "/images/testimonials/player-11.png",
    imageFallbacks: ["/images/testimonials/player-12.png"],
    tooltipPlacement: "above",
  },
  {
    id: "p8",
    name: "LeBron James",
    team: "Los Angeles Lakers",
    quote:
      "We rolled out Apex Sphere program-wide. Returns dropped and player ratings went up.",
    imageSrc: "/images/testimonials/player-12.png",
    imageFallbacks: ["/images/testimonials/player-10.png"],
    tooltipPlacement: "below",
    featured: true,
  },
];

const playerMap = Object.fromEntries(
  playerTestimonials.map((p) => [p.id, p])
) as Record<string, PlayerTestimonial>;

export function getPlayerTestimonial(id: string): PlayerTestimonial | undefined {
  return playerMap[id];
}

/** Six columns — players only, no empty placeholders */
export const testimonialGridColumns: TestimonialGridColumn[] = [
  {
    id: "c1",
    offsetClass: "mt-0",
    floatDelay: "0s",
    playerIds: ["p1", "p6"],
  },
  {
    id: "c2",
    offsetClass: "mt-14 md:mt-20",
    floatDelay: "0.45s",
    playerIds: ["p2"],
  },
  {
    id: "c3",
    offsetClass: "mt-6 md:mt-10",
    floatDelay: "0.9s",
    playerIds: ["p3"],
  },
  {
    id: "c4",
    offsetClass: "mt-12 md:mt-16",
    floatDelay: "1.15s",
    playerIds: ["p4", "p5"],
  },
  {
    id: "c5",
    offsetClass: "mt-2 md:mt-6",
    floatDelay: "0.55s",
    playerIds: ["p7"],
  },
  {
    id: "c6",
    offsetClass: "mt-10 md:mt-14",
    floatDelay: "1.35s",
    playerIds: ["p8"],
  },
];
