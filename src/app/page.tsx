import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BestsellersSection } from "@/components/BestsellersSection";
import { CategoryCardsSection } from "@/components/CategoryCardsSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { PriceCalculator } from "@/components/PriceCalculator";
import { AboutSection } from "@/components/AboutSection";
import { PartnersSection } from "@/components/PartnersSection";
import { NewsSection } from "@/components/NewsSection";
import { ContactsSection } from "@/components/ContactsSection";
import { MapSection } from "@/components/MapSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.sunpakmmc.com/#organization",
        name: "SUNPAK MMC",
        url: "https://www.sunpakmmc.com",
        logo: "https://www.sunpakmmc.com/sunpak-logo.png",
        image: "https://www.sunpakmmc.com/images/hero-banner-assortment.jpg",
        foundingDate: "2015",
        description:
          "2015-ci ildən fəaliyyət göstərən Qafqaz regionunda ilk və tək pipet istehsalı müəssisəsi, karton qutu, kağız stəkan, kraft çanta və HoReCa qablaşdırma fabriki.",
        telephone: ["+994507951787", "+994553951787"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bakı",
          addressCountry: "AZ",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 40.4154985,
          longitude: 49.8489925,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        areaServed: {
          "@type": "Country",
          name: "Azerbaijan",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.sunpakmmc.com/#website",
        url: "https://www.sunpakmmc.com",
        name: "SUNPAK MMC",
        inLanguage: ["az", "ru", "en"],
        publisher: {
          "@id": "https://www.sunpakmmc.com/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://www.sunpakmmc.com/categories/all?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[#FAF8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 3-Tier E-commerce Navbar */}
      <Header />

      <main className="flex-1 w-full min-w-0 overflow-x-clip">
        {/* 1. Hero E-Commerce Banner */}
        <Hero />

        {/* 2. Monopak Style Bestsellers Carousel ("Ən çox satılan məhsullar") */}
        <BestsellersSection />

        {/* 3. Categories Grid ("Kateqoriyalar") */}
        <CategoryCardsSection />

        {/* 4. Complete Product Catalog with Live Filters */}
        <ProductCatalog />

        {/* 5. About SUNPAK MMC Factory & Quality */}
        <AboutSection />

        {/* 6. Partner Brands Marquee / Grid */}
        <PartnersSection />

        {/* 7. Interactive Price & Packaging Calculator */}
        <PriceCalculator />

        {/* 8. Latest Packaging News & Blog ("Son xəbərlər") */}
        <NewsSection />

        {/* 9. Contacts & Direct Inquiries */}
        <ContactsSection />

        {/* 10. Head Office Google Maps Location */}
        <MapSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
