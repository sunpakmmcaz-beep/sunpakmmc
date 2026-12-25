import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { checkRateLimit, recordRateLimitHit } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const limitKey = `resolve-login:${ip}`;
    const limit = checkRateLimit(limitKey, 15, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Çox sayda sorğu. Zəhmət olmasa bir qədər sonra cəhd edin." },
        { status: 429 }
      );
    }
    recordRateLimitHit(limitKey, 10 * 60 * 1000);

    const body = await request.json();
    const identifier = String(body.identifier || "").trim();

    if (!identifier) {
      return NextResponse.json(
        { error: "Zəhmət olmasa telefon nömrəsi və ya email daxil edin" },
        { status: 400 }
      );
    }

    if (identifier.includes("@")) {
      return NextResponse.json({ email: identifier.toLowerCase() });
    }

    const digits = identifier.replace(/\D/g, "");
    const supabase = getSupabaseAdminClient();

    if (supabase && digits.length >= 6) {
      const tail = digits.slice(-7);
      const { data: profiles } = await supabase
        .from("customer_profiles")
        .select("email, phone")
        .ilike("phone", `%${tail}%`)
        .limit(10);

      if (profiles && profiles.length > 0) {
        const tail9 = digits.slice(-9);
        const match = profiles.find((p) => {
          const pDigits = String(p.phone || "").replace(/\D/g, "");
          return pDigits === digits || (tail9.length >= 7 && pDigits.endsWith(tail9));
        });
        if (match?.email) {
          return NextResponse.json({ email: match.email });
        }
      }
    }

    return NextResponse.json({
      email: `${digits || identifier}@sunpak.az`,
    });
  } catch {
    return NextResponse.json({ error: "Giriş məlumatları yoxlanılmadı" }, { status: 500 });
  }
}
