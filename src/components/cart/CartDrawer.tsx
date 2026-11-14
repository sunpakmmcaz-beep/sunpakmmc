"use client";

import React, { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { useLanguage } from "@/context/LanguageContext";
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
  const { language } = useLanguage();

  // Prevent background scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const t = {
    az: {
      title: "Səbətiniz",
      itemsCount: (n: number) => `${n} ədəd məhsul`,
      empty: "Səbət boşdur",
      clearAll: "Səbəti təmizlə",
      emptyTitle: "Səbətinizdə hələ ki məhsul yoxdur",
      emptySub: "Kataloqdan ehtiyacınız olan qablaşdırma məhsullarını seçib səbətə əlavə edin.",
      viewCatalog: "Məhsullara bax",
      size: "Ölçü",
      perUnit: "/ ədəd",
      totalUnits: "Məhsul sayı:",
      units: "ədəd",
      deliveryTitle: "Bakı daxili çatdırılma:",
      freeDelivery: "PULSUZ (50 ₼-dən yuxarı)",
      orderTotal: "Yekun Məbləğ:",
      checkoutBtn: "Sifarişi rəsmiləşdir",
      whatsappBtn: "WhatsApp ilə 1 kliklə sifariş et",
      foodSafe: "100% Qida təhlükəsizliyi",
      fastDelivery: "24 saat çatdırılma",
    },
    ru: {
      title: "Ваша корзина",
      itemsCount: (n: number) => `${n} шт. товаров`,
      empty: "Корзина пуста",
      clearAll: "Очистить корзину",
      emptyTitle: "В корзине пока нет товаров",
      emptySub: "Выберите необходимые товары из каталога и добавьте их в корзину.",
      viewCatalog: "Смотреть каталог",
      size: "Размер",
      perUnit: "/ шт.",
      totalUnits: "Количество:",
      units: "шт.",
      deliveryTitle: "Доставка по Баку:",
      freeDelivery: "БЕСПЛАТНО (от 50 ₼)",
      orderTotal: "Итого к оплате:",
      checkoutBtn: "Оформить заказ",
      whatsappBtn: "Заказать в 1 клик через WhatsApp",
      foodSafe: "100% пищевая безопасность",
      fastDelivery: "Быстрая доставка за 24 ч",
    },
    en: {
      title: "Shopping Cart",
      itemsCount: (n: number) => `${n} items`,
      empty: "Cart is empty",
      clearAll: "Clear cart",
      emptyTitle: "Your cart is currently empty",
      emptySub: "Explore our catalog and add the packaging products you need.",
      viewCatalog: "Browse products",
      size: "Size",
      perUnit: "/ pc",
      totalUnits: "Total items:",
      units: "pcs",
      deliveryTitle: "Delivery in Baku:",
      freeDelivery: "FREE (orders over 50 ₼)",
      orderTotal: "Total Amount:",
      checkoutBtn: "Proceed to Checkout",
      whatsappBtn: "Order via WhatsApp in 1-Click",
      foodSafe: "100% Food Safety Certified",
      fastDelivery: "24h Express Delivery",
    },
  }[language];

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

  const stepQuantity = (id: string, current: number, direction: "inc" | "dec") => {
    let delta = 1;
    if (current >= 100) {
      delta = 100;
    } else if (current >= 10) {
      delta = 10;
    }

    if (direction === "inc") {
      updateQuantity(id, current + delta);
    } else {
      if (current <= 1) {
        removeItem(id);
      } else {
        const next = Math.max(1, current - delta);
        updateQuantity(id, next);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dimmed Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      {/* Cart Container: 
          - On MOBILE: slides up from the BOTTOM (bottom sheet modal, rounded-t-3xl, 100% width, no side-overflow)
          - On DESKTOP (md+): slides in from the RIGHT (side drawer)
      */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 w-full max-h-[90vh] md:max-h-full md:inset-y-0 md:right-0 md:left-auto md:w-full md:max-w-md bg-white shadow-2xl flex flex-col rounded-t-3xl md:rounded-none border-t md:border-t-0 md:border-l border-[#EAE2D5] animate-in slide-in-from-bottom md:slide-in-from-right duration-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag handle bar */}
        <div className="w-12 h-1.5 bg-[#D5DCE4] rounded-full mx-auto mt-2.5 mb-1 md:hidden shrink-0" />

        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center font-bold shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-black text-[#2B3A4E] truncate">
                {t.title}
              </h2>
              <p className="text-xs text-[#5A6E82] truncate">
                {totalItems > 0 ? t.itemsCount(totalItems) : t.empty}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                title={t.clearAll}
                className="p-2 text-[#8A9BA8] hover:text-red-600 transition-colors cursor-pointer rounded-lg hover:bg-white"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#5A6E82] hover:text-[#2B3A4E] rounded-lg hover:bg-white transition-colors cursor-pointer"
              aria-label="Bağla"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border-2 border-dashed border-[#EAE2D5] flex items-center justify-center text-slate-300">
                <ShoppingBag className="w-8 h-8 text-[#8A9BA8]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#2B3A4E]">
                  {t.emptyTitle}
                </h3>
                <p className="text-xs text-[#5A6E82] mt-1 max-w-xs mx-auto">
                  {t.emptySub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A4E] text-white text-xs font-bold hover:bg-[#1E2B3A] transition-all cursor-pointer shadow-xs"
              >
                <span>{t.viewCatalog}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5A83B]" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] relative group"
              >
                {/* Thumbnail */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden bg-white border border-[#EAE2D5] shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-block px-1.5 py-0.5 rounded-xs bg-[#2B3A4E] text-[#E5A83B] text-[9px] font-black shrink-0">
                          #{item.code}
                        </span>
                        <h4 className="text-xs font-black text-[#2B3A4E] truncate">
                          {item.title}
                        </h4>
                      </div>
                      <div className="text-[11px] font-semibold text-[#5A6E82] mt-0.5">
                        {t.size}: <span className="text-[#2B3A4E] font-bold">{item.size || "Standart"}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-[#8A9BA8] hover:text-red-600 transition-colors cursor-pointer p-1 shrink-0"
                      title="Sil"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {/* Stepper */}
                    <div className="inline-flex items-center rounded-lg border border-[#EAE2D5] bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => stepQuantity(item.id, item.quantity, "dec")}
                        className="px-2 py-1 text-[#5A6E82] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        aria-label="Azalt"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 py-1 text-xs font-black text-[#2B3A4E] min-w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepQuantity(item.id, item.quantity, "inc")}
                        className="px-2 py-1 text-[#5A6E82] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        aria-label="Artır"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0">
                      <div className="text-xs sm:text-sm font-black text-[#2B3A4E]">
                        {(item.price * item.quantity).toFixed(2)} ₼
                      </div>
                      <div className="text-[10px] text-[#8A9BA8]">
                        {item.price.toFixed(3)} ₼ {t.perUnit}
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
          <div className="px-4 sm:px-6 py-4 border-t border-[#EAE2D5] bg-white space-y-3 shrink-0 pb-6 sm:pb-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5A6E82] font-medium">
                <span>{t.totalUnits}</span>
                <span className="font-bold text-[#2B3A4E]">
                  {totalItems.toLocaleString()} {t.units}
                </span>
              </div>
              <div className="flex justify-between text-[#5A6E82] font-medium">
                <span>{t.deliveryTitle}</span>
                <span className="font-bold text-emerald-600">
                  {t.freeDelivery}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EAE2D5] flex justify-between items-baseline">
                <span className="text-sm font-black text-[#2B3A4E]">{t.orderTotal}</span>
                <span className="text-xl sm:text-2xl font-black text-[#2B3A4E] text-right">
                  ~ {totalAmount.toFixed(2)} <span className="text-sm text-[#E5A83B]">AZN</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-extrabold text-sm py-3 sm:py-3.5 px-4 rounded-xl shadow-md transition-all cursor-pointer active:scale-[0.99]"
              >
                <span>{t.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDirectOrder}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs sm:text-sm py-2.5 sm:py-3 px-4 rounded-xl shadow-xs transition-all cursor-pointer active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                <span>{t.whatsappBtn}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 text-[10px] text-[#8A9BA8] pt-0.5">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t.foodSafe}</span>
              </div>
              <div className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#E5A83B] shrink-0" />
                <span>{t.fastDelivery}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
