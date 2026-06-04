import type { Config } from "tailwindcss";
import { colors, fontFamily } from "./lib/design-system";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.text.primary,
        secondary: colors.text.body,
        accent: {
          DEFAULT: colors.accent.DEFAULT,
          deep: colors.accent.deep,
        },
        navy: {
          DEFAULT: colors.navy.DEFAULT,
          footer: colors.navy.footer,
        },
        surface: colors.surface,
        "off-white": colors.background.offWhite,
        about: colors.background.about,
        testimonials: colors.background.testimonials,
        charcoal: colors.text.body,
        silver: colors.silver,
        gold: colors.gold,
        border: colors.border,
        success: colors.success,
      },
      fontFamily: {
        display: [...fontFamily.display],
        body: [...fontFamily.body],
        label: [...fontFamily.label],
      },
      maxWidth: {
        container: "80rem",
      },
      spacing: {
        section: "5rem",
        "section-md": "7rem",
        "section-lg": "8rem",
      },
      backgroundImage: {
        "cta-gradient": "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
        "manufacturing-gradient":
          "linear-gradient(180deg, #FFFFFF 0%, #F8F8F6 100%)",
        "hero-ball-glow":
          "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
