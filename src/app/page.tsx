import React from "react";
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
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { WishlistModal } from "@/components/cart/WishlistModal";
import { AuthModal } from "@/components/auth/AuthModal";
import { ToastNotification } from "@/components/ui/ToastNotification";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] pb-16 md:pb-0">
      {/* 3-Tier E-commerce Navbar */}
      <Header />

      {/* Cart, Checkout, Wishlist & Auth Modals */}
      <CartDrawer />
      <CheckoutModal />
      <WishlistModal />
      <AuthModal />
      <ToastNotification />

      <main className="flex-1">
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
