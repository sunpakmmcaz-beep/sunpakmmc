import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const rawEmail = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const company = String(body.company || "").trim();
    const address = String(body.address || "").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Zəhmət olmasa ad və soyadınızı daxil edin" },
        { status: 400 }
      );
    }
    if (!phone) {
      return NextResponse.json(
        { error: "Zəhmət olmasa əlaqə nömrənizi daxil edin" },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Şifrə ən azı 6 simvoldan ibarət olmalıdır" },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    const email = rawEmail || `${digits || Date.now()}@sunpak.az`;

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase konfiqurasiya olunmayıb" },
        { status: 500 }
      );
    }

    const { data: created, error: createError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, phone, company, address },
    });

    if (createError || !created.user) {
      const msg = createError?.message || "";
      if (msg.toLowerCase().includes("already") || msg.toLowerCase().includes("exists")) {
        return NextResponse.json(
          { error: "Bu e-poçt ünvanı artıq qeydiyyatdan keçib" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: createError?.message || "Qeydiyyat zamanı xəta baş verdi" },
        { status: 400 }
      );
    }

    const profileRow = {
      id: created.user.id,
      name,
      phone,
      email,
      company: company || null,
      address: address || null,
      city: "Bakı",
    };

    const { error: profileError } = await supabase
      .from("customer_profiles")
      .upsert(profileRow, { onConflict: "id" });

    if (profileError) {
      console.warn("customer_profiles upsert warning:", profileError.message);
    }

    return NextResponse.json({
      success: true,
      email,
      profile: {
        ...profileRow,
        registeredAt: created.user.created_at || new Date().toISOString(),
      },
    });
  } catch (err) {
    console.error("Customer register error:", err);
    return NextResponse.json({ error: "Qeydiyyat xətası" }, { status: 500 });
  }
}
