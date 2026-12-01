import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryDetailView } from "@/components/CategoryDetailView";
import { CATEGORIES_CATALOG, resolveCategory } from "@/data/categories";

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return [
    { category: "all" },
    { category: "coffee-cups" },
    { category: "cardboard-boxes" },
    { category: "fast-food" },
    { category: "pizza-boxes" },
    { category: "kraft-bags" },
    { category: "cocktail-cups" },
    { category: "cold-cups" },
    { category: "straws" },
    { category: "accessories" },
  ];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = resolveCategory(category);

  return {
    title: `${cat.name.az} — SUNPAK MMC Karton Qutu və Qablaşdırma Fabriki`,
    description: cat.description.az,
    openGraph: {
      title: `${cat.name.az} — SUNPAK MMC`,
      description: cat.description.az,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1">
        <CategoryDetailView categorySlug={category} />
      </main>
      <Footer />
    </div>
  );
}
