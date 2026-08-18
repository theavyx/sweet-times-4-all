// Sweet Times 4 All — Home Page
// Section Order (per final brief):
// 1. Hero (One Stop Party Shop)
// 2. Mission & Vision (Randy & Selene)
// 3. Why We Are Different
// 4. "I Don't Need to Look Anywhere Else" CTA (inside WhyUsSection)
// 5. Services
// 6. Build Your Perfect Party
// 7. Packages
// 8. Party Characters
// 9. Catering & More
// 10. Gallery
// 11. Customer Reviews + Let's Plan Your Party CTA
// 12. Footer + Cancellation Policy

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import WhyUsSection from "@/components/WhyUsSection";
import ServicesSection from "@/components/ServicesSection";
import PartyBuilderSection from "@/components/PartyBuilderSection";
import PackagesSection from "@/components/PackagesSection";
import CharactersSection from "@/components/CharactersSection";
import FoodSection from "@/components/FoodSection";
import GallerySection from "@/components/GallerySection";
import FooterSection from "@/components/FooterSection";
import StickyBookNow from "@/components/StickyBookNow";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <WhyUsSection />
      <ServicesSection />
      <PartyBuilderSection />
      <PackagesSection />
      <CharactersSection />
      <FoodSection />
      <GallerySection />
      <FooterSection />
      <StickyBookNow />
    </div>
  );
}
