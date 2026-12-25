import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { isAuthenticated } from "@/lib/auth";
import { getSiteContent } from "@/lib/siteContent";
import { getProductPrice } from "@/data/products";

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
    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Səbət boş ola bilməz" },
        { status: 400 }
      );
    }

    const orderCode =
      String(body.orderCode || "").trim() ||
      `SPK-${Math.floor(10000 + Math.random() * 90000)}`;

    // Recompute authoritative unit prices and total from live catalog
    let catalogProducts: Awaited<ReturnType<typeof getSiteContent>>["products"] = [];
    try {
      const siteData = await getSiteContent();
      catalogProducts = siteData.products || [];
    } catch {
      // fall back cleanly
    }

    const verifiedItems = rawItems.map((item: Record<string, unknown>) => {
      const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
      const prodId = String(item.productId || "");
      const code = String(item.code || "");
      const size = typeof item.size === "string" ? item.size : undefined;
      const matched = catalogProducts.find(
        (p) => (prodId && p.id === prodId) || (code && p.code === code)
      );
      const authoritativePrice = matched
        ? Math.max(0, getProductPrice(matched, size))
        : Math.max(0, Number(item.price) || 0);
      return {
        ...item,
        quantity: qty,
        price: authoritativePrice,
      };
    });

    const computedTotal = Number(
      verifiedItems
        .reduce((sum: number, it: { price: number; quantity: number }) => sum + it.price * it.quantity, 0)
        .toFixed(2)
    );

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
      customer_name: String(body.customerName || "Müştəri").slice(0, 120),
      customer_phone: String(body.customerPhone || "-").slice(0, 40),
      shipping_address: String(body.shippingAddress || "-").slice(0, 300),
      delivery_method: String(body.deliveryMethod || "delivery"),
      payment_method: String(body.paymentMethod || "Nağd / Köçürmə (Qaimə-faktura)"),
      notes: body.notes ? String(body.notes).slice(0, 500) : null,
      items: verifiedItems,
      total_amount: computedTotal,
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
