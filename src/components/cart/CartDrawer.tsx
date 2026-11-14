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
    <div className="fixed inset-0 z-[100] overflow-hidden" role="dialog" aria-modal="true">
      {/* Dimmed Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Cart Container: 
          Golden Ratio & Fibonacci Rhythm:
          - Mobile: Bottom Sheet, max-h-[89vh], rounded-t-[34px], drag handle w-[55px] h-[5px]
          - Desktop: Side Drawer, w-[420px], full height
      */}
      <div
        className="fixed inset-x-0 bottom-0 z-[101] w-full max-h-[89vh] md:max-h-full md:inset-y-0 md:right-0 md:left-auto md:w-[420px] bg-white shadow-2xl flex flex-col rounded-t-[34px] md:rounded-none border-t md:border-t-0 md:border-l border-[#EAE2D5] cart-bottom-sheet overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag handle bar (Fibonacci: 55px width, 5px height, 8px margin) */}
        <div className="w-[55px] h-[5px] bg-[#D5DCE4] rounded-full mx-auto my-[8px] md:hidden shrink-0" />

        {/* Header (Fibonacci: px-[21px] sm:px-[34px], py-[13px] sm:py-[21px]) */}
        <div className="px-[21px] sm:px-[34px] py-[13px] sm:py-[21px] border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] shrink-0">
          <div className="flex items-center gap-[13px] min-w-0">
            <div className="w-[42px] h-[42px] rounded-[13px] bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center font-bold shrink-0 shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[18px] sm:text-[21px] font-black text-[#2B3A4E] truncate leading-tight">
                {t.title}
              </h2>
              <p className="text-[13px] font-semibold text-[#5A6E82] truncate mt-0.5">
                {totalItems > 0 ? t.itemsCount(totalItems) : t.empty}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-[8px] shrink-0">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                title={t.clearAll}
                className="p-[8px] text-[#8A9BA8] hover:text-red-600 transition-colors cursor-pointer rounded-[8px] hover:bg-white"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-[8px] text-[#5A6E82] hover:text-[#2B3A4E] rounded-[8px] hover:bg-white transition-colors cursor-pointer"
              aria-label="Bağla"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Items List (Fibonacci: px-[21px] sm:px-[34px], py-[21px], gap-[13px]) */}
        <div className="flex-1 overflow-y-auto px-[21px] sm:px-[34px] py-[21px] space-y-[13px]">
          {items.length === 0 ? (
            <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center p-[21px] space-y-[21px]">
              <div className="w-[55px] h-[55px] rounded-full bg-[#FAF8F5] border-2 border-dashed border-[#EAE2D5] flex items-center justify-center text-slate-300">
                <ShoppingBag className="w-7 h-7 text-[#8A9BA8]" />
              </div>
              <div>
                <h3 className="text-[16px] sm:text-[18px] font-black text-[#2B3A4E]">
                  {t.emptyTitle}
                </h3>
                <p className="text-[13px] text-[#5A6E82] mt-1 max-w-xs mx-auto">
                  {t.emptySub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-[8px] px-[21px] py-[13px] rounded-[13px] bg-[#2B3A4E] text-white text-[13px] font-bold hover:bg-[#1E2B3A] transition-all cursor-pointer shadow-xs"
              >
                <span>{t.viewCatalog}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5A83B]" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-[13px] p-[13px] sm:p-[18px] rounded-[21px] bg-[#FAF8F5] border border-[#EAE2D5] relative group"
              >
                {/* Thumbnail: Fibonacci Golden ratio proportions */}
                <div className="w-[72px] h-[72px] sm:w-[89px] sm:h-[89px] rounded-[13px] overflow-hidden bg-white border border-[#EAE2D5] shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-[8px]">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-[8px] flex-wrap">
                        <span className="inline-block px-[8px] py-[2px] rounded-[5px] bg-[#2B3A4E] text-[#E5A83B] text-[10px] font-black shrink-0">
                          #{item.code}
                        </span>
                        <h4 className="text-[13px] sm:text-[14px] font-black text-[#2B3A4E] truncate">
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
                      className="text-[#8A9BA8] hover:text-red-600 transition-colors cursor-pointer p-[5px] shrink-0"
                      title="Sil"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {/* Stepper (Fibonacci: h-[34px], buttons w-[34px], rounded-[8px]) */}
                    <div className="inline-flex items-center rounded-[8px] border border-[#EAE2D5] bg-white overflow-hidden shadow-2xs h-[34px]">
                      <button
                        type="button"
                        onClick={() => stepQuantity(item.id, item.quantity, "dec")}
                        className="w-[34px] h-full flex items-center justify-center text-[#5A6E82] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        aria-label="Azalt"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="min-w-[34px] px-[8px] text-[13px] font-black text-[#2B3A4E] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepQuantity(item.id, item.quantity, "inc")}
                        className="w-[34px] h-full flex items-center justify-center text-[#5A6E82] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        aria-label="Artır"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0">
                      <div className="text-[14px] sm:text-[16px] font-black text-[#2B3A4E]">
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

        {/* Footer Summary & Actions (Fibonacci: px-[21px] sm:px-[34px], py-[21px], pb-[34px], button h-[55px]) */}
        {items.length > 0 && (
          <div className="px-[21px] sm:px-[34px] py-[21px] border-t border-[#EAE2D5] bg-white space-y-[13px] shrink-0 pb-[34px]">
            <div className="space-y-[8px] text-[13px]">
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
              <div className="pt-[13px] border-t border-[#EAE2D5] flex justify-between items-baseline">
                <span className="text-[16px] font-black text-[#2B3A4E]">{t.orderTotal}</span>
                <span className="text-[26px] sm:text-[34px] font-black text-[#2B3A4E] text-right">
                  ~ {totalAmount.toFixed(2)} <span className="text-[16px] text-[#E5A83B]">AZN</span>
                </span>
              </div>
            </div>

            {/* Action Buttons (Fibonacci: h-[55px] and h-[50px], rounded-[13px]) */}
            <div className="space-y-[8px] pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full h-[55px] inline-flex items-center justify-center gap-[8px] bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-extrabold text-[16px] px-[21px] rounded-[13px] shadow-md transition-all cursor-pointer active:scale-[0.99]"
              >
                <span>{t.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDirectOrder}
                className="w-full h-[50px] inline-flex items-center justify-center gap-[8px] bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-[13px] sm:text-[14px] px-[21px] rounded-[13px] shadow-xs transition-all cursor-pointer active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-4.5 h-4.5 fill-current shrink-0" />
                <span>{t.whatsappBtn}</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-[21px] text-[11px] text-[#8A9BA8] pt-[8px]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t.foodSafe}</span>
              </div>
              <div className="flex items-center gap-1.5">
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
