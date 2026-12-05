import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryDetailView } from "@/components/CategoryDetailView";
import { CATEGORIES_CATALOG, resolveCategory } from "@/data/categories";
import { getSiteContent } from "@/lib/siteContent";

export const revalidate = 300;
export const dynamicParams = true;

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return CATEGORIES_CATALOG.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const content = await getSiteContent();
  const cat = resolveCategory(category, content.categories);

  return {
    title: `${cat.name.az || cat.id} — SUNPAK MMC Karton Qutu və Qablaşdırma Fabriki`,
    description: cat.description?.az || "",
    openGraph: {
      title: `${cat.name.az || cat.id} — SUNPAK MMC`,
      description: cat.description?.az || "",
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
