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

  const absoluteImageUrl = product.imageUrl.startsWith("http")
    ? product.imageUrl
    : `https://www.sunpakmmc.com${product.imageUrl}`;

  return {
    title: `${product.title.az} — SUNPAK MMC Karton Qutu Fabriki`,
    description: product.description.az,
    keywords: [
      product.title.az,
      product.title.ru,
      product.title.en,
      product.code ? `#${product.code}` : "",
      "SUNPAK MMC",
      "Bakı qablaşdırma",
    ].filter(Boolean),
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.title.az} — SUNPAK MMC`,
      description: product.description.az,
      url: `https://www.sunpakmmc.com/products/${product.id}`,
      images: [
        {
          url: absoluteImageUrl,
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

  const absoluteImageUrl = product.imageUrl.startsWith("http")
    ? product.imageUrl
    : `https://www.sunpakmmc.com${product.imageUrl}`;

  const productJsonLd: Record<string, unknown> = {
    "@type": "Product",
    name: product.title.az,
    alternateName: [product.title.ru, product.title.en].filter(Boolean),
    sku: product.code,
    image: absoluteImageUrl,
    description: product.description.az,
    brand: {
      "@type": "Brand",
      name: "SUNPAK MMC",
    },
    material: product.materialInfo?.az || undefined,
  };

  if (product.price > 0) {
    productJsonLd.offers = {
      "@type": "Offer",
      url: `https://www.sunpakmmc.com/products/${product.id}`,
      priceCurrency: "AZN",
      price: product.price.toFixed(2),
      availability:
        product.inStock === false
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "SUNPAK MMC",
      },
    };
  } else {
    productJsonLd.offers = {
      "@type": "Offer",
      url: `https://www.sunpakmmc.com/products/${product.id}`,
      priceCurrency: "AZN",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "SUNPAK MMC",
      },
    };
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      productJsonLd,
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
            name: product.category,
            item: `https://www.sunpakmmc.com/categories/${product.category}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title.az,
            item: `https://www.sunpakmmc.com/products/${product.id}`,
          },
        ],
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
      <Header />
      <main className="flex-1 w-full min-w-0">
        <ProductDetailView product={product} relatedProducts={related} />
      </main>
      <Footer />
    </div>
  );
}
