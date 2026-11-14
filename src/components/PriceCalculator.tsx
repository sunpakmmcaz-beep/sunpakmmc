"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { Calculator, Check, Info, ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ProductRate {
  id: string;
  name: Record<string, string>;
  basePrice: number; // in AZN per unit
  logoPricePerColor: number; // in AZN per unit
  minQty: number;
}

const RATES: ProductRate[] = [
  {
    id: "cup-single",
    name: {
      az: "Birqatlı Kofe Stəkanı (8/12/16 oz)",
      en: "Single Wall Coffee Cup (8/12/16 oz)",
      ru: "Однослойный стакан для кофе (8/12/16 oz)",
    },
    basePrice: 0.065,
    logoPricePerColor: 0.012,
    minQty: 1000,
  },
  {
    id: "cup-double",
    name: {
      az: "İkiqatlı (Double Wall) Termo Stəkan",
      en: "Double Wall Insulated Cup",
      ru: "Двухслойный термостакан (Double Wall)",
    },
    basePrice: 0.11,
    logoPricePerColor: 0.015,
    minQty: 1000,
  },
  {
    id: "box-pizza",
    name: {
      az: "Mikroqofro Pizza Qutusu (30-33 sm)",
      en: "Corrugated Pizza Box (30-33 cm)",
      ru: "Коробка для пиццы микрогофра (30-33 см)",
    },
    basePrice: 0.38,
    logoPricePerColor: 0.035,
    minQty: 500,
  },
  {
    id: "box-burger",
    name: {
      az: "Yağadavamlı Kraft Burger Qutusu",
      en: "Grease-Resistant Kraft Burger Box",
      ru: "Крафт-коробка для бургера (жиростойкая)",
    },
    basePrice: 0.16,
    logoPricePerColor: 0.018,
    minQty: 1000,
  },
  {
    id: "bag-kraft",
    name: {
      az: "Burulmuş Qulplu Kraft Çanta",
      en: "Twisted-Handle Kraft Bag",
      ru: "Крафт-пакет с кручеными ручками",
    },
    basePrice: 0.28,
    logoPricePerColor: 0.04,
    minQty: 500,
  },
  {
    id: "cup-pet",
    name: {
      az: "Şəffaf PET Kokteyl Stəkanı + Qapaq",
      en: "Clear PET Cup + Dome Lid",
      ru: "Прозрачный ПЭТ стакан + купольная крышка",
    },
    basePrice: 0.12,
    logoPricePerColor: 0.02,
    minQty: 1000,
  },
];

export function PriceCalculator() {
  const { language } = useLanguage();
  const { content } = useSiteData();
  const [selectedProduct, setSelectedProduct] = useState<string>("cup-single");
  const [quantity, setQuantity] = useState<number>(3000);
  const [colorsCount, setColorsCount] = useState<number>(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const titles = {
    az: {
      badge: "ONLAYN QİYMƏT KALKULYATORU",
      calcTitle: "Kalkulyasiya",
      title: "Təxmini İstehsal Xərcini Hesablayın",
      subtitle:
        "Məhsulu, tirajı və loqolu/loqosuz çap seçimini qeyd edərək anlıq təxmini qiyməti hesablayın.",
      productLabel: "Məhsul növü",
      quantityLabel: "Tiraj / Miqdar (ədəd)",
      printTypeLabel: "Çap və Loqo seçimi",
      plain: "Loqosuz (Sadə)",
      oneColor: "1 Rəng Loqo",
      twoColor: "2 Rəng Loqo",
      cmyk: "Tam Rəngli (CMYK)",
      selectedPlainBadge: "Loqosuz (Sadə)",
      selectedLogoBadge: "Loqo çapı ilə",
      unitPriceLabel: "1 ədəd üçün təxmini qiymət:",
      totalLabel: "Yekun təxmini məbləğ:",
      discountBadge: "Böyük tiraj endirimi tətbiq edildi",
      note: "Göstərilən qiymətlər təqribi xarakter daşıyır. Yekun qiymət loqotipin örtük sahəsi, karton sıxlığı və sifariş tarixinə əsasən dəqiqləşdirilir.",
      orderWhatsappBtn: "WhatsApp ilə təsdiqlə",
      azn: "AZN",
      pcs: "ədəd",
    },
    en: {
      badge: "ONLINE COST CALCULATOR",
      calcTitle: "Calculation",
      title: "Estimate Your Production Costs Instantly",
      subtitle:
        "Select your packaging product, volume, and choose with or without custom logo printing.",
      productLabel: "Packaging Product",
      quantityLabel: "Order Volume (units)",
      printTypeLabel: "Logo & Printing Option",
      plain: "Plain (No Logo)",
      oneColor: "1-Color Logo",
      twoColor: "2-Color Logo",
      cmyk: "Full-Color (CMYK)",
      selectedPlainBadge: "Plain (No Logo)",
      selectedLogoBadge: "With Custom Logo",
      unitPriceLabel: "Estimated price per unit:",
      totalLabel: "Estimated total:",
      discountBadge: "Bulk volume discount applied",
      note: "Estimates are for planning purposes. Final quote will be confirmed by sales based on artwork ink coverage and exact paper weight.",
      orderWhatsappBtn: "Confirm on WhatsApp",
      azn: "AZN",
      pcs: "pcs",
    },
    ru: {
      badge: "ОНЛАЙН КАЛЬКУЛЯТОР СТОИМОСТИ",
      calcTitle: "Калькуляция",
      title: "Рассчитайте ориентировочную стоимость тиража",
      subtitle:
        "Выберите вид упаковки, тираж и вариант с печатью логотипа или без нее для моментального расчета.",
      productLabel: "Вид упаковки",
      quantityLabel: "Тираж (шт.)",
      printTypeLabel: "Печать логотипа",
      plain: "Без печати",
      oneColor: "1 цвет логотипа",
      twoColor: "2 цвета логотипа",
      cmyk: "Полноцвет (CMYK)",
      selectedPlainBadge: "Без печати",
      selectedLogoBadge: "С лого",
      unitPriceLabel: "Ориентировочная цена за шт.:",
      totalLabel: "Итоговая сумма:",
      discountBadge: "Учтена скидка за крупный тираж",
      note: "Расчет является ориентировочным. Точная стоимость утверждается менеджером после проверки площади заливки макета и плотности картона.",
      orderWhatsappBtn: "Подтвердить в WhatsApp",
      azn: "AZN",
      pcs: "шт.",
    },
  }[language];

  const currentRate = RATES.find((r) => r.id === selectedProduct) || RATES[0];

  // Bulk discount curve
  let discount = 1.0;
  if (quantity >= 10000) discount = 0.88;
  else if (quantity >= 5000) discount = 0.93;
  else if (quantity >= 3000) discount = 0.97;

  const logoCost = colorsCount * currentRate.logoPricePerColor;
  const rawUnitPrice = (currentRate.basePrice + logoCost) * discount;
  const unitPriceFormatted = rawUnitPrice.toFixed(3);
  const totalPriceFormatted = (rawUnitPrice * quantity).toFixed(2);

  const handleSelectProduct = (rateId: string) => {
    setSelectedProduct(rateId);
    setIsDropdownOpen(false);
    const found = RATES.find((r) => r.id === rateId);
    if (found && quantity < found.minQty) {
      setQuantity(found.minQty);
    }
  };

  const handleWhatsappSubmit = () => {
    const productName = currentRate.name[language] || currentRate.name.az;
    const printDesc =
      colorsCount === 0
        ? titles.plain
        : colorsCount === 1
        ? titles.oneColor
        : colorsCount === 2
        ? titles.twoColor
        : titles.cmyk;

    const message = [
      `Salam SUNPAK MMC! Saytdakı kalkulyatordan hesablama apardım:`,
      `• Məhsul: ${productName}`,
      `• Miqdar: ${quantity.toLocaleString()} ${titles.pcs}`,
      `• Çap növü: ${printDesc}`,
      `• Təxmini vahid qiyməti: ${unitPriceFormatted} ${titles.azn}`,
      `• Təxmini yekun məbləğ: ${totalPriceFormatted} ${titles.azn}`,
      `Zəhmət olmasa bu sifariş üzrə rəsmi qiymət təklifini təsdiqləyin.`,
    ].join("\n");

    const whatsappNum = content.contacts?.whatsappNumber || "994507951787";

    window.open(
      `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="calculator" className="section-phi bg-gradient-to-b from-[#F3EBDD] to-[#FAF8F5] border-b border-[#EAE2D5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading (Divine Proportion typography & Fibonacci spacing) */}
        <ScrollReveal direction="up" distance={21}>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-[34px] lg:mb-[55px]">
            <span className="inline-flex items-center gap-1.5 px-[13px] py-[5px] rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-extrabold tracking-wider uppercase">
              <Calculator className="w-3.5 h-3.5 text-[#E5A83B]" />
              {titles.badge}
            </span>
            <h2 className="section-title-phi font-extrabold text-[#2B3A4E] tracking-tight">
              {titles.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
              {titles.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Main Calculator Card: Golden Split (61.8% controls, 38.2% result) */}
        <ScrollReveal delay={150} direction="up" distance={34}>
          <div className="bg-white rounded-[21px] p-[21px] sm:p-[34px] border-2 border-[#EAE2D5] shadow-xl golden-grid gap-[21px] lg:gap-[34px] items-stretch">
            {/* Controls Column (Golden Section Major: 61.8%) */}
            <div className="space-y-[21px]">
              {/* 1. Custom Styled Product Select Dropdown in Sunpak Theme */}
              <div className="relative" ref={dropdownRef}>
                <label className="block text-sm sm:text-sm font-black uppercase tracking-wider text-[#2B3A4E] mb-2.5 sm:mb-2">
                  1. {titles.productLabel}
                </label>

                {/* Trigger Button */}
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full px-4.5 py-3.5 rounded-xl bg-[#FAF8F5] border-2 text-left flex items-center justify-between transition-all cursor-pointer shadow-xs ${
                    isDropdownOpen
                      ? "border-[#E5A83B] ring-2 ring-[#E5A83B]/20 bg-white"
                      : "border-[#EAE2D5] hover:border-[#E5A83B]"
                  }`}
                >
                  <span className="text-base sm:text-base font-black text-[#2B3A4E]">
                    {currentRate.name[language] || currentRate.name.az}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg bg-white border border-[#EAE2D5] flex items-center justify-center text-[#2B3A4E] transition-transform duration-200 shadow-2xs ${
                      isDropdownOpen ? "rotate-180 bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E]" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Custom Animated Popup Menu in Sunpak Theme */}
                {isDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white border-2 border-[#E5A83B] rounded-2xl shadow-2xl p-2 space-y-1 overflow-hidden backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-150">
                    {RATES.map((rate) => {
                      const isSelected = rate.id === selectedProduct;
                      return (
                        <button
                          key={rate.id}
                          type="button"
                          onClick={() => handleSelectProduct(rate.id)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-base sm:text-sm font-extrabold flex items-center justify-between transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#2B3A4E] text-[#E5A83B] shadow-sm"
                              : "text-[#2B3A4E] hover:bg-[#FAF3E3] hover:text-[#C88D25]"
                          }`}
                        >
                          <span>{rate.name[language] || rate.name.az}</span>
                          {isSelected && (
                            <div className="w-5 h-5 rounded-full bg-[#E5A83B] text-[#1E2B3A] flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2. Quantity Slider & Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm sm:text-sm font-black uppercase tracking-wider text-[#2B3A4E]">
                    2. {titles.quantityLabel}
                  </label>
                  <span className="text-base sm:text-sm font-black text-[#C88D25] bg-[#FAF3E3] px-3.5 py-1.5 sm:py-1 rounded-xl border border-[#E5A83B]/40 shadow-2xs">
                    {quantity.toLocaleString()} {titles.pcs}
                  </span>
                </div>
                <input
                  type="range"
                  min={currentRate.minQty}
                  max={20000}
                  step={500}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#FAF8F5] rounded-xl appearance-none cursor-pointer accent-[#E5A83B] border border-[#EAE2D5]"
                />
                <div className="flex justify-between text-xs sm:text-xs text-slate-600 font-black pt-1 sm:pt-0.5">
                  <span>Min: {currentRate.minQty}</span>
                  <span>5,000</span>
                  <span>10,000</span>
                  <span>20,000+</span>
                </div>
              </div>

              {/* 3. Branding / Logo Option (With and Without Logo) */}
              <div>
                <label className="block text-sm sm:text-sm font-black uppercase tracking-wider text-[#2B3A4E] mb-2.5 sm:mb-2">
                  3. {titles.printTypeLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                  {[
                    { value: 0, label: titles.plain },
                    { value: 1, label: titles.oneColor },
                    { value: 2, label: titles.twoColor },
                    { value: 3, label: titles.cmyk },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setColorsCount(opt.value)}
                      className={`py-3 px-2 rounded-xl text-sm sm:text-sm font-black transition-all border-2 cursor-pointer flex items-center justify-center text-center min-h-[52px] sm:min-h-[48px] shadow-2xs active:scale-95 ${
                        colorsCount === opt.value
                          ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-sm scale-[1.02]"
                          : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B] hover:bg-[#FAF3E3]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result Summary Box (Golden Section Minor: 38.2%) */}
            <div className="bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] text-white rounded-[21px] p-[21px] sm:p-[26px] flex flex-col justify-between space-y-[21px] shadow-xl border-2 border-[#E5A83B]">
              <div className="space-y-4">
                {/* Header: Kalkulyasiya heading on top, badges below with clean margins */}
                <div className="pb-3.5 border-b border-white/15">
                  <div className="text-sm sm:text-base font-black text-[#E5A83B] uppercase tracking-wider">
                    {titles.calcTitle}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-2.5">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                        colorsCount === 0
                          ? "bg-white/10 text-slate-200 border-white/20"
                          : "bg-[#E5A83B]/20 text-[#E5A83B] border-[#E5A83B]/40"
                      }`}
                    >
                      {colorsCount === 0 ? titles.selectedPlainBadge : titles.selectedLogoBadge}
                    </span>
                    {quantity >= 5000 && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                        <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                        <span>{titles.discountBadge}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Price per unit */}
                <div>
                  <div className="text-sm sm:text-xs text-slate-200 font-bold">
                    {titles.unitPriceLabel}
                  </div>
                  <div className="text-2xl font-black text-[#E5A83B] tracking-tight mt-0.5">
                    ~ {unitPriceFormatted} {titles.azn}
                    <span className="text-sm sm:text-xs font-semibold text-slate-200 ml-1.5">
                      / {titles.pcs}
                    </span>
                  </div>
                </div>

                {/* Total Price */}
                <div className="pt-2.5 border-t border-white/10">
                  <div className="text-sm sm:text-xs text-slate-200 font-bold">
                    {titles.totalLabel}
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-0.5">
                    ~ {totalPriceFormatted} {titles.azn}
                  </div>
                </div>

                {/* Disclaimer note */}
                <div className="flex items-start gap-2.5 text-sm sm:text-xs text-slate-200 leading-relaxed bg-white/5 p-3.5 sm:p-3 rounded-xl border border-white/10">
                  <Info className="w-4.5 h-4.5 sm:w-4 sm:h-4 shrink-0 text-[#E5A83B] mt-0.5" />
                  <span>{titles.note}</span>
                </div>
              </div>

              {/* Action CTA */}
              <button
                type="button"
                onClick={handleWhatsappSubmit}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-sm sm:text-sm py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.99] group/btn text-center"
              >
                <WhatsAppIcon className="w-4.5 h-4.5 fill-current shrink-0" />
                <span className="whitespace-nowrap">{titles.orderWhatsappBtn}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
