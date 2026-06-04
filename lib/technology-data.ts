export type TechnologyCard = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  /** Short label for icon badge */
  iconLabel: string;
};

export const technologySectionCopy = {
  title: "Technology",
  intro:
    "At Apex Sphere, innovation is integrated into every stage of production. From material selection and panel construction to air retention systems and quality assurance, our technology-driven approach ensures that each basketball meets the highest standards of durability, grip, balance, and playability.",
  cardsHeading: "Core technologies",
} as const;

export const technologyProductSpinCopy = {
  eyebrow: "Inside the ball",
  title: "360° Layer Reveal",
  subtitle:
    "Explore the multi-layer core construction — from microfiber cover through wound nylon and butyl bladder — in a continuous product rotation.",
  badge: "360° Product View",
} as const;

export const TECHNOLOGY_PRODUCT_SPIN_VIDEO =
  "/videos/technology/basketball-360-spin.mp4";

export const technologyCards: TechnologyCard[] = [
  {
    id: "precision-grip",
    name: "PrecisionGrip™ Surface Technology",
    tagline: "Enhanced Ball Control",
    iconLabel: "PG",
    description:
      "Our proprietary surface texture is engineered to provide superior grip and handling in both training and competitive environments. The deep-channel design improves finger placement, dribbling control, and shooting accuracy.",
    benefits: [
      "Improved grip consistency",
      "Better ball control",
      "Enhanced player confidence",
      "Competition-ready performance",
    ],
  },
  {
    id: "aircore",
    name: "AirCore™ Retention System",
    tagline: "Long-Lasting Air Pressure",
    iconLabel: "AC",
    description:
      "Designed with advanced butyl bladder technology, AirCore™ helps maintain optimal air pressure over extended periods, reducing the need for frequent inflation while ensuring consistent bounce characteristics.",
    benefits: [
      "Extended air retention",
      "Consistent bounce",
      "Reduced maintenance",
      "Improved durability",
    ],
  },
  {
    id: "duraflex",
    name: "Duraflex™ Composite Materials",
    tagline: "Built for Every Court",
    iconLabel: "DF",
    description:
      "Our premium composite materials are developed to withstand intensive gameplay while maintaining their shape, texture, and performance characteristics throughout the product lifecycle.",
    benefits: [
      "High abrasion resistance",
      "Superior durability",
      "Indoor & outdoor compatibility",
      "Long service life",
    ],
  },
  {
    id: "multi-layer-core",
    name: "Multi-Layer Core Construction",
    tagline: "Engineered for Balance",
    iconLabel: "ML",
    description:
      "Each basketball features a carefully engineered multi-layer internal structure that ensures balanced weight distribution, optimal rebound response, and exceptional roundness.",
    benefits: [
      "Consistent flight path",
      "Reliable rebound performance",
      "Enhanced stability",
      "Professional feel",
    ],
  },
];
