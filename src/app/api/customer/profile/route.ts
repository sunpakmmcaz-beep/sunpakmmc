import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

async function getUserFromAuthHeader(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) return null;

  const supabase = getSupabaseAdminClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  return { supabase, user: data.user };
}

export async function GET(request: Request) {
  const ctx = await getUserFromAuthHeader(request);
  if (!ctx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { supabase, user } = ctx;
  const { data: profile, error } = await supabase
    .from("customer_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!error && profile) {
    return NextResponse.json({
      profile: {
        id: profile.id,
        name: profile.name,
        phone: profile.phone,
        email: profile.email,
        company: profile.company || "",
        address: profile.address || "",
        city: profile.city || "Bakı",
        wishlist: Array.isArray(profile.wishlist) ? profile.wishlist : [],
        registeredAt: profile.created_at || user.created_at,
      },
    });
  }

  // Fallback from user_metadata if profile table row doesn't exist yet
  const meta = user.user_metadata || {};
  return NextResponse.json({
    profile: {
      id: user.id,
      name: meta.name || user.email?.split("@")[0] || "Müştəri",
      phone: meta.phone || "",
      email: user.email || "",
      company: meta.company || "",
      address: meta.address || "",
      city: "Bakı",
      wishlist: [],
      registeredAt: user.created_at,
    },
  });
}

export async function PATCH(request: Request) {
  const ctx = await getUserFromAuthHeader(request);
  if (!ctx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { supabase, user } = ctx;

    const updates: Record<string, unknown> = {
      id: user.id,
      updated_at: new Date().toISOString(),
    };

    if (typeof body.name === "string") updates.name = body.name.trim();
    if (typeof body.phone === "string") updates.phone = body.phone.trim();
    if (typeof body.email === "string") updates.email = body.email.trim().toLowerCase();
    if (typeof body.company === "string") updates.company = body.company.trim() || null;
    if (typeof body.address === "string") updates.address = body.address.trim() || null;
    if (typeof body.city === "string") updates.city = body.city.trim() || "Bakı";
    if (Array.isArray(body.wishlist)) updates.wishlist = body.wishlist;

    const { data, error } = await supabase
      .from("customer_profiles")
      .upsert(updates, { onConflict: "id" })
      .select("*")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, profile: data });
  } catch {
    return NextResponse.json({ error: "Profil yenilənə bilmədi" }, { status: 500 });
  }
}
