import { customerSupport } from "@/lib/contact-data";

export const footerCopy = {
  communityTitle: "Join our Community",
  communityBody:
    "Get product launches, manufacturing insights, and partnership opportunities in your inbox.",
  communityPlaceholder: "Your work email",
  communitySubmit: "Join",
  communitySuccess: "Thanks — check your email app to complete signup.",
  rights: `© ${new Date().getFullYear()} Apex Sphere. All rights reserved.`,
} as const;

export const footerExploreLinks = [
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerCompanyLinks = [
  { label: "About us", href: "/about" },
  { label: "Book a demo call", href: "#demo" },
  { label: "Get in touch", href: "#contact" },
] as const;

export const footerLegalLinks = [
  { label: "Privacy policy", href: "mailto:legal@apexsphere.com?subject=Privacy%20policy%20request" },
  { label: "Terms of use", href: "mailto:legal@apexsphere.com?subject=Terms%20of%20use" },
] as const;

export const footerContact = {
  email: customerSupport.email,
  phone: customerSupport.phoneDisplay,
  phoneTel: customerSupport.phoneTel,
} as const;

export type SocialLink = {
  id: string;
  label: string;
  href: string;
};

export const footerSocialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/apex-sphere",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/apexsphere",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "https://x.com/apexsphere",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@apexsphere",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/apexsphere",
  },
];
