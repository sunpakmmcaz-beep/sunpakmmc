"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import {
  ProductItem,
  getProductCode,
  getProductPrice,
  getProductUnitLabel,
  formatPriceAZN,
} from "@/data/products";
import { Calculator, Check, Info, ChevronDown, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PriceCalculator() {
  const { language } = useLanguage();
  const { products, content } = useSiteData();

  const [selectedProductId, setSelectedProductId] = useState<string>(
    products[0]?.id || "stekan-12-oz-double-kraft"
  );
  const currentProduct: ProductItem | undefined = useMemo(
    () => products.find((p) => p.id === selectedProductId) || products[0],
    [products, selectedProductId]
  );

  const [selectedSize, setSelectedSize] = useState<string>(
    currentProduct?.sizes?.[0] || ""
  );
  const [quantity, setQuantity] = useState<number>(
    currentProduct?.minOrder || 500
  );
  const [colorsCount, setColorsCount] = useState<number>(
    currentProduct?.priceIncludesLogo ? 1 : 0
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [calcSearch, setCalcSearch] = useState("");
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

  // Keep selectedSize valid if product changes
  useEffect(() => {
    if (!currentProduct) return;
    if (!currentProduct.sizes.includes(selectedSize)) {
      setSelectedSize(currentProduct.sizes[0] || "");
    }
  }, [currentProduct, selectedSize]);

  const titles = {
    az: {
      badge: "ONLAYN QİYMƏT KALKULYATORU",
      calcTitle: "Kalkulyasiya",
      title: "Təxmini İstehsal Xərcini Hesablayın",
      subtitle:
        "Kataloqumuzdakı real məhsulu, ölçünü və tirajı seçərək anlıq təxmini qiyməti hesablayın.",
      productLabel: "Məhsul növü",
      sizeLabel: "Ölçü / Variant",
      quantityLabel: "Tiraj / Miqdar",
      printTypeLabel: "Çap və Loqo seçimi",
      plain: "Loqosuz (Sadə)",
      oneColor: "1 Rəng Loqo",
      twoColor: "2 Rəng Loqo",
      cmyk: "Tam Rəngli (CMYK)",
      selectedPlainBadge: "Loqosuz (Sadə)",
      selectedLogoBadge: "Loqo çapı ilə",
      logoIncludedHint: "Bu məhsulun qiymətinə fərdi loqo çapı artıq daxildir.",
      unitPriceLabel: "Vahid qiymət:",
      totalLabel: "Yekun təxmini məbləğ:",
      discountBadge: "Böyük tiraj endirimi tətbiq edildi",
      note:
        content.calculator?.note?.az ||
        "Göstərilən qiymətlər təqribi xarakter daşıyır. Yekun qiymət loqotipin örtük sahəsi, karton sıxlığı və sifariş tarixinə əsasən dəqiqləşdirilir.",
      orderWhatsappBtn: "WhatsApp ilə təsdiqlə",
      azn: "AZN",
    },
    en: {
      badge: "ONLINE COST CALCULATOR",
      calcTitle: "Calculation",
      title: "Estimate Your Production Costs Instantly",
      subtitle:
        "Select any real product from our catalog, choose its size and volume for an instant quote.",
      productLabel: "Packaging Product",
      sizeLabel: "Size / Variant",
      quantityLabel: "Order Volume",
      printTypeLabel: "Logo & Printing Option",
      plain: "Plain (No Logo)",
      oneColor: "1-Color Logo",
      twoColor: "2-Color Logo",
      cmyk: "Full-Color (CMYK)",
      selectedPlainBadge: "Plain (No Logo)",
      selectedLogoBadge: "With Custom Logo",
      logoIncludedHint: "Custom logo printing is already included in this product's listed price.",
      unitPriceLabel: "Estimated unit price:",
      totalLabel: "Estimated total:",
      discountBadge: "Bulk volume discount applied",
      note:
        content.calculator?.note?.en ||
        "Estimates are for planning purposes. Final quote will be confirmed by sales based on artwork ink coverage and exact paper weight.",
      orderWhatsappBtn: "Confirm on WhatsApp",
      azn: "AZN",
    },
    ru: {
      badge: "ОНЛАЙН КАЛЬКУЛЯТОР СТОИМОСТИ",
      calcTitle: "Калькуляция",
      title: "Рассчитайте ориентировочную стоимость тиража",
      subtitle:
        "Выберите любой реальный товар из нашего каталога, размер и тираж для моментального расчета.",
      productLabel: "Товар из каталога",
      sizeLabel: "Размер / Вариант",
      quantityLabel: "Тираж / Количество",
      printTypeLabel: "Печать логотипа",
      plain: "Без печати",
      oneColor: "1 цвет логотипа",
      twoColor: "2 цвета логотипа",
      cmyk: "Полноцвет (CMYK)",
      selectedPlainBadge: "Без печати",
      selectedLogoBadge: "С логотипом",
      logoIncludedHint: "Печать вашего логотипа уже включена в стоимость этого товара.",
      unitPriceLabel: "Цена за единицу:",
      totalLabel: "Итоговая сумма:",
      discountBadge: "Учтена скидка за крупный тираж",
      note:
        content.calculator?.note?.ru ||
        "Расчет является ориентировочным. Точная стоимость утверждается менеджером после проверки площади заливки макета и плотности картона.",
      orderWhatsappBtn: "Подтвердить в WhatsApp",
      azn: "AZN",
    },
  }[language];

  if (!currentProduct) return null;

  const activeSize = currentProduct.sizes.includes(selectedSize)
    ? selectedSize
    : currentProduct.sizes[0] || "";
  const activeCode = getProductCode(currentProduct, activeSize);
  const basePrice = getProductPrice(currentProduct, activeSize);
  const unitLabel = getProductUnitLabel(currentProduct, activeSize, language);

  const minQty = Math.max(1, currentProduct.minOrder || 100);
  const maxQty = minQty <= 20 ? 500 : minQty <= 300 ? 10000 : 20000;
  const stepQty = minQty <= 20 ? 1 : minQty <= 300 ? 50 : 100;

  // Bulk discount curve
  let discount = 1.0;
  if (quantity >= 10000) discount = 0.88;
  else if (quantity >= 5000) discount = 0.93;
  else if (quantity >= 3000) discount = 0.97;

  const printOptions =
    content.calculator?.printOptions && content.calculator.printOptions.length >= 4
      ? content.calculator.printOptions
      : [
          { id: "no-logo", name: { az: titles.plain, en: titles.plain, ru: titles.plain }, surcharge: 0 },
          { id: "1-color", name: { az: titles.oneColor, en: titles.oneColor, ru: titles.oneColor }, surcharge: 0.018 },
          { id: "2-color", name: { az: titles.twoColor, en: titles.twoColor, ru: titles.twoColor }, surcharge: 0.026 },
          { id: "full-color", name: { az: titles.cmyk, en: titles.cmyk, ru: titles.cmyk }, surcharge: 0.04 },
        ];

  const selectedPrintOpt = printOptions[colorsCount] || printOptions[0];
  const oneColorBaseSurcharge = Number(printOptions[1]?.surcharge || 0);

  // Logo surcharge calculation synced with Admin Calculator printOptions & product configuration
  let logoCost = 0;
  if (currentProduct.customLogo && selectedPrintOpt) {
    const rawSurcharge = Number(selectedPrintOpt.surcharge || 0);
    if (currentProduct.priceIncludesLogo) {
      logoCost = colorsCount <= 1 ? 0 : Math.max(0, rawSurcharge - oneColorBaseSurcharge);
    } else {
      logoCost = colorsCount === 0 ? 0 : rawSurcharge;
    }
  }

  const rawUnitPrice = (basePrice + logoCost) * discount;
  const unitPriceFormatted = formatPriceAZN(rawUnitPrice);
  const totalPriceFormatted = (rawUnitPrice * quantity).toFixed(2);

  const handleSelectProduct = (product: ProductItem) => {
    setSelectedProductId(product.id);
    setSelectedSize(product.sizes[0] || "");
    const nextMin = Math.max(1, product.minOrder || 100);
    setQuantity(nextMin);
    setColorsCount(product.priceIncludesLogo ? 1 : 0);
    setIsDropdownOpen(false);
  };

  const handleWhatsappSubmit = () => {
    const productName = currentProduct.title[language] || currentProduct.title.az;
    const printDesc = !currentProduct.customLogo
      ? titles.plain
      : selectedPrintOpt?.name?.[language] || selectedPrintOpt?.name?.az || titles.plain;

    const message = [
      `Salam SUNPAK MMC! Saytdakı kalkulyatordan hesablama apardım:`,
      `• Məhsul: ${productName}${activeSize ? ` (${activeSize})` : ""} [#${activeCode}]`,
      `• Miqdar: ${quantity.toLocaleString()} (${unitLabel})`,
      ...(currentProduct.customLogo ? [`• Çap növü: ${printDesc}`] : []),
      `• Təxmini vahid qiyməti: ${unitPriceFormatted} / ${unitLabel}`,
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
    <section
      id="calculator"
      className="section-phi bg-gradient-to-b from-[#F3EBDD] to-[#FAF8F5] border-b border-[#EAE2D5]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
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

        {/* Main Calculator Card: Golden Split */}
        <ScrollReveal delay={150} direction="up" distance={34}>
          <div className="bg-white rounded-[21px] p-[21px] sm:p-[34px] border-2 border-[#EAE2D5] shadow-xl golden-grid gap-[21px] lg:gap-[34px] items-stretch">
            {/* Controls Column */}
            <div className="space-y-[21px] min-w-0">
              {/* 1. Real Catalog Product Select Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <label className="block text-sm font-black uppercase tracking-wider text-[#2B3A4E] mb-2">
                  1. {titles.productLabel}
                </label>

                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full px-4 py-3.5 rounded-xl bg-[#FAF8F5] border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer shadow-xs ${
                    isDropdownOpen
                      ? "border-[#E5A83B] ring-2 ring-[#E5A83B]/20 bg-white"
                      : "border-[#EAE2D5] hover:border-[#E5A83B]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono font-bold bg-[#EAE2D5] text-[#1E2B3A] px-2 py-0.5 rounded shrink-0">
                      #{activeCode}
                    </span>
                    <span className="text-sm sm:text-base font-black text-[#2B3A4E] truncate">
                      {currentProduct.title[language] || currentProduct.title.az}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-lg bg-white border border-[#EAE2D5] flex items-center justify-center text-[#2B3A4E] transition-transform duration-200 shadow-2xs shrink-0 ${
                      isDropdownOpen
                        ? "rotate-180 bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E]"
                        : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Dropdown list of all real products */}
                {isDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white border-2 border-[#E5A83B] rounded-2xl shadow-2xl p-2 space-y-1.5 max-h-[340px] flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
                    <input
                      type="text"
                      value={calcSearch}
                      onChange={(e) => setCalcSearch(e.target.value)}
                      placeholder={
                        language === "az"
                          ? "Məhsul adı və ya kod ilə axtar..."
                          : language === "ru"
                          ? "Поиск по названию или коду..."
                          : "Search product or code..."
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] outline-none focus:border-[#E5A83B] shrink-0"
                    />
                    <div className="overflow-y-auto space-y-1 flex-1 pr-0.5">
                    {products
                      .filter((prod) => {
                        const q = calcSearch.toLowerCase().trim();
                        if (!q) return true;
                        return (
                          (prod.title[language] || prod.title.az).toLowerCase().includes(q) ||
                          prod.code.toLowerCase().includes(q)
                        );
                      })
                      .map((prod) => {
                      const isSelected = prod.id === currentProduct.id;
                      const prodTitle = prod.title[language] || prod.title.az;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => handleSelectProduct(prod)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-extrabold flex items-center justify-between gap-3 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#2B3A4E] text-[#E5A83B] shadow-sm"
                              : "text-[#2B3A4E] hover:bg-[#FAF3E3] hover:text-[#C88D25]"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                isSelected
                                  ? "bg-white/15 text-[#E5A83B]"
                                  : "bg-[#EAE2D5] text-[#1E2B3A]"
                              }`}
                            >
                              #{prod.code}
                            </span>
                            <span className="truncate">{prodTitle}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`text-xs font-black ${
                                isSelected ? "text-white" : "text-[#C88D25]"
                              }`}
                            >
                              {formatPriceAZN(prod.price)}
                            </span>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-[#E5A83B] text-[#1E2B3A] flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                    </div>
                  </div>
                )}

                {/* Real size/variant selector if product has multiple sizes */}
                {currentProduct.sizes.length > 1 && (
                  <div className="mt-3 pt-3 border-t border-[#F0EAE1] space-y-2">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#5A6E82]">
                      {titles.sizeLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentProduct.sizes.map((size) => {
                        const isSizeActive = size === activeSize;
                        const sizePrice = getProductPrice(currentProduct, size);
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border flex items-center gap-1.5 ${
                              isSizeActive
                                ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-xs"
                                : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B]"
                            }`}
                          >
                            <span>{size}</span>
                            <span
                              className={`text-[10px] font-bold ${
                                isSizeActive ? "text-white/80" : "text-[#8A9BA8]"
                              }`}
                            >
                              ({formatPriceAZN(sizePrice)})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Quantity Slider & Direct Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-sm font-black uppercase tracking-wider text-[#2B3A4E]">
                    2. {titles.quantityLabel}
                  </label>
                  <div className="flex items-center gap-1.5 bg-[#FAF3E3] px-3 py-1 rounded-xl border border-[#E5A83B]/40 shadow-2xs">
                    <input
                      type="number"
                      min={minQty}
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setQuantity(Number.isNaN(val) ? minQty : Math.max(1, val));
                      }}
                      className="w-16 text-right text-sm font-black text-[#C88D25] bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="text-xs font-extrabold text-[#2B3A4E]">
                      ({unitLabel})
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={minQty}
                  max={maxQty}
                  step={stepQty}
                  value={Math.min(Math.max(quantity, minQty), maxQty)}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#FAF8F5] rounded-xl appearance-none cursor-pointer accent-[#E5A83B] border border-[#EAE2D5]"
                />
                <div className="flex justify-between text-xs text-slate-600 font-black pt-0.5">
                  <span>Min: {minQty}</span>
                  <span>{Math.round(maxQty * 0.25).toLocaleString()}</span>
                  <span>{Math.round(maxQty * 0.5).toLocaleString()}</span>
                  <span>{maxQty.toLocaleString()}+</span>
                </div>
              </div>

              {/* 3. Branding / Logo Option (for customizable items) */}
              {currentProduct.customLogo && (
                <div>
                  <label className="block text-sm font-black uppercase tracking-wider text-[#2B3A4E] mb-2">
                    3. {titles.printTypeLabel}
                  </label>
                  {currentProduct.priceIncludesLogo && (
                    <div className="mb-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3E3] border border-[#E5A83B]/40 text-xs font-bold text-[#C88D25]">
                      <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                      <span>{titles.logoIncludedHint}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                    {printOptions.slice(0, 4).map((opt, idx) => (
                      <button
                        key={opt.id || idx}
                        type="button"
                        onClick={() => setColorsCount(idx)}
                        className={`py-3 px-2 rounded-xl text-sm font-black transition-all border-2 cursor-pointer flex items-center justify-center text-center min-h-[48px] shadow-2xs active:scale-95 ${
                          colorsCount === idx
                            ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-sm scale-[1.02]"
                            : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B] hover:bg-[#FAF3E3]"
                        }`}
                      >
                        {opt.name?.[language] || opt.name?.az}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Result Summary Box */}
            <div className="bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] text-white rounded-[21px] p-[21px] sm:p-[26px] flex flex-col justify-between space-y-[21px] shadow-xl border-2 border-[#E5A83B]">
              <div className="space-y-4">
                <div className="pb-3.5 border-b border-white/15">
                  <div className="text-sm sm:text-base font-black text-[#E5A83B] uppercase tracking-wider">
                    {titles.calcTitle}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-2.5">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                        !currentProduct.customLogo || colorsCount === 0
                          ? "bg-white/10 text-slate-200 border-white/20"
                          : "bg-[#E5A83B]/20 text-[#E5A83B] border-[#E5A83B]/40"
                      }`}
                    >
                      {!currentProduct.customLogo || colorsCount === 0
                        ? titles.selectedPlainBadge
                        : titles.selectedLogoBadge}
                    </span>
                    {quantity >= 3000 && (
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
                    ~ {unitPriceFormatted}
                    <span className="text-sm sm:text-xs font-semibold text-slate-200 ml-1.5">
                      / {unitLabel}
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
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.99] text-center"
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
