import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HomeScrollSnap } from "@/components/HomeScrollSnap";
import { HeroToGallery } from "@/components/sections/HeroToGallery";
import { PageSections } from "@/components/PageSections";
export default function Home() {
  return (
    <>
      <HomeScrollSnap />
      <Navbar />
      <main id="main">
        <Hero />
        <HeroToGallery />
        <PageSections />
      </main>
    </>
  );
}
