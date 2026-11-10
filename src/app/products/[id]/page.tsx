import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProductById } from "@/data/products";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductDetailView } from "@/components/ProductDetailView";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Məhsul tapılmadı — SUNPAK MMC",
    };
  }

  return {
    title: `${product.title.az} — SUNPAK MMC Karton Qutu Fabriki`,
    description: product.description.az,
    openGraph: {
      title: `${product.title.az} — SUNPAK MMC`,
      description: product.description.az,
      images: [
        {
          url: product.imageUrl,
          width: 800,
          height: 600,
          alt: product.title.az,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  // Find related products in the same category or fallback to other top products
  let related = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  if (related.length < 4) {
    const extra = products.filter(
      (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
    );
    related = [...related, ...extra].slice(0, 4);
  } else {
    related = related.slice(0, 4);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1">
        <ProductDetailView product={product} relatedProducts={related} />
      </main>
      <Footer />
    </div>
  );
}

