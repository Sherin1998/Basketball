export type ManufacturingStep = {
  id: string;
  number: number;
  title: string;
  description: string;
  detail: string;
};

export const MANUFACTURING_FEATURE_VIDEO =
  "/videos/manufacturing/manufacturing-feature.mp4";

export const manufacturingVideoCopy = {
  knowMoreLabel: "Know more",
  knowMoreHref: "/#contact",
  closeLabel: "Close video",
} as const;

export const manufacturingSectionCopy = {
  title: "Manufacturing",
  intro:
    "Vertically integrated production with ISO-aligned quality control — from compound mixing through final inspection and packaging.",
  processHeading: "Production pipeline",
  processHint:
    "Five connected stages from raw compound through global delivery.",
  readMoreLabel: "Read more",
  readLessLabel: "Show less",
  watchVideoLabel: "Watch manufacturing video",
  snapScrollHint: "Scroll to explore each stage",
  snapPanels: {
    intro: "Overview",
    cards: "Core pillars",
    pipeline: "Pipeline",
    stats: "Quality",
  },
  bentoLabel: "Manufacturing",
  bentoTitle: "What we build",
  statsHeading: "Quality at scale",
} as const;

/** Shown when opening video from the Manufacturing nav link */
export const manufacturingIntroStep: ManufacturingStep = {
  id: "manufacturing-overview",
  number: 0,
  title: "Manufacturing excellence",
  description:
    "See how Apex Sphere engineers every basketball — from compound mixing through precision assembly, inspection, and global distribution.",
  detail:
    "See how Apex Sphere engineers every basketball — from compound mixing through precision assembly, inspection, and global distribution.",
};

export type ManufacturingBentoCard = {
  id: string;
  index: number;
  title: string;
  description: string;
  image: string;
  /** Resting appearance before hover (reference-style light / dark cards) */
  variant: "light" | "dark";
};

export const manufacturingBentoCards: ManufacturingBentoCard[] = [
  {
    id: "materials",
    index: 1,
    title: "Compound & Materials",
    description:
      "Precision rubber and composite blends calibrated for grip, bounce, and durability across every production run.",
    image: "/images/about-court-action.png",
    variant: "dark",
  },
  {
    id: "engineering",
    index: 2,
    title: "Precision Engineering",
    description:
      "Multi-layer winding and laser-guided geometry deliver balanced weight and true roundness on every ball.",
    image: "/images/about-hero-banner.png",
    variant: "dark",
  },
  {
    id: "quality",
    index: 3,
    title: "Quality Control",
    description:
      "Automated and manual inspection with 48 checkpoints per unit — circumference, rebound, and surface integrity.",
    image: "/images/hero-courts-reference.png",
    variant: "dark",
  },
  {
    id: "distribution",
    index: 4,
    title: "Global Distribution",
    description:
      "Climate-controlled storage and logistics to leagues, retailers, and academy programs worldwide.",
    image: "/images/basketball.png",
    variant: "dark",
  },
];

export const manufacturingSteps: ManufacturingStep[] = [
  {
    id: "mixing",
    number: 1,
    title: "Compound Mixing",
    description:
      "Precision-blended rubber and composite compounds calibrated for grip, bounce, and durability.",
    detail:
      "Compounds are mixed in climate-controlled batches, tested for density and elasticity, and logged against ISO material standards before any panels are cut.",
  },
  {
    id: "cutting",
    number: 2,
    title: "Panel Cutting",
    description:
      "Laser-guided panel cutting ensures consistent geometry across every ball in the run.",
    detail:
      "Computer-guided cutters shape each panel to exact tolerances so panels align uniformly during assembly — critical for true roundness and consistent bounce.",
  },
  {
    id: "assembly",
    number: 3,
    title: "Assembly & Winding",
    description:
      "Multi-layer winding and bladder integration for balanced weight and true roundness.",
    detail:
      "Layers are wound under controlled tension, the bladder is seated and bonded, and each unit is weighed to verify balance before moving to inspection.",
  },
  {
    id: "inspection",
    number: 4,
    title: "Quality Inspection",
    description:
      "Automated and manual checks for circumference, rebound, and surface integrity.",
    detail:
      "Every ball passes automated circumference and rebound tests plus manual surface review. Units that fail any checkpoint are rejected and traced to batch.",
  },
  {
    id: "packaging",
    number: 5,
    title: "Packaging & Distribution",
    description:
      "Climate-controlled storage and global logistics to leagues, retailers, and programs.",
    detail:
      "Finished units are stored in humidity-controlled facilities, packed to league specifications, and shipped through our global partner network.",
  },
];

export const manufacturingStats = [
  { id: "lines", value: 12, suffix: "+", label: "Production lines" },
  { id: "checks", value: 48, suffix: "", label: "QC checkpoints per unit" },
  { id: "markets", value: 35, suffix: "+", label: "Markets served" },
] as const;
