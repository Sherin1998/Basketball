import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { aboutCopy } from "@/lib/about-content";
import { brand } from "@/lib/design-system";

export const metadata: Metadata = {
  title: `About | ${brand.name}`,
  description: aboutCopy.paragraphs[0],
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pt-16 md:pt-20">
        <AboutSection />
      </main>
    </>
  );
}
