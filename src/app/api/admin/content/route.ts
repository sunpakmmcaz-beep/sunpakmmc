import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getFreshSiteContent, saveSiteContent, resetSiteContent, SITE_CONTENT_TAG } from "@/lib/siteContent";
import { revalidatePath, revalidateTag } from "next/cache";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  const content = await getFreshSiteContent();
  return NextResponse.json(content);
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body.action === "reset") {
      const reset = await resetSiteContent();
      revalidateTag(SITE_CONTENT_TAG);
      revalidatePath("/", "layout");
      revalidatePath("/categories/[category]", "page");
      revalidatePath("/products/[id]", "page");
      return NextResponse.json({ success: true, content: reset });
    }

    const updated = await saveSiteContent(body);
    revalidateTag(SITE_CONTENT_TAG);
    revalidatePath("/", "layout");
    revalidatePath("/categories/[category]", "page");
    revalidatePath("/products/[id]", "page");
    return NextResponse.json({ success: true, content: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Məlumatları saxlamaq mümkün olmadı";
    console.error("Save content error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

