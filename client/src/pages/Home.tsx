// Sweet Times 4 All — Home Page
// Customer journey (2026 IA):
//  1. Hero                     — One Stop Party Shop
//  2. About Sweet Times        — Selene & Randy, founder story
//  3. Why Sweet Times          — trust
//  4. Real Events               — community experience proof band
//  3. Featured Packages        — highest-intent offers first
//  4. Live Entertainment       — DJ, karaoke, shows, photo booths
//  5. Party Art & Activities   — face painting, balloons, glitter, caricatures
//  6. Party Characters         — character visits
//  7. Food & Treats            — food, concessions, sweet treats, rentals
//  8. Build Your Perfect Party — configurator
//  9. Our Work                 — filtered galleries
// 11. Footer + booking CTA

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import WhyUsSection from "@/components/WhyUsSection";
import ServicesSection from "@/components/ServicesSection";
import EntertainmentSection from "@/components/EntertainmentSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import PartyBuilderSection from "@/components/PartyBuilderSection";
import PackagesSection from "@/components/PackagesSection";
import CharactersSection from "@/components/CharactersSection";
import FoodSection from "@/components/FoodSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import FooterSection from "@/components/FooterSection";
import StickyBookNow from "@/components/StickyBookNow";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <WhyUsSection />
      <ExperiencesSection />
      <PackagesSection />
      <EntertainmentSection />
      <ServicesSection />
      <CharactersSection />
      <FoodSection />
      <PartyBuilderSection />
      <ReviewsSection />
      <GallerySection />
      <FooterSection />
      <StickyBookNow />
    </div>
  );
}
