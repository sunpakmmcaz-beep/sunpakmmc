import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products as fallbackProducts } from "@/data/products";
import { getSiteContent } from "@/lib/siteContent";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductDetailView } from "@/components/ProductDetailView";

export const revalidate = 300;
export const dynamicParams = true;

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return fallbackProducts.map((p) => ({ id: p.id }));
}

async function getLiveProducts() {
  try {
    const content = await getSiteContent();
    if (Array.isArray(content.products) && content.products.length > 0) {
      return content.products;
    }
  } catch {
    // fall back cleanly
  }
  return fallbackProducts;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const liveProducts = await getLiveProducts();
  const product = liveProducts.find((p) => p.id === id);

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
  const liveProducts = await getLiveProducts();
  const product = liveProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  let related = liveProducts.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  if (related.length < 4) {
    const extra = liveProducts.filter(
      (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
    );
    related = [...related, ...extra].slice(0, 4);
  } else {
    related = related.slice(0, 4);
  }

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1 w-full min-w-0">
        <ProductDetailView product={product} relatedProducts={related} />
      </main>
      <Footer />
    </div>
  );
}
