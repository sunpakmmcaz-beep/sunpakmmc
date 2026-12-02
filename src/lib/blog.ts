import { BlogPost, DEFAULT_BLOG_POSTS } from "@/data/news";
import { getSupabaseAdminClient } from "./supabase";

interface BlogRow {
  id: string;
  slug: string;
  title_az: string;
  title_ru: string;
  title_en: string;
  excerpt_az: string;
  excerpt_ru: string;
  excerpt_en: string;
  content_az: string;
  content_ru: string;
  content_en: string;
  image_url: string;
  category: string;
  published_date: string;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export function mapBlogRowToPost(row: BlogRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: {
      az: row.title_az || "",
      ru: row.title_ru || row.title_az || "",
      en: row.title_en || row.title_az || "",
    },
    excerpt: {
      az: row.excerpt_az || "",
      ru: row.excerpt_ru || row.excerpt_az || "",
      en: row.excerpt_en || row.excerpt_az || "",
    },
    content: {
      az: row.content_az || "",
      ru: row.content_ru || row.content_az || "",
      en: row.content_en || row.content_az || "",
    },
    imageUrl: row.image_url || "/images/products/hero-coffee-white.jpg",
    category: row.category || "Xəbərlər",
    publishedDate: row.published_date || "",
    isPublished: Boolean(row.is_published),
    sortOrder: Number(row.sort_order || 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapPostToBlogRow(post: Partial<BlogPost>) {
  return {
    slug: (post.slug || `post-${Date.now()}`)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, ""),
    title_az: post.title?.az || "",
    title_ru: post.title?.ru || "",
    title_en: post.title?.en || "",
    excerpt_az: post.excerpt?.az || "",
    excerpt_ru: post.excerpt?.ru || "",
    excerpt_en: post.excerpt?.en || "",
    content_az: post.content?.az || "",
    content_ru: post.content?.ru || "",
    content_en: post.content?.en || "",
    image_url: post.imageUrl || "/images/products/hero-coffee-white.jpg",
    category: post.category || "Xəbərlər",
    published_date: post.publishedDate || new Date().toISOString().slice(0, 10),
    is_published: post.isPublished !== false,
    sort_order: Number(post.sortOrder || 0),
    updated_at: new Date().toISOString(),
  };
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return DEFAULT_BLOG_POSTS;

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return DEFAULT_BLOG_POSTS;
    }

    return data.map((row) => mapBlogRowToPost(row as BlogRow));
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (!error && data) {
        return mapBlogRowToPost(data as BlogRow);
      }
    } catch {
      // fall through
    }
  }

  return DEFAULT_BLOG_POSTS.find((p) => p.slug === slug) || null;
}

export async function getAllBlogPostsAdmin(): Promise<{
  posts: BlogPost[];
  dbReady: boolean;
  error?: string;
}> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { posts: [], dbReady: false, error: "Supabase konfiqurasiya olunmayıb" };
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return {
      posts: [],
      dbReady: false,
      error: `${error.message}. Zəhmət olmasa yenilənmiş supabase/schema.sql skriptini SQL Editor-da icra edin.`,
    };
  }

  return {
    posts: (data || []).map((row) => mapBlogRowToPost(row as BlogRow)),
    dbReady: true,
  };
}
