"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { useUser } from "@/context/UserContext";
import {
  X,
  CheckCircle2,
  Phone,
  MapPin,
  User,
  FileText,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, items, totalAmount, totalItems, clearCart } =
    useCart();
  const { content } = useSiteData();
  const { user, addOrder } = useUser();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [notes, setNotes] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!phone) setPhone(user.phone);
      if (!address && user.address) setAddress(user.address);
    }
  }, [user]);

  if (!isCheckoutOpen) return null;

  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const generatedId = `SPK-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(generatedId);
    setIsSuccess(true);

    // Save to user orders history
    addOrder({
      customerName: name,
      customerPhone: phone,
      shippingAddress: address || (deliveryMethod === "pickup" ? "Fabrikdən təhvil" : "-"),
      paymentMethod: "Nağd / Köçürmə (Qaimə-faktura)",
      totalAmount,
      items: items.map((i) => ({
        title: i.title,
        price: i.price,
        quantity: i.quantity,
        size: i.size,
      })),
    });

    const itemsSummary = items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title} (${i.size || "Standart"})\n   • Kod: ${i.code} | Say: ${i.quantity.toLocaleString()} ədəd\n   • Qiymət: ${i.price.toFixed(3)} ₼ (Cəm: ${(i.price * i.quantity).toFixed(2)} ₼)`
      )
      .join("\n\n");

    const message = [
      `🎉 YENİ SİFARİŞ #${generatedId} (SUNPAK MMC)`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `MÜŞTƏRİ MƏLUMATLARI:`,
      `• Ad, Soyad: ${name}`,
      `• Əlaqə nömrəsi: ${phone}`,
      `• Təhvil üsulu: ${deliveryMethod === "delivery" ? "Ünvana çatdırılma" : "Ofisdən götürmə"}`,
      `• Ünvan: ${address || "-"}`,
      `• Qeyd: ${notes || "-"}`,
      ``,
      `SİFARİŞ EDİLƏN MƏHSULLAR:`,
      itemsSummary,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `CƏMİ: ${totalItems.toLocaleString()} ədəd | MƏBLƏĞ: ~ ${totalAmount.toFixed(2)} AZN`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `Zəhmət olmasa sifarişi qəbul edib faktura və çatdırılma vaxtını bildirin.`,
    ].join("\n");

    clearCart();

    // Open WhatsApp
    setTimeout(() => {
      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }, 800);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setIsSuccess(false);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl border-2 border-[#E5A83B] overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EAE2D5] bg-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#2B3A4E]">
                {isSuccess ? "Sifariş Qəbul Olundu!" : "Sifarişin Rəsmiləşdirilməsi"}
              </h3>
              <p className="text-[11px] text-slate-500">
                {isSuccess ? `Sifariş kodu: ${orderId}` : "Məlumatları daxil edin və təsdiqləyin"}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-black text-[#2B3A4E]">
                Təşəkkür edirik! Sifarişiniz uğurla göndərildi
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Sifariş kodunuz: <span className="font-extrabold text-[#2B3A4E]">{orderId}</span>. Satış menecerlərimiz qısa zamanda sizinlə əlaqə saxlayacaq və ya WhatsApp vasitəsilə təsdiqləmə göndərəcəkdir.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between font-medium text-slate-500">
                <span>Müştəri:</span>
                <span className="font-bold text-[#2B3A4E]">{name}</span>
              </div>
              <div className="flex justify-between font-medium text-slate-500">
                <span>Əlaqə nömrəsi:</span>
                <span className="font-bold text-[#2B3A4E]">{phone}</span>
              </div>
              <div className="flex justify-between font-medium text-slate-500">
                <span>Təxmini yekun məbləğ:</span>
                <span className="font-black text-[#2B3A4E]">~ {totalAmount.toFixed(2)} AZN</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-xs font-bold transition-all cursor-pointer"
              >
                Ana səhifəyə qayıt
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-5">
            {/* Customer Information */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-[#2B3A4E] uppercase tracking-wider">
                1. Müştəri Məlumatları
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Ad, Soyad / Şirkət Adı *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Məsələn: Rəşad Əliyev / Aura Cafe"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Əlaqə Telefonu *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-black text-[#2B3A4E] uppercase tracking-wider">
                2. Təhvil və Çatdırılma
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    deliveryMethod === "delivery"
                      ? "border-[#E5A83B] bg-[#FAF3E3] text-[#2B3A4E]"
                      : "border-[#EAE2D5] bg-[#FAF8F5] text-slate-600"
                  }`}
                >
                  <div className="text-xs font-extrabold">Bakı daxili çatdırılma</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">24 saat ərzində ünvana</div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    deliveryMethod === "pickup"
                      ? "border-[#E5A83B] bg-[#FAF3E3] text-[#2B3A4E]"
                      : "border-[#EAE2D5] bg-[#FAF8F5] text-slate-600"
                  }`}
                >
                  <div className="text-xs font-extrabold">Baş ofisdən təhvil alma</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Bakı şəhəri, Azadlıq pr.</div>
                </button>
              </div>

              {deliveryMethod === "delivery" && (
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Çatdırılma Ünvanı *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                    <textarea
                      rows={2}
                      required={deliveryMethod === "delivery"}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Küçə, bina, restoran/kafe adı və ya yaxınlıqdakı oriyentir..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                Əlavə Qeydlər və ya Loqo Barədə Məlumat
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Məsələn: Təcili sifarişdir / Loqo çapı üçün faylı göndərəcəm..."
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
              />
            </div>

            {/* Total breakdown */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 font-medium">Yekun təxmini məbləğ:</span>
                <div className="text-xl font-black text-[#2B3A4E]">
                  ~ {totalAmount.toFixed(2)} <span className="text-xs text-[#E5A83B]">AZN</span>
                </div>
              </div>

              <div className="text-right text-[11px] text-slate-400">
                <div>{totalItems.toLocaleString()} ədəd məhsul</div>
                <div className="text-emerald-600 font-bold">Çatdırılma: PULSUZ</div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-sm py-4 px-6 rounded-xl shadow-lg transition-all cursor-pointer active:scale-[0.99]"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              <span>Sifarişi Təsdiqlə və Göndər</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

