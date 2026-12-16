"use client";

import { useState } from "react";
import ContactSection from "@/components/ContactSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import FooterAndFloat from "@/components/FooterAndFloat";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ServicesSection from "@/components/ServicesSection";
import ShowcaseCarousel from "@/components/ShowcaseCarousel";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import TeamProcessSection from "@/components/TeamProcessSection";
import TechMarquee from "@/components/TechMarquee";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <Navbar />
      <HeroSection />
      <main>
        <TechMarquee />
        <ShowcaseCarousel />
        <ServicesSection />
        <ExpertiseSection />
        <PricingSection onSelectService={setSelectedService} />
        <TeamProcessSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
