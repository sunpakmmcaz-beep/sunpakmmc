"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  ShoppingBag,
  RefreshCw,
  Phone,
  MapPin,
  Clock,
  Trash2,
  CheckCircle2,
  Package,
} from "lucide-react";

interface AdminOrderItem {
  title: string;
  price: number;
  quantity: number;
  size?: string;
}

interface AdminOrderRow {
  id: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  delivery_method: string;
  payment_method: string;
  notes?: string | null;
  items: AdminOrderItem[];
  total_amount: number;
  status: "Gözləmədə" | "Hazırlanır" | "Yoldadır" | "Çatdırıldı";
  created_at: string;
}

const ORDER_STATUSES: AdminOrderRow["status"][] = [
  "Gözləmədə",
  "Hazırlanır",
  "Yoldadır",
  "Çatdırıldı",
];

const STATUS_BADGES: Record<string, string> = {
  Gözləmədə: "bg-amber-100 text-amber-800 border-amber-200",
  Hazırlanır: "bg-blue-100 text-blue-800 border-blue-200",
  Yoldadır: "bg-purple-100 text-purple-800 border-purple-200",
  Çatdırıldı: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

interface OrdersTabProps {
  onOrdersUpdated?: (orders: Array<{ status: string; total_amount: number }>) => void;
}

export function OrdersTab({ onOrdersUpdated }: OrdersTabProps) {
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/orders?scope=admin");
      const data = await res.json();
      if (data.error) {
        setErrorMsg(data.error);
      }
      const list = Array.isArray(data.orders) ? data.orders : [];
      setOrders(list);
      onOrdersUpdated?.(list);
    } catch {
      setErrorMsg("Sifarişləri yükləmək mümkün olmadı");
    } finally {
      setLoading(false);
    }
  }, [onOrdersUpdated]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (id: string, status: AdminOrderRow["status"]) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const next = orders.map((o) => (o.id === id ? { ...o, status } : o));
        setOrders(next);
        onOrdersUpdated?.(next);
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string, code: string) => {
    if (!confirm(`#${code} nömrəli sifarişi silmək istədiyinizə əminsiniz?`)) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, { method: "DELETE" });
      if (res.ok) {
        const next = orders.filter((o) => o.id !== id);
        setOrders(next);
        onOrdersUpdated?.(next);
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E5A83B]" />
              <span>Müştəri Sifarişləri (Supabase)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Saytdan verilən bütün sifarişlər avtomatik burada qeydə alınır.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-bold text-xs shadow-sm transition-all cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 text-[#E5A83B] ${loading ? "animate-spin" : ""}`} />
            <span>Yenilə</span>
          </button>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-semibold">
            Qeyd: {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="py-12 text-center text-xs font-bold text-slate-400">
            Sifarişlər yüklənir...
          </div>
        ) : orders.length === 0 ? (
          <div className="py-12 text-center space-y-2 bg-[#FAF8F5] rounded-2xl border border-[#EAE2D5]">
            <Package className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-[#2B3A4E]">Hələ ki, sifariş yoxdur</p>
            <p className="text-xs text-slate-500">
              Müştərilər səbətdən sifariş verdikdə burada görünəcək.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#FAF8F5] rounded-2xl border border-[#EAE2D5] p-5 space-y-4 hover:border-[#E5A83B] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE2D5] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-black text-sm text-[#1E2B3A] bg-white px-3 py-1 rounded-lg border border-[#EAE2D5]">
                      #{order.order_code}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                        STATUS_BADGES[order.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          e.target.value as AdminOrderRow["status"]
                        )
                      }
                      className="text-xs font-bold bg-white border border-[#EAE2D5] rounded-lg px-2.5 py-1.5 text-[#1E2B3A] focus:outline-none focus:border-[#E5A83B] cursor-pointer"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={updatingId === order.id}
                      onClick={() => handleDelete(order.id, order.order_code)}
                      className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Sifarişi sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#2B3A4E]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E5A83B] shrink-0" />
                    <span className="font-bold">{order.customer_name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#1FA65D] shrink-0" />
                    <a href={`tel:${order.customer_phone}`} className="font-semibold hover:underline">
                      {order.customer_phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>
                      {new Date(order.created_at).toLocaleString("az-AZ", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <MapPin className="w-4 h-4 text-[#C93B2B] shrink-0 mt-0.5" />
                  <span>
                    {order.delivery_method === "pickup" ? "Ofisdən təhvil" : order.shipping_address}
                    {order.notes ? ` — Qeyd: ${order.notes}` : ""}
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-[#EAE2D5] p-3 space-y-1.5">
                  {(order.items || []).map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs text-[#1E2B3A]"
                    >
                      <span>
                        <strong className="font-bold">{item.quantity}x</strong> {item.title}{" "}
                        {item.size ? `(${item.size})` : ""}
                      </span>
                      <span className="font-bold text-[#C88D25]">
                        {(Number(item.price) * Number(item.quantity)).toFixed(2)} ₼
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-[#EAE2D5] pt-2 mt-2 flex items-center justify-between text-sm font-black text-[#1E2B3A]">
                    <span>Yekun məbləğ:</span>
                    <span className="text-[#1FA65D]">
                      {Number(order.total_amount).toFixed(2)} ₼
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
