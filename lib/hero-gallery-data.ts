export type GalleryItem = {
  id: string;
  src: string;
  /** Ordered fallbacks if primary fails to load */
  fallbacks: readonly string[];
  alt: string;
  letter: string;
  headline: string;
};

/** Local assets — letters spell H O O P */
export const galleryItems: GalleryItem[] = [
  {
    id: "hero",
    src: "/images/gallery/hoop-action.png",
    fallbacks: ["/images/about-court-action.png"],
    alt: "Basketball player scoring at the hoop",
    letter: "H",
    headline: "Unstoppable.",
  },
  {
    id: "court",
    src: "/images/testimonials/player-06.png",
    fallbacks: [
      "/images/gallery/hoop-action.png",
      "/images/testimonials/player-02.png",
    ],
    alt: "Zach LaVine in game action",
    letter: "O",
    headline: "Precision.",
  },
  {
    id: "texture",
    src: "/images/testimonials/player-09.png",
    fallbacks: [
      "/images/testimonials/player-07.png",
      "/images/gallery/hoop-action.png",
    ],
    alt: "Chris Paul controlling the ball",
    letter: "O",
    headline: "Relentless.",
  },
  {
    id: "arena",
    src: "/images/testimonials/player-08.png",
    fallbacks: [
      "/images/gallery/player-arena.png",
      "/images/testimonials/player-12.png",
    ],
    alt: "Jayson Tatum on court",
    letter: "P",
    headline: "Breathtaking.",
  },
];

export const gallerySectionCopy = {
  eyebrow: "Our craft",
  heading: "Built for the hoop",
  subheading:
    "Four moments of the game — engineered into every ball we make. Scroll to watch the story unfold.",
  description:
    "Apex Sphere engineers competition-grade basketballs with obsessive material science, true bounce, and batch-to-batch consistency trusted by programs worldwide.",
} as const;

/** @deprecated Use gallerySectionCopy.description */
export const galleryDescription = gallerySectionCopy.description;
