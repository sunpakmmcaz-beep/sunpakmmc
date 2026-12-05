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

  const catTitle = cat.name?.az || cat.id;
  const catDesc =
    cat.description?.az ||
    `${catTitle} — Bakıda birbaşa istehsalçı SUNPAK MMC anbarından topdan və pərakəndə satış.`;

  return {
    title: `${catTitle} — SUNPAK MMC Karton Qutu və Qablaşdırma Fabriki`,
    description: catDesc,
    keywords: [
      catTitle,
      cat.name?.ru || "",
      cat.name?.en || "",
      "SUNPAK MMC",
      "Bakı qablaşdırma",
      "topdan satış",
    ].filter(Boolean),
    alternates: {
      canonical: `/categories/${category}`,
    },
    openGraph: {
      title: `${catTitle} — SUNPAK MMC`,
      description: catDesc,
      url: `https://www.sunpakmmc.com/categories/${category}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const content = await getSiteContent();
  const cat = resolveCategory(category, content.categories);
  const catTitle = cat.name?.az || cat.id;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${catTitle} — SUNPAK MMC`,
        description: cat.description?.az || "",
        url: `https://www.sunpakmmc.com/categories/${category}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana səhifə",
            item: "https://www.sunpakmmc.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kateqoriyalar",
            item: "https://www.sunpakmmc.com/categories",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: catTitle,
            item: `https://www.sunpakmmc.com/categories/${category}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <CategoryDetailView categorySlug={category} />
      </main>
      <Footer />
    </div>
  );
}
