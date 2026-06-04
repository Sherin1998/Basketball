import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ManufacturingSection } from "@/components/sections/ManufacturingSection";
import { brand } from "@/lib/design-system";
import { manufacturingSectionCopy } from "@/lib/manufacturing-data";

export const metadata: Metadata = {
  title: `Manufacturing | ${brand.name}`,
  description: manufacturingSectionCopy.intro,
};

export default function ManufacturingPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-black">
        <ManufacturingSection />
      </main>
    </>
  );
}
