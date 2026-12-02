import { NextResponse } from "next/server";
import { getPublishedBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getPublishedBlogPosts();
  return NextResponse.json(
    { posts },
    {
      headers: {
        "Cache-Control": "public, s-maxage=5, stale-while-revalidate=60",
      },
    }
  );
}
