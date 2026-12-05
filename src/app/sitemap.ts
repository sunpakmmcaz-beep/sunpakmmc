import type { MetadataRoute } from "next";
import { CATEGORIES_CATALOG } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import { DEFAULT_BLOG_POSTS } from "@/data/news";
import { getSiteContent } from "@/lib/siteContent";
import { getPublishedBlogPosts } from "@/lib/blog";

export const revalidate = 300;

const BASE_URL = "https://www.sunpakmmc.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products = fallbackProducts;
  let categories = CATEGORIES_CATALOG;
  let blogPosts = DEFAULT_BLOG_POSTS;

  try {
    const content = await getSiteContent();
    if (Array.isArray(content.products) && content.products.length > 0) {
      products = content.products;
    }
    if (Array.isArray(content.categories) && content.categories.length > 0) {
      categories = content.categories;
    }
  } catch {
    // Fall back cleanly to static data
  }

  try {
    const livePosts = await getPublishedBlogPosts();
    if (Array.isArray(livePosts) && livePosts.length > 0) {
      blogPosts = livePosts;
    }
  } catch {
    // Fall back cleanly to default blog posts
  }

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/categories`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const categoryIds = Array.from(new Set(["all", ...categories.map((c) => c.id)]));
  const categoryRoutes: MetadataRoute.Sitemap = categoryIds.map((catId) => ({
    url: `${BASE_URL}/categories/${catId}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/products/${product.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((p) => p.isPublished !== false && p.slug)
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
}
