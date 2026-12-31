"use client";

import { AndroidShowcase } from "@/components/AndroidShowcase";
import { FeaturesBento } from "@/components/FeaturesBento";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InstallSection } from "@/components/InstallSection";
import { LyricsSpotlight } from "@/components/LyricsSpotlight";
import { MarketplaceSection } from "@/components/MarketplaceSection";
import { Navbar } from "@/components/Navbar";
import { ThemeMatrix } from "@/components/ThemeMatrix";
import { AuroraBackdrop } from "@/components/ui/AuroraBackdrop";

export function HomePage() {
  return (
    <>
      <AuroraBackdrop />
      <div id="top">
        <Navbar />
        <div className="relative z-10">
          <main>
            <Hero />
            <ThemeMatrix />
            <LyricsSpotlight />
            <AndroidShowcase />
            <FeaturesBento />
            <MarketplaceSection />
            <InstallSection />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
