import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryDetailView } from "@/components/CategoryDetailView";

export const metadata: Metadata = {
  title: "Məhsul Kateqoriyaları — SUNPAK MMC Karton Qutu və Qablaşdırma Fabriki",
  description: "SUNPAK MMC bütün qablaşdırma kateqoriyaları: kağız stəkanlar, karton qutular, kraft paketlər və aksessuarlar.",
};

export default function CategoriesIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] pb-16 md:pb-0">
      <Header />
      <main className="flex-1">
        <CategoryDetailView categorySlug="all" />
      </main>
      <Footer />
    </div>
  );
}

