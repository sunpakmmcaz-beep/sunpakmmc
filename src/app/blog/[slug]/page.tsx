import React from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogPostView } from "@/components/BlogPostView";
import { getBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";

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

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1 w-full min-w-0">
        <BlogPostView post={post} />
      </main>
      <Footer />
    </div>
  );
}
