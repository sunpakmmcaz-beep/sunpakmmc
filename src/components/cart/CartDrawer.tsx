"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    totalAmount,
    setIsCheckoutOpen,
  } = useCart();
  const { content } = useSiteData();

  if (!isCartOpen) return null;

  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const handleWhatsAppDirectOrder = () => {
    if (items.length === 0) return;

    const itemsSummary = items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title} (${i.size || "Standart"})\n   • Kod: ${i.code} | Say: ${i.quantity.toLocaleString()} ədəd\n   • Qiymət: ${i.price.toFixed(3)} ₼ (Cəm: ${(i.price * i.quantity).toFixed(2)} ₼)`
      )
      .join("\n\n");

    const message = [
      `Salam SUNPAK MMC! Səbətimdəki məhsulları sifariş etmək istəyirəm:`,
      ``,
      itemsSummary,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `CƏMİ MƏHSUL: ${totalItems.toLocaleString()} ədəd`,
      `YEKUN MƏBLƏĞ: ~ ${totalAmount.toFixed(2)} AZN`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `Zəhmət olmasa çatdırılma və sifarişin rəsmiləşdirilməsini təsdiqləyin.`,
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#EAE2D5]">
          {/* Header */}
          <div className="p-5 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-[#2B3A4E]">
                  Səbətiniz
                </h2>
                <p className="text-xs text-slate-500">
                  {totalItems > 0 ? `${totalItems} ədəd məhsul` : "Səbət boşdur"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  title="Səbəti təmizlə"
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#FAF8F5] border-2 border-dashed border-[#EAE2D5] flex items-center justify-center text-slate-300">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2B3A4E]">
                    Səbətinizdə hələ ki məhsul yoxdur
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs">
                    Kataloqdan ehtiyacınız olan qablaşdırma məhsullarını seçib səbətə əlavə edin.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A4E] text-white text-xs font-bold hover:bg-[#1E2B3A] transition-all cursor-pointer"
                >
                  <span>Məhsullara bax</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E5A83B]" />
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] relative group"
                >
                  {/* Thumbnail */}
                  <div className="w-18 h-18 rounded-xl overflow-hidden bg-white border border-[#EAE2D5] shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="truncate">
                        <span className="inline-block px-1.5 py-0.5 rounded-xs bg-[#2B3A4E] text-[#E5A83B] text-[9px] font-black mr-1.5">
                          {item.code}
                        </span>
                        <h4 className="text-xs font-black text-[#2B3A4E] truncate inline">
                          {item.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-300 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] font-bold text-slate-500">
                      Ölçü: <span className="text-[#2B3A4E]">{item.size || "Standart"}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {/* Stepper */}
                      <div className="inline-flex items-center rounded-lg border border-[#EAE2D5] bg-white overflow-hidden shadow-2xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 100)}
                          className="px-2 py-1 text-slate-500 hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-1 text-[11px] font-black text-[#2B3A4E] min-w-10 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 100)}
                          className="px-2 py-1 text-slate-500 hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line total */}
                      <div className="text-right">
                        <div className="text-xs font-black text-[#2B3A4E]">
                          {(item.price * item.quantity).toFixed(2)} ₼
                        </div>
                        <div className="text-[9px] text-slate-400">
                          {item.price.toFixed(3)} ₼ / ədəd
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Actions */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#EAE2D5] bg-white space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Məhsul sayı:</span>
                  <span className="font-bold text-[#2B3A4E]">{totalItems.toLocaleString()} ədəd</span>
                </div>
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Bakı daxili çatdırılma:</span>
                  <span className="font-bold text-emerald-600">PULSUZ (50 ₼-dən yuxarı)</span>
                </div>
                <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline">
                  <span className="text-sm font-black text-[#2B3A4E]">Yekun Məbləğ:</span>
                  <span className="text-2xl font-black text-[#2B3A4E] text-right">
                    ~ {totalAmount.toFixed(2)} <span className="text-sm text-[#E5A83B]">AZN</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-extrabold text-sm py-3.5 px-4 rounded-xl shadow-md transition-all cursor-pointer active:scale-[0.99]"
                >
                  <span>Sifarişi rəsmiləşdir</span>
                  <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
                </button>

                <button
                  onClick={handleWhatsAppDirectOrder}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-xs transition-all cursor-pointer active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 fill-current" />
                  <span>WhatsApp ilə 1 kliklə sifariş et</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[10px] text-slate-400 pt-1">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Qida təhlükəsizliyi</span>
                </div>
                <div className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#E5A83B]" />
                  <span>24 saat çatdırılma</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

