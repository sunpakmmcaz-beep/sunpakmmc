import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { mapBlogRowToPost, mapPostToBlogRow } from "@/lib/blog";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase konfiqurasiya olunmayıb" }, { status: 500 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    // Quick publish toggle
    if (typeof body.isPublished === "boolean" && Object.keys(body).length === 1) {
      const { data, error } = await supabase
        .from("blog_posts")
        .update({ is_published: body.isPublished, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ success: true, post: mapBlogRowToPost(data) });
    }

    const row = mapPostToBlogRow(body);
    const { data, error } = await supabase
      .from("blog_posts")
      .update(row)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, post: mapBlogRowToPost(data) });
  } catch {
    return NextResponse.json({ error: "Məqalə yenilənə bilmədi" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase konfiqurasiya olunmayıb" }, { status: 500 });
  }

  const { id } = await context.params;
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
