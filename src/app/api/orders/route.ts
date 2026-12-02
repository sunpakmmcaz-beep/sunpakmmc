import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { isAuthenticated } from "@/lib/auth";

export async function GET(request: Request) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ orders: [] });
  }

  const url = new URL(request.url);
  const scope = url.searchParams.get("scope");

  // 1. Admin scope: all orders
  if (scope === "admin") {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) {
      console.warn("Admin orders fetch error:", error.message);
      return NextResponse.json({ orders: [], error: error.message });
    }

    return NextResponse.json({ orders: data || [] });
  }

  // 2. Customer scope: own orders via bearer token
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) {
    return NextResponse.json({ orders: [] });
  }

  const { data: userData, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !userData.user) {
    return NextResponse.json({ orders: [] });
  }

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.warn("Customer orders fetch error:", error.message);
    return NextResponse.json({ orders: [] });
  }

  const mapped = (data || []).map((row) => ({
    id: row.order_code || row.id,
    date: new Date(row.created_at).toLocaleDateString("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    items: Array.isArray(row.items) ? row.items : [],
    totalAmount: Number(row.total_amount || 0),
    status: row.status || "Gözləmədə",
    shippingAddress: row.shipping_address || "-",
    paymentMethod: row.payment_method || "Nağd / Köçürmə (Qaimə-faktura)",
    customerName: row.customer_name || "",
    customerPhone: row.customer_phone || "",
  }));

  return NextResponse.json({ orders: mapped });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderCode =
      String(body.orderCode || "").trim() ||
      `SPK-${Math.floor(10000 + Math.random() * 90000)}`;

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json({ success: true, orderCode, persisted: false });
    }

    let userId: string | null = null;
    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (token) {
      const { data } = await supabase.auth.getUser(token);
      userId = data.user?.id || null;
    }

    const row = {
      order_code: orderCode,
      user_id: userId,
      customer_name: String(body.customerName || "Müştəri"),
      customer_phone: String(body.customerPhone || "-"),
      shipping_address: String(body.shippingAddress || "-"),
      delivery_method: String(body.deliveryMethod || "delivery"),
      payment_method: String(body.paymentMethod || "Nağd / Köçürmə (Qaimə-faktura)"),
      notes: body.notes ? String(body.notes) : null,
      items: Array.isArray(body.items) ? body.items : [],
      total_amount: Number(body.totalAmount || 0),
      status: "Gözləmədə",
    };

    const { data: inserted, error } = await supabase
      .from("orders")
      .insert(row)
      .select("*")
      .maybeSingle();

    if (error) {
      console.warn("Supabase order insert warning:", error.message);
      return NextResponse.json({ success: true, orderCode, persisted: false });
    }

    return NextResponse.json({ success: true, orderCode, order: inserted, persisted: true });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json({ error: "Sifariş yadda saxlanıla bilmədi" }, { status: 500 });
  }
}
