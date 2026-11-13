import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductCatalog } from "@/components/ProductCatalog";
import { PriceCalculator } from "@/components/PriceCalculator";
import { BrandingSection } from "@/components/BrandingSection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactsSection } from "@/components/ContactsSection";
import { MapSection } from "@/components/MapSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProductCatalog />
        <PriceCalculator />
        <BrandingSection />
        <AboutSection />
        <FaqSection />
        <ContactsSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
