import { NextResponse } from "next/server";
import { getPublicSiteContent } from "@/lib/siteContent";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const content = await getPublicSiteContent();
    return NextResponse.json(content, {
      headers: {
        "Cache-Control": "public, s-maxage=1, stale-while-revalidate=59",
      },
    });
  } catch (error) {
    console.error("Error in GET /api/content:", error);
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}

