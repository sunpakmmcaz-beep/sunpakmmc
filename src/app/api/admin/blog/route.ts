import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { DEFAULT_BLOG_POSTS } from "@/data/news";
import { getAllBlogPostsAdmin, mapBlogRowToPost, mapPostToBlogRow } from "@/lib/blog";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await getAllBlogPostsAdmin();
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase konfiqurasiya olunmayıb" }, { status: 500 });
  }

  try {
    const body = await request.json();

    // Seed initial default articles into DB
    if (body.action === "seed") {
      const rows = DEFAULT_BLOG_POSTS.map((p) => mapPostToBlogRow(p));
      const { error } = await supabase
        .from("blog_posts")
        .upsert(rows, { onConflict: "slug" });

      if (error) {
        return NextResponse.json(
          { error: `Bazaya yazmaq mümkün olmadı: ${error.message}` },
          { status: 400 }
        );
      }

      const fresh = await getAllBlogPostsAdmin();
      return NextResponse.json({ success: true, posts: fresh.posts });
    }

    const row = mapPostToBlogRow(body);
    if (!row.title_az && !row.title_ru && !row.title_en) {
      return NextResponse.json(
        { error: "Məqalə başlığı boş ola bilməz" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("blog_posts")
      .insert(row)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, post: mapBlogRowToPost(data) });
  } catch (err) {
    console.error("Blog create error:", err);
    return NextResponse.json({ error: "Məqalə əlavə edilə bilmədi" }, { status: 500 });
  }
}
