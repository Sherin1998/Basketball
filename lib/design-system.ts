/**
 * Central design tokens for Apex Sphere.
 * Aligned with .cursor/rules/brand-palette.mdc — avoid scattered hex in components.
 */

export const colors = {
  background: {
    primary: "#FFFFFF",
    offWhite: "#F8F8F6",
    about: "#FAFAF8",
    testimonials: "#FFF7ED",
  },
  text: {
    primary: "#0F172A",
    body: "#374151",
    secondary: "#374151",
    inverse: "#FFFFFF",
  },
  accent: {
    DEFAULT: "#F97316",
    deep: "#EA580C",
    glow: "rgba(249, 115, 22, 0.12)",
  },
  navy: {
    DEFAULT: "#0F172A",
    footer: "#0B1220",
  },
  surface: "#F8F8F6",
  border: "#E2E8F0",
  silver: "#C7CDD4",
  gold: "#D4A574",
  success: "#22C55E",
} as const;

export const gradients = {
  cta: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
  manufacturing: "linear-gradient(180deg, #FFFFFF 0%, #F8F8F6 100%)",
  heroBallGlow:
    "radial-gradient(circle, rgba(249, 115, 22, 0.12) 0%, transparent 70%)",
} as const;

export const sectionThemes = {
  hero: {
    background: colors.background.primary,
    text: colors.text.primary,
    cta: colors.accent.DEFAULT,
  },
  about: { background: colors.background.about },
  products: {
    background: colors.background.primary,
    card: colors.surface,
    hoverBorder: colors.accent.DEFAULT,
  },
  technology: {
    background: colors.background.primary,
    card: colors.surface,
    text: colors.text.primary,
    body: colors.text.body,
    hoverBorder: colors.accent.DEFAULT,
  },
  manufacturing: { background: gradients.manufacturing },
  testimonials: {
    background: colors.background.testimonials,
    card: colors.background.primary,
  },
  footer: {
    background: colors.navy.footer,
    text: colors.text.inverse,
    accent: colors.accent.DEFAULT,
  },
} as const;

export const fontFamily = {
  display: ["var(--font-bebas)", "system-ui", "sans-serif"],
  body: ["var(--font-inter)", "system-ui", "sans-serif"],
  label: ["var(--font-inter-tight)", "var(--font-inter)", "system-ui", "sans-serif"],
} as const;

export const typography = {
  heroLine: "clamp(2.75rem, 11vw, 9rem)",
  heroBgTypeOpacity: 0.04,
  courtLinesOpacity: 0.08,
  sectionTitle: "clamp(2rem, 5vw, 4.5rem)",
  subtitle: "clamp(1.125rem, 2vw, 1.5rem)",
  body: "1rem",
  bodyLg: "1.125rem",
  eyebrow: "0.75rem",
  lineHeight: {
    display: "0.92",
    body: "1.65",
  },
  letterSpacing: {
    eyebrow: "0.2em",
  },
} as const;

export const layout = {
  containerMax: "80rem",
  containerPadding: {
    base: "1rem",
    md: "2rem",
    lg: "3rem",
  },
  sectionPaddingY: {
    base: "5rem",
    md: "7rem",
    lg: "8rem",
  },
} as const;

export const motion = {
  ease: {
    out: "power2.out",
    inOut: "power3.inOut",
  },
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.2,
  },
  heroLoopDuration: 4.2,
} as const;

export const zIndex = {
  courts: 0,
  typography: 10,
  ball: 20,
  header: 50,
} as const;

export const brand = {
  name: "Apex Sphere",
  logo: "/images/apex-sphere-logo.png",
  tagline: "Premium basketballs. Precision crafted.",
  taglineShort: "Built to perform",
  heroBgWords: ["MADE TO", "PERFORM"],
} as const;

export type ColorToken = keyof typeof colors;
