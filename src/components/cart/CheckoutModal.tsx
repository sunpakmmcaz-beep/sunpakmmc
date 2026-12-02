"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  X,
  CheckCircle2,
  Phone,
  MapPin,
  User,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, items, totalAmount, totalItems, clearCart } =
    useCart();
  const { content } = useSiteData();
  const { user, addOrder } = useUser();
  const { language } = useLanguage();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [notes, setNotes] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isCheckoutOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCheckoutOpen]);

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!phone) setPhone(user.phone);
      if (!address && user.address) setAddress(user.address);
    }
  }, [user]);

  if (!isCheckoutOpen) return null;

  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const t = {
    az: {
      title: "Sifarişin Rəsmiləşdirilməsi",
      subtitle: "Məlumatları daxil edin və təsdiqləyin",
      successTitle: "Sifariş Qəbul Olundu!",
      successSubtitle: (id: string) => `Sifariş kodu: ${id}`,
      sectionCustomer: "1. Müştəri Məlumatları",
      nameLabel: "Ad, Soyad / Şirkət Adı *",
      namePlaceholder: "Məsələn: Rəşad Əliyev / Aura Cafe",
      phoneLabel: "Əlaqə Telefonu *",
      sectionDelivery: "2. Təhvil və Çatdırılma",
      deliveryOpt: "Bakı daxili çatdırılma",
      deliverySub: "24 saat ərzində ünvana",
      pickupOpt: "Baş ofisdən təhvil alma",
      pickupSub: "Bakı şəhəri, Azadlıq pr.",
      addressLabel: "Çatdırılma Ünvanı *",
      addressPlaceholder: "Küçə, bina, restoran/kafe adı və ya yaxınlıqdakı oriyentir...",
      notesLabel: "Əlavə Qeydlər və ya Loqo Barədə Məlumat",
      notesPlaceholder: "Məsələn: Təcili sifarişdir / Loqo çapı üçün faylı göndərəcəm...",
      totalLabel: "Yekun təxmini məbləğ:",
      itemsCount: (n: number) => `${n.toLocaleString()} ədəd məhsul`,
      freeDelivery: "Çatdırılma: PULSUZ",
      submitBtn: "Sifarişi Təsdiqlə və Göndər",
      thankYou: "Təşəkkür edirik! Sifarişiniz uğurla göndərildi",
      successDesc: (id: string) =>
        `Sifariş kodunuz: ${id}. Satış menecerlərimiz qısa zamanda sizinlə əlaqə saxlayacaq və ya WhatsApp vasitəsilə təsdiqləmə göndərəcəkdir.`,
      homeBtn: "Ana səhifəyə qayıt",
      customer: "Müştəri:",
      phone: "Əlaqə nömrəsi:",
      amount: "Təxmini yekun məbləğ:",
      securityBadge: "100% Qida Təhlükəsizliyi və Zəmanət",
    },
    ru: {
      title: "Оформление заказа",
      subtitle: "Введите данные и подтвердите заказ",
      successTitle: "Заказ успешно принят!",
      successSubtitle: (id: string) => `Код заказа: ${id}`,
      sectionCustomer: "1. Данные клиента",
      nameLabel: "Имя, Фамилия / Компания *",
      namePlaceholder: "Например: Рашад Алиев / Aura Cafe",
      phoneLabel: "Контактный телефон *",
      sectionDelivery: "2. Доставка и получение",
      deliveryOpt: "Доставка по Баку",
      deliverySub: "До адреса в течение 24 часов",
      pickupOpt: "Самовывоз из офиса",
      pickupSub: "г. Баку, пр. Азадлыг",
      addressLabel: "Адрес доставки *",
      addressPlaceholder: "Улица, здание, ресторан/кафе или ориентир...",
      notesLabel: "Дополнительные примечания или инфо о логотипе",
      notesPlaceholder: "Например: Срочный заказ / вышлю файл логотипа...",
      totalLabel: "Итоговая сумма:",
      itemsCount: (n: number) => `${n.toLocaleString()} шт. товаров`,
      freeDelivery: "Доставка: БЕСПЛАТНО",
      submitBtn: "Подтвердить и отправить заказ",
      thankYou: "Спасибо! Ваш заказ успешно отправлен",
      successDesc: (id: string) =>
        `Код заказа: ${id}. Наши менеджеры свяжутся с вами в ближайшее время или подтвердят через WhatsApp.`,
      homeBtn: "Вернуться на главную",
      customer: "Клиент:",
      phone: "Номер телефона:",
      amount: "Итоговая сумма:",
      securityBadge: "100% Пищевая безопасность и гарантия",
    },
    en: {
      title: "Order Checkout",
      subtitle: "Enter details and confirm your order",
      successTitle: "Order Received!",
      successSubtitle: (id: string) => `Order ID: ${id}`,
      sectionCustomer: "1. Customer Information",
      nameLabel: "Full Name / Company *",
      namePlaceholder: "e.g., Rashad Aliyev / Aura Cafe",
      phoneLabel: "Phone Number *",
      sectionDelivery: "2. Delivery & Pickup",
      deliveryOpt: "Delivery in Baku",
      deliverySub: "To your door within 24 hours",
      pickupOpt: "Pickup from Main Office",
      pickupSub: "Baku, Azadlig ave.",
      addressLabel: "Delivery Address *",
      addressPlaceholder: "Street, building, restaurant/cafe or landmark...",
      notesLabel: "Additional Notes or Logo Requirements",
      notesPlaceholder: "e.g., Urgent order / will send logo vector file...",
      totalLabel: "Estimated Total:",
      itemsCount: (n: number) => `${n.toLocaleString()} items`,
      freeDelivery: "Delivery: FREE",
      submitBtn: "Confirm & Send via WhatsApp",
      thankYou: "Thank you! Your order has been submitted",
      successDesc: (id: string) =>
        `Order code: ${id}. Our sales managers will contact you shortly or confirm via WhatsApp.`,
      homeBtn: "Return to Homepage",
      customer: "Customer:",
      phone: "Phone Number:",
      amount: "Estimated Total:",
      securityBadge: "100% Food Safety & Official Guarantee",
    },
  }[language as "az" | "en" | "ru"] || {
    title: "Sifarişin Rəsmiləşdirilməsi",
    subtitle: "Məlumatları daxil edin və təsdiqləyin",
    successTitle: "Sifariş Qəbul Olundu!",
    successSubtitle: (id: string) => `Sifariş kodu: ${id}`,
    sectionCustomer: "1. Müştəri Məlumatları",
    nameLabel: "Ad, Soyad / Şirkət Adı *",
    namePlaceholder: "Məsələn: Rəşad Əliyev / Aura Cafe",
    phoneLabel: "Əlaqə Telefonu *",
    sectionDelivery: "2. Təhvil və Çatdırılma",
    deliveryOpt: "Bakı daxili çatdırılma",
    deliverySub: "24 saat ərzində ünvana",
    pickupOpt: "Baş ofisdən təhvil alma",
    pickupSub: "Bakı şəhəri, Azadlıq pr.",
    addressLabel: "Çatdırılma Ünvanı *",
    addressPlaceholder: "Küçə, bina, restoran/kafe adı və ya yaxınlıqdakı oriyentir...",
    notesLabel: "Əlavə Qeydlər və ya Loqo Barədə Məlumat",
    notesPlaceholder: "Məsələn: Təcili sifarişdir / Loqo çapı üçün faylı göndərəcəm...",
    totalLabel: "Yekun təxmini məbləğ:",
    itemsCount: (n: number) => `${n.toLocaleString()} ədəd məhsul`,
    freeDelivery: "Çatdırılma: PULSUZ",
    submitBtn: "Sifarişi Təsdiqlə və Göndər",
    thankYou: "Təşəkkür edirik! Sifarişiniz uğurla göndərildi",
    successDesc: (id: string) =>
      `Sifariş kodunuz: ${id}. Satış menecerlərimiz qısa zamanda sizinlə əlaqə saxlayacaq və ya WhatsApp vasitəsilə təsdiqləmə göndərəcəkdir.`,
    homeBtn: "Ana səhifəyə qayıt",
    customer: "Müştəri:",
    phone: "Əlaqə nömrəsi:",
    amount: "Təxmini yekun məbləğ:",
    securityBadge: "100% Qida Təhlükəsizliyi və Zəmanət",
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const generatedId = `SPK-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(generatedId);
    setIsSuccess(true);

    // Save to user orders history & Supabase
    addOrder({
      orderCode: generatedId,
      customerName: name,
      customerPhone: phone,
      shippingAddress: address || (deliveryMethod === "pickup" ? "Fabrikdən təhvil" : "-"),
      deliveryMethod,
      paymentMethod: "Nağd / Köçürmə (Qaimə-faktura)",
      notes,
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
    <div
      className="fixed inset-0 z-[101] overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-[13px] sm:p-[21px]"
      onClick={handleClose}
    >
      {/* 
        Modal Container:
        Golden Ratio & Fibonacci Rhythm:
        - Max-width: 610px (Fibonacci F15)
        - Max-height: 89vh (Fibonacci F11)
        - Border radius: 21px (mobile) / 34px (tablet/desktop)
        - Border: 2px solid #E5A83B
      */}
      <div
        className="bg-white rounded-[21px] sm:rounded-[34px] w-full max-w-[610px] shadow-2xl border-2 border-[#E5A83B] flex flex-col overflow-hidden my-auto max-h-[89vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (Fibonacci: px-[21px] sm:px-[34px], py-[13px] sm:py-[21px]) */}
        <div className="px-[21px] sm:px-[34px] py-[13px] sm:py-[21px] border-b border-[#EAE2D5] bg-[#FAF8F5] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-[13px] min-w-0">
            <div className="w-[42px] h-[42px] rounded-[13px] bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center font-bold shrink-0 shadow-xs">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[18px] sm:text-[21px] font-black text-[#2B3A4E] leading-tight truncate">
                {isSuccess ? t.successTitle : t.title}
              </h3>
              <p className="text-[13px] font-medium text-[#5A6E82] truncate mt-0.5">
                {isSuccess ? t.successSubtitle(orderId) : t.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-[8px] rounded-[8px] text-[#8A9BA8] hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer shrink-0"
            aria-label="Bağla"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Scrollable */}
        {isSuccess ? (
          <div className="flex-1 overflow-y-auto p-[21px] sm:p-[34px] text-center space-y-[21px]">
            <div className="w-[68px] h-[68px] rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-[34px] h-[34px]" />
            </div>

            <div className="space-y-[8px]">
              <h4 className="text-[21px] sm:text-[26px] font-black text-[#2B3A4E] leading-tight">
                {t.thankYou}
              </h4>
              <p className="text-[13px] text-[#5A6E82] max-w-md mx-auto leading-relaxed">
                {t.successDesc(orderId)}
              </p>
            </div>

            <div className="p-[21px] rounded-[21px] bg-[#FAF8F5] border border-[#EAE2D5] text-left text-[13px] space-y-[8px] max-w-md mx-auto shadow-xs">
              <div className="flex justify-between font-medium text-[#5A6E82]">
                <span>{t.customer}</span>
                <span className="font-bold text-[#2B3A4E]">{name}</span>
              </div>
              <div className="flex justify-between font-medium text-[#5A6E82]">
                <span>{t.phone}</span>
                <span className="font-bold text-[#2B3A4E]">{phone}</span>
              </div>
              <div className="pt-[8px] border-t border-[#EAE2D5] flex justify-between font-medium text-[#5A6E82] items-baseline">
                <span>{t.amount}</span>
                <span className="text-[18px] font-black text-[#2B3A4E]">
                  ~ {totalAmount.toFixed(2)} <span className="text-[13px] text-[#E5A83B]">AZN</span>
                </span>
              </div>
            </div>

            <div className="pt-[8px] flex items-center justify-center">
              <button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto h-[50px] px-[34px] rounded-[13px] bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-[14px] font-extrabold transition-all cursor-pointer shadow-md active:scale-[0.99]"
              >
                {t.homeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitOrder}
            className="flex-1 overflow-y-auto p-[21px] sm:p-[34px] space-y-[21px]"
          >
            {/* 1. Customer Information */}
            <div className="space-y-[13px]">
              <h4 className="text-[13px] font-black text-[#2B3A4E] uppercase tracking-wider flex items-center gap-[8px]">
                <span className="w-[5px] h-[13px] bg-[#E5A83B] rounded-full inline-block" />
                <span>{t.sectionCustomer}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[13px]">
                <div>
                  <label className="block text-[13px] font-bold text-[#2B3A4E] mb-[8px]">
                    {t.nameLabel}
                  </label>
                  <div className="relative">
                    <User className="absolute left-[13px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#8A9BA8]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full pl-[42px] pr-[16px] py-[13px] rounded-[13px] bg-[#FAF8F5] border border-[#EAE2D5] text-[13px] sm:text-[14px] font-medium text-[#2B3A4E] placeholder:text-[#8A9BA8] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:border-transparent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#2B3A4E] mb-[8px]">
                    {t.phoneLabel}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-[13px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#8A9BA8]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+994 50 000 00 00"
                      className="w-full pl-[42px] pr-[16px] py-[13px] rounded-[13px] bg-[#FAF8F5] border border-[#EAE2D5] text-[13px] sm:text-[14px] font-medium text-[#2B3A4E] placeholder:text-[#8A9BA8] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:border-transparent focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Delivery Method */}
            <div className="space-y-[13px]">
              <h4 className="text-[13px] font-black text-[#2B3A4E] uppercase tracking-wider flex items-center gap-[8px]">
                <span className="w-[5px] h-[13px] bg-[#E5A83B] rounded-full inline-block" />
                <span>{t.sectionDelivery}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[13px]">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-[13px] sm:p-[16px] rounded-[13px] border-2 text-left transition-all cursor-pointer ${
                    deliveryMethod === "delivery"
                      ? "border-[#E5A83B] bg-[#FAF3E3] text-[#2B3A4E] shadow-xs"
                      : "border-[#EAE2D5] bg-[#FAF8F5] text-[#5A6E82] hover:border-[#D5DCE4]"
                  }`}
                >
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#2B3A4E]">
                    {t.deliveryOpt}
                  </div>
                  <div className="text-[11px] text-[#5A6E82] mt-[5px]">
                    {t.deliverySub}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-[13px] sm:p-[16px] rounded-[13px] border-2 text-left transition-all cursor-pointer ${
                    deliveryMethod === "pickup"
                      ? "border-[#E5A83B] bg-[#FAF3E3] text-[#2B3A4E] shadow-xs"
                      : "border-[#EAE2D5] bg-[#FAF8F5] text-[#5A6E82] hover:border-[#D5DCE4]"
                  }`}
                >
                  <div className="text-[13px] sm:text-[14px] font-extrabold text-[#2B3A4E]">
                    {t.pickupOpt}
                  </div>
                  <div className="text-[11px] text-[#5A6E82] mt-[5px]">
                    {t.pickupSub}
                  </div>
                </button>
              </div>

              {deliveryMethod === "delivery" && (
                <div>
                  <label className="block text-[13px] font-bold text-[#2B3A4E] mb-[8px]">
                    {t.addressLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-[13px] top-[14px] w-[18px] h-[18px] text-[#8A9BA8]" />
                    <textarea
                      rows={2}
                      required={deliveryMethod === "delivery"}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.addressPlaceholder}
                      className="w-full pl-[42px] pr-[16px] py-[13px] rounded-[13px] bg-[#FAF8F5] border border-[#EAE2D5] text-[13px] sm:text-[14px] font-medium text-[#2B3A4E] placeholder:text-[#8A9BA8] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:border-transparent focus:bg-white transition-all resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="space-y-[8px]">
              <label className="block text-[13px] font-bold text-[#2B3A4E]">
                {t.notesLabel}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.notesPlaceholder}
                className="w-full px-[16px] py-[13px] rounded-[13px] bg-[#FAF8F5] border border-[#EAE2D5] text-[13px] sm:text-[14px] font-medium text-[#2B3A4E] placeholder:text-[#8A9BA8] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:border-transparent focus:bg-white transition-all resize-none"
              />
            </div>

            {/* Total breakdown (Fibonacci: p-[16px] sm:p-[21px], rounded-[21px]) */}
            <div className="p-[16px] sm:p-[21px] rounded-[21px] bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between shadow-xs">
              <div>
                <span className="text-[13px] text-[#5A6E82] font-semibold">
                  {t.totalLabel}
                </span>
                <div className="text-[21px] sm:text-[26px] font-black text-[#2B3A4E] mt-[3px]">
                  ~ {totalAmount.toFixed(2)}{" "}
                  <span className="text-[13px] text-[#E5A83B] font-extrabold ml-0.5">
                    AZN
                  </span>
                </div>
              </div>

              <div className="text-right text-[13px]">
                <div className="text-[#5A6E82] font-semibold">
                  {t.itemsCount(totalItems)}
                </div>
                <div className="text-emerald-600 font-extrabold mt-[3px]">
                  {t.freeDelivery}
                </div>
              </div>
            </div>

            {/* Submit Button (Fibonacci: h-[55px], rounded-[13px], text-[16px]) */}
            <div className="space-y-[8px]">
              <button
                type="submit"
                className="w-full h-[55px] inline-flex items-center justify-center gap-[8px] bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-[16px] px-[21px] rounded-[13px] shadow-lg transition-all cursor-pointer active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-[21px] h-[21px] fill-current" />
                <span>{t.submitBtn}</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#8A9BA8] pt-[3px]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.securityBadge}</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
