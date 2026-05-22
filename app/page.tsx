"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import LoreSection from "@/components/LoreSection";
import FactionsSection from "@/components/FactionsSection";
import GameplaySection from "@/components/GameplaySection";
import CharactersSection from "@/components/CharactersSection";
import TrailerSection from "@/components/TrailerSection";
import WorldMapSection from "@/components/WorldMapSection";
import CommunitySection from "@/components/CommunitySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <LoreSection />
      <FactionsSection />
      <GameplaySection />
      <CharactersSection />
      <TrailerSection />
      <WorldMapSection />
      <CommunitySection />
      <Footer />
    </main>
  );
}
