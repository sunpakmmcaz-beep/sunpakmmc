import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogArchiveView } from "@/components/BlogArchiveView";
import { getPublishedBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1 w-full min-w-0">
        <BlogArchiveView posts={posts} />
      </main>
      <Footer />
    </div>
  );
}
