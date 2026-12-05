import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogPostView } from "@/components/BlogPostView";
import { getBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Məqalə tapılmadı — SUNPAK MMC" };
  }

  const imageUrl = post.imageUrl.startsWith("http")
    ? post.imageUrl
    : `https://www.sunpakmmc.com${post.imageUrl}`;

  return {
    title: `${post.title.az} — SUNPAK MMC Bloq`,
    description: post.excerpt.az,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title.az} — SUNPAK MMC`,
      description: post.excerpt.az,
      url: `https://www.sunpakmmc.com/blog/${post.slug}`,
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: post.title.az,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const imageUrl = post.imageUrl.startsWith("http")
    ? post.imageUrl
    : `https://www.sunpakmmc.com${post.imageUrl}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title.az,
        description: post.excerpt.az,
        image: imageUrl,
        datePublished: post.createdAt || undefined,
        dateModified: post.updatedAt || post.createdAt || undefined,
        author: {
          "@type": "Organization",
          name: "SUNPAK MMC",
          url: "https://www.sunpakmmc.com",
        },
        publisher: {
          "@type": "Organization",
          name: "SUNPAK MMC",
          logo: {
            "@type": "ImageObject",
            url: "https://www.sunpakmmc.com/sunpak-logo.png",
          },
        },
        mainEntityOfPage: `https://www.sunpakmmc.com/blog/${post.slug}`,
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
            name: "Bloq",
            item: "https://www.sunpakmmc.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title.az,
            item: `https://www.sunpakmmc.com/blog/${post.slug}`,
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
        <BlogPostView post={post} />
      </main>
      <Footer />
    </div>
  );
}
