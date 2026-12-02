import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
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
      const { data: profiles } = await supabase
        .from("customer_profiles")
        .select("email, phone")
        .limit(200);

      if (profiles) {
        const tail = digits.slice(-9);
        const match = profiles.find((p) => {
          const pDigits = String(p.phone || "").replace(/\D/g, "");
          return pDigits === digits || (tail.length >= 7 && pDigits.endsWith(tail));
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
