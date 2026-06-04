/**
 * Apex Sphere product catalog — distinct product lines (not color variants).
 */

export type StarRating = 1 | 2 | 3 | 4 | 5;

export type ProductTechnology = {
  name: string;
  description: string;
};

export type ApexProduct = {
  id: string;
  name: string;
  /** Short line positioning — unique per product */
  line: string;
  color: {
    label: string;
    primary: string;
    secondary: string;
  };
  bestFor: string;
  material: string;
  construction: string;
  grip: StarRating;
  durability: StarRating;
  size?: string;
  specifications: string[];
  features: string[];
  technology?: ProductTechnology;
  /** Carousel / showcase display */
  priceFrom: string;
  showcaseDescription: string;
};

export const productsSectionCopy = {
  eyebrow: "Our Product Range",
  title: "Engineered for Every Game",
  intro:
    "From elite competition basketballs to custom-manufactured solutions, every Apex Sphere product is designed with precision engineering, advanced materials, and rigorous quality standards to deliver exceptional performance on every court.",
  comparisonTitle: "Product Comparison",
} as const;

export const apexProducts: ApexProduct[] = [
  {
    id: "elite-pro",
    name: "Apex Elite Pro",
    line: "Competition Series",
    color: {
      label: "Classic Orange",
      primary: "#E85D04",
      secondary: "#FF9A3C",
    },
    bestFor: "Professional Matches & Competitive Play",
    material: "Premium Microfiber Composite Leather",
    construction: "12-Panel Precision Design",
    grip: 5,
    durability: 5,
    size: "Official Size 7",
    specifications: [
      "Deep channel technology",
      "Superior moisture control",
      "Consistent bounce performance",
      "Indoor competition grade",
      "Professional grip texture",
    ],
    features: [
      "Championship-grade performance",
      "Enhanced ball control",
      "High rebound consistency",
      "FIBA-inspired construction",
    ],
    priceFrom: "$129",
    showcaseDescription:
      "Championship-grade indoor composite built for elite match play.",
  },
  {
    id: "phantom-x",
    name: "Apex Phantom X",
    line: "Stealth Training Line",
    color: {
      label: "Matte Black",
      primary: "#1C1917",
      secondary: "#44403C",
    },
    bestFor: "Premium Training Sessions",
    material: "Composite Rubber-Leather Hybrid",
    construction: "Reinforced Multi-Layer Core",
    grip: 4,
    durability: 5,
    specifications: [
      "All-weather construction",
      "Scratch-resistant finish",
      "Long-lasting air retention",
      "Indoor & outdoor compatibility",
    ],
    features: [
      "Modern stealth design",
      "Extended lifespan",
      "High wear resistance",
      "Academy favorite",
    ],
    priceFrom: "$99",
    showcaseDescription:
      "Stealth-finish hybrid engineered for high-volume training.",
  },
  {
    id: "velocity",
    name: "Apex Velocity",
    line: "Youth Development Line",
    color: {
      label: "Electric Blue",
      primary: "#2563EB",
      secondary: "#60A5FA",
    },
    bestFor: "Youth Development Programs",
    material: "Soft Composite Leather",
    construction: "Lightweight Core Technology",
    grip: 4,
    durability: 4,
    specifications: [
      "Reduced weight design",
      "Enhanced control for beginners",
      "Improved handling",
      "Soft-touch surface",
    ],
    features: [
      "Perfect for young athletes",
      "Easy ball handling",
      "Confidence-building control",
      "Training focused",
    ],
    priceFrom: "$69",
    showcaseDescription:
      "Lightweight soft composite designed for youth development.",
  },
  {
    id: "fusion",
    name: "Apex Fusion",
    line: "Street Outdoor Line",
    color: {
      label: "Crimson Red",
      primary: "#DC2626",
      secondary: "#991B1B",
    },
    bestFor: "Outdoor Courts",
    material: "High-Density Rubber Composite",
    construction: "Heavy-Duty Exterior Shell",
    grip: 4,
    durability: 5,
    specifications: [
      "UV-resistant coating",
      "Concrete court optimized",
      "Abrasion-resistant surface",
      "Weather-resistant design",
    ],
    features: [
      "Street-ready performance",
      "Maximum durability",
      "Consistent grip outdoors",
      "Long-term reliability",
    ],
    priceFrom: "$79",
    showcaseDescription:
      "Heavy-duty rubber composite tuned for outdoor courts.",
  },
  {
    id: "titanium",
    name: "Apex Titanium",
    line: "Executive Collection",
    color: {
      label: "White & Silver",
      primary: "#F8FAFC",
      secondary: "#94A3B8",
    },
    bestFor: "Premium Collections & Corporate Gifting",
    material: "Premium Synthetic Leather",
    construction: "Luxury Finish Technology",
    grip: 4,
    durability: 4,
    specifications: [
      "Metallic detailing",
      "Premium branding options",
      "Executive collection",
      "Display-grade aesthetics",
    ],
    features: [
      "Luxury appearance",
      "Custom branding available",
      "Corporate gifting solution",
      "Premium finish",
    ],
    priceFrom: "$149",
    showcaseDescription:
      "Display-grade luxury finish for corporate and collector editions.",
  },
  {
    id: "ecosphere",
    name: "Apex EcoSphere",
    line: "Sustainable Performance",
    color: {
      label: "Forest Green",
      primary: "#166534",
      secondary: "#22C55E",
    },
    bestFor: "Sustainable Sports Programs",
    material: "Recycled Composite Materials",
    construction: "Eco-Core Technology",
    grip: 4,
    durability: 4,
    specifications: [
      "Environmentally conscious materials",
      "Reduced manufacturing footprint",
      "Long-lasting construction",
      "Sustainable packaging",
    ],
    features: [
      "Eco-friendly production",
      "Durable performance",
      "Sustainable innovation",
      "Future-focused design",
    ],
    priceFrom: "$89",
    showcaseDescription:
      "Recycled composite line for sustainable sports programs.",
  },
  {
    id: "airflow-360",
    name: "Apex AirFlow 360",
    line: "Indoor Pro Training",
    color: {
      label: "Gold & Black",
      primary: "#D4A574",
      secondary: "#0F172A",
    },
    bestFor: "Indoor Professional Training",
    material: "Premium Cushion Composite Leather",
    construction: "Advanced AirCore Technology",
    grip: 5,
    durability: 4,
    specifications: [
      "Moisture-wicking surface",
      "Precision-balanced weight distribution",
      "Enhanced grip channels",
      "Soft-touch premium finish",
      "Competition-ready performance",
    ],
    features: [
      "Superior ball control",
      "Lightweight handling",
      "Enhanced shooting accuracy",
      "Premium indoor performance",
    ],
    technology: {
      name: "AirCore Technology™",
      description:
        "A specially engineered internal bladder system designed to maintain optimal air pressure and consistent bounce throughout extended gameplay.",
    },
    priceFrom: "$119",
    showcaseDescription:
      "AirCore™ cushion composite for pro indoor training sessions.",
  },
  {
    id: "signature-series",
    name: "Apex Signature Series",
    line: "Custom & Limited Editions",
    color: {
      label: "Purple & Silver",
      primary: "#7C3AED",
      secondary: "#C0C0C0",
    },
    bestFor: "Custom Branding & Limited Editions",
    material: "Elite Synthetic Composite Leather",
    construction: "Multi-Layer Reinforced Core",
    grip: 5,
    durability: 4,
    specifications: [
      "Full customization capability",
      "Premium print technology",
      "High-definition logo application",
      "Event and tournament ready",
      "Luxury-grade finish",
    ],
    features: [
      "Personalized branding",
      "Team & academy customization",
      "Tournament commemorative editions",
      "Premium collector-grade quality",
    ],
    technology: {
      name: "CustomPrint HD™",
      description:
        "Advanced branding technology enabling sharp logos, vibrant colors, and long-lasting print durability without compromising grip or performance.",
    },
    priceFrom: "$159",
    showcaseDescription:
      "CustomPrint HD™ builds for teams, events, and limited runs.",
  },
];

export function getProductById(id: string): ApexProduct | undefined {
  return apexProducts.find((p) => p.id === id);
}

/** High-res cutouts from `public/images/products/product-grid-source.png` */
export function productImageSrc(productId: string): string {
  return `/images/products/${productId}.png`;
}
