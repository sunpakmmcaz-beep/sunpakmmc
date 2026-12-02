import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSiteContent, saveSiteContent, resetSiteContent } from "@/lib/siteContent";
import { revalidatePath } from "next/cache";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  const content = await getSiteContent();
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
      revalidatePath("/", "layout");
      return NextResponse.json({ success: true, content: reset });
    }

    const updated = await saveSiteContent(body);
    revalidatePath("/", "layout");
    return NextResponse.json({ success: true, content: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Məlumatları saxlamaq mümkün olmadı";
    console.error("Save content error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

