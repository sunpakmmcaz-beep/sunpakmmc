"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import {
  getAllCategoryEntry,
  resolveCategory,
  getLocalizedValue,
  CategoryIconName,
} from "@/data/categories";
import {
  Coffee,
  Box,
  ShoppingBag,
  CupSoda,
  Layers,
  LayoutGrid,
  ChevronRight,
  Search,
  Sparkles,
  Phone,
  Package,
} from "lucide-react";

export interface CategoryDetailViewProps {
  categorySlug: string;
}

const ICON_MAP: Record<CategoryIconName, React.ComponentType<{ className?: string }>> = {
  coffee: Coffee,
  box: Box,
  "shopping-bag": ShoppingBag,
  "cup-soda": CupSoda,
  layers: Layers,
  sparkles: Sparkles,
  package: Package,
  grid: LayoutGrid,
};

export function CategoryDetailView({ categorySlug }: CategoryDetailViewProps) {
  const { language } = useLanguage();
  const { products, categories, content } = useSiteData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<number>(24);

  useEffect(() => {
    setVisibleCount(24);
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const sub = params.get("sub") || "all";
    const q = params.get("q") || "";
    setSelectedSubcategory(sub);
    if (q) setSearchQuery(q);
  }, [categorySlug]);

  const allCategoriesTabs = useMemo(
    () => [getAllCategoryEntry(), ...categories],
    [categories]
  );

  const currentCategory = useMemo(
    () => resolveCategory(categorySlug, categories),
    [categorySlug, categories]
  );
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const activeSubcategories = currentCategory.subcategories || [];

  // Filter products by category, subcategory & search
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        currentCategory.id === "all" ||
        p.category === currentCategory.canonicalCategory;
      if (!matchesCategory) return false;

      if (selectedSubcategory !== "all" && p.subcategory !== selectedSubcategory) {
        return false;
      }

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        (p.title[language] || p.title.az).toLowerCase().includes(q) ||
        (p.description[language] || p.description.az).toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        (p.sizeCodes
          ? Object.values(p.sizeCodes).some((c) => c.toLowerCase().includes(q))
          : false) ||
        p.sizes.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [products, currentCategory, selectedSubcategory, searchQuery, language]);

  const IconComponent = ICON_MAP[currentCategory.iconName] || LayoutGrid;

  const tLocal = {
    az: {
      home: "Ana səhifə",
      categories: "Kateqoriyalar",
      searchPlaceholder: `${currentCategory.name.az} bölməsində axtar...`,
      itemsFound: (n: number) => `${n} məhsul tapıldı`,
      resetSearch: "Axtarışı sıfırla",
      noProducts: "Bu axtarış üzrə heç bir məhsul tapılmadı",
      noProductsDesc: "Zəhmət olmasa başqa axtarış sözü daxil edin və ya bütün çeşidlərə baxın.",
      b2bTitle: "Topdan Satış və Fərdi Loqo Çapı",
      b2bDesc: "Kafeniz və ya restoranınız üçün böyük tirajla sifariş etmək istəyirsiniz? Fabrikimiz sizə ən sərfəli topdan qiymətləri təklif edir.",
      whatsappOrder: "WhatsApp ilə Topdan Sifariş",
      callUs: "Zəng et",
      qualityBadge: "100% Qida Sertifikatlı İstehsal",
    },
    ru: {
      home: "Главная",
      categories: "Категории",
      searchPlaceholder: `Поиск в разделе ${currentCategory.name.ru}...`,
      itemsFound: (n: number) => `Найдено ${n} товаров`,
      resetSearch: "Сбросить поиск",
      noProducts: "По вашему запросу ничего не найдено",
      noProductsDesc: "Попробуйте изменить поисковый запрос или просмотрите все категории.",
      b2bTitle: "Оптовые Поставки и Печать Логотипа",
      b2bDesc: "Хотите заказать продукцию оптом со своим брендингом для кафе или ресторана? Наша фабрика предложит вам лучшие фабричные цены в Баку.",
      whatsappOrder: "Заказ оптом в WhatsApp",
      callUs: "Позвонить",
      qualityBadge: "100% Сертифицированное пищевое производство",
    },
    en: {
      home: "Home",
      categories: "Categories",
      searchPlaceholder: `Search in ${currentCategory.name.en}...`,
      itemsFound: (n: number) => `${n} products found`,
      resetSearch: "Reset search",
      noProducts: "No products found for this search",
      noProductsDesc: "Please try another keyword or browse all catalog categories.",
      b2bTitle: "Wholesale & Custom Logo Printing",
      b2bDesc: "Need large volume packaging for your cafe, restaurant or delivery brand? Our factory provides the best direct manufacturer rates.",
      whatsappOrder: "Order Wholesale via WhatsApp",
      callUs: "Call us",
      qualityBadge: "100% Food-Grade Certified Manufacturing",
    },
  }[language];

  const handleWhatsAppCategoryOrder = () => {
    const message = `Salam SUNPAK MMC! "${currentCategory.name.az}" kateqoriyasından məhsullar və topdan/loqolu sifariş barədə məlumat almaq istəyirəm.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* 1. Breadcrumbs (Golden Ratio / Fibonacci: px-[21px] sm:px-[34px], py-[13px]) */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white border-b border-[#EAE2D5] px-[21px] sm:px-[34px] py-[13px]"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-[8px] text-[13px] font-semibold text-[#5A6E82]">
          <Link
            href="/"
            className="hover:text-[#2B3A4E] transition-colors flex items-center gap-1.5"
          >
            <span>{tLocal.home}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A9BA8] shrink-0" />
          <Link
            href="/categories/all"
            className="hover:text-[#2B3A4E] transition-colors"
          >
            <span>{tLocal.categories}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A9BA8] shrink-0" />
          <span className="font-extrabold text-[#2B3A4E]">
            {currentCategory.name[language]}
          </span>
        </div>
      </nav>

      {/* Mobile-first flex container: Products appear BEFORE Category Hero & Switcher on mobile */}
      <div className="flex flex-col">
        {/* 2. Category Hero Section & Switcher Tabs (order-2 on mobile, order-1 on desktop) */}
        <section className="order-2 md:order-1 bg-gradient-to-b from-white to-[#FAF8F5] border-t md:border-t-0 md:border-b border-[#EAE2D5] px-[21px] sm:px-[34px] py-[34px] lg:py-[55px]">
          <div className="max-w-7xl mx-auto space-y-[21px]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-[21px]">
              {/* Left: Icon, Title, Description */}
              <div className="flex items-start gap-[21px] max-w-3xl">
                <div className="w-[55px] h-[55px] sm:w-[68px] sm:h-[68px] rounded-[21px] bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shrink-0 shadow-md">
                  <IconComponent className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>

                <div className="space-y-[8px]">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <span className="px-[13px] py-[3px] rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-[11px] font-extrabold uppercase tracking-wider">
                      {currentCategory.badge[language]}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-[10px] py-[3px] rounded-full">
                      {tLocal.qualityBadge}
                    </span>
                  </div>

                  <h1 className="text-[26px] sm:text-[34px] lg:text-[42px] font-black text-[#2B3A4E] leading-tight tracking-tight">
                    {currentCategory.name[language]}
                  </h1>

                  <p className="text-[14px] sm:text-[16px] text-[#5A6E82] leading-relaxed">
                    {currentCategory.description[language]}
                  </p>
                </div>
              </div>

              {/* Right: Quick WhatsApp Inquiry CTA Button */}
              <div className="shrink-0 flex items-center">
                <button
                  type="button"
                  onClick={handleWhatsAppCategoryOrder}
                  className="w-full sm:w-auto h-[50px] inline-flex items-center justify-center gap-[8px] bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-[14px] px-[21px] rounded-[13px] shadow-md transition-all cursor-pointer active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 fill-current" />
                  <span>{tLocal.whatsappOrder}</span>
                </button>
              </div>
            </div>

            {/* Category Switcher Tabs (Fibonacci rhythm, multi-row flex-wrap, no horizontal scroll) */}
            <div className="pt-[13px] border-t border-[#EAE2D5] space-y-3">
              <div className="flex flex-wrap items-center gap-[8px]">
                {allCategoriesTabs.map((cat) => {
                  const isActive = cat.id === currentCategory.id;
                  const CatIcon = ICON_MAP[cat.iconName] || LayoutGrid;
                  return (
                    <Link
                      key={cat.id}
                      href={cat.id === "all" ? "/categories/all" : `/categories/${cat.id}`}
                      className={`inline-flex items-center gap-[8px] px-[16px] h-[42px] rounded-[13px] text-[13px] font-extrabold whitespace-nowrap transition-all cursor-pointer border select-none shrink-0 ${
                        isActive
                          ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-sm scale-[1.02]"
                          : "bg-white text-[#2B3A4E] border-[#EAE2D5] hover:bg-[#FAF3E3] hover:border-[#E5A83B]"
                      }`}
                    >
                      <CatIcon className={`w-4 h-4 ${isActive ? "text-[#E5A83B]" : "text-[#C88D25]"}`} />
                      <span>{getLocalizedValue(cat.name, language)}</span>
                    </Link>
                  );
                })}
              </div>

              {activeSubcategories.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-[#F0EAE1]">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A9BA8]">
                    {language === "az"
                      ? "Alt bölmələr:"
                      : language === "ru"
                      ? "Подразделы:"
                      : "Subsections:"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSubcategory("all");
                      setVisibleCount(24);
                    }}
                    className={`pb-1 text-xs sm:text-[13px] border-b-2 transition-all cursor-pointer ${
                      selectedSubcategory === "all"
                        ? "border-[#C93B2B] text-[#1E2B3A] font-extrabold"
                        : "border-transparent text-[#5A6E82] hover:text-[#1E2B3A] font-semibold"
                    }`}
                  >
                    {language === "az" ? "Hamısı" : language === "ru" ? "Все" : "All"}
                  </button>
                  {activeSubcategories.map((sub) => {
                    const isSubActive = selectedSubcategory === sub.id;
                    const subCount = products.filter(
                      (p) =>
                        p.category === currentCategory.canonicalCategory &&
                        p.subcategory === sub.id
                    ).length;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => {
                          setSelectedSubcategory(sub.id);
                          setVisibleCount(24);
                        }}
                        className={`pb-1 text-xs sm:text-[13px] border-b-2 transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                          isSubActive
                            ? "border-[#C93B2B] text-[#1E2B3A] font-extrabold"
                            : "border-transparent text-[#5A6E82] hover:text-[#1E2B3A] font-semibold"
                        }`}
                      >
                        <span>{getLocalizedValue(sub.name, language)}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            isSubActive ? "text-[#C93B2B] font-extrabold" : "text-[#8A9BA8]"
                          }`}
                        >
                          ({subCount})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Product Catalog Grid Section (order-1 on mobile so products show first, order-2 on desktop) */}
        <section className="order-1 md:order-2 max-w-7xl w-full mx-auto px-[21px] sm:px-[34px] py-[21px] sm:py-[55px] space-y-[21px] sm:space-y-[34px]">
          {/* Compact Category Title Bar (mobile only, since Hero & Category Switcher sit below products on mobile) */}
          <div className="flex items-center justify-between gap-2 md:hidden">
            <span className="text-[20px] font-black text-[#2B3A4E] leading-tight">
              {currentCategory.name[language]}
            </span>
            <span className="px-[10px] py-[3px] rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
              {currentCategory.badge[language]}
            </span>
          </div>
        {/* Controls Bar: Search & Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[13px] bg-white p-[13px] sm:p-[16px] rounded-[21px] border border-[#EAE2D5] shadow-xs">
          <div className="text-[14px] font-bold text-[#2B3A4E] flex items-center gap-[8px]">
            <span className="w-[8px] h-[8px] rounded-full bg-[#1FA65D]" />
            <span>{tLocal.itemsFound(filteredProducts.length)}</span>
          </div>

          <div className="relative w-full sm:w-[320px]">
            <Search className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tLocal.searchPlaceholder}
              className="w-full pl-[38px] pr-[16px] py-[10px] text-[13px] font-medium bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#E5A83B] focus:ring-1 focus:ring-[#E5A83B] outline-none transition-all placeholder:text-[#8A9BA8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-[13px] top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#8A9BA8] hover:text-[#2B3A4E]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid (Fibonacci gap: gap-[13px] sm:gap-[21px]) */}
        {filteredProducts.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[13px] sm:gap-[21px]">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length > visibleCount && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="px-6 py-3 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-[#E5A83B] font-extrabold text-sm shadow-md transition-all cursor-pointer active:scale-[0.98]"
                >
                  {language === "az"
                    ? `Daha çox göstər (+${Math.min(24, filteredProducts.length - visibleCount)} / qalıb ${filteredProducts.length - visibleCount})`
                    : language === "ru"
                    ? `Показать ещё (+${Math.min(24, filteredProducts.length - visibleCount)} / осталось ${filteredProducts.length - visibleCount})`
                    : `Show More (+${Math.min(24, filteredProducts.length - visibleCount)} / ${filteredProducts.length - visibleCount} left)`}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-[#FAF3E3] border border-[#EAE2D5] text-[#2B3A4E] font-bold text-sm transition-all cursor-pointer"
                >
                  {language === "az"
                    ? `Hamısını göstər (${filteredProducts.length})`
                    : language === "ru"
                    ? `Показать все (${filteredProducts.length})`
                    : `Show All (${filteredProducts.length})`}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Empty state */
          <div className="text-center py-[55px] bg-white rounded-[21px] border border-[#EAE2D5] p-[21px] sm:p-[34px] space-y-[21px]">
            <div className="w-[68px] h-[68px] rounded-full bg-[#FAF3E3] text-[#C88D25] flex items-center justify-center mx-auto shadow-xs">
              <Package className="w-8 h-8" />
            </div>
            <div className="space-y-[8px]">
              <h3 className="text-[18px] sm:text-[21px] font-black text-[#2B3A4E]">
                {tLocal.noProducts}
              </h3>
              <p className="text-[13px] text-[#5A6E82] max-w-md mx-auto">
                {tLocal.noProductsDesc}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="h-[46px] px-[21px] rounded-[13px] bg-[#2B3A4E] text-[#E5A83B] font-extrabold text-[13px] hover:bg-[#1E2B3A] transition-all cursor-pointer shadow-xs"
              >
                {tLocal.resetSearch}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 4. Bottom B2B Consultation Banner (order-3 on both mobile & desktop) */}
      <section className="order-3 max-w-7xl w-full mx-auto px-[21px] sm:px-[34px] py-[21px] sm:pb-[55px]">
        <div className="bg-[#1E2B3A] text-white rounded-[21px] sm:rounded-[34px] p-[21px] sm:p-[34px] shadow-xl border-2 border-[#E5A83B] flex flex-col lg:flex-row items-center justify-between gap-[21px]">
          <div className="space-y-[8px] max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-[13px] py-[3px] rounded-full bg-[#FAF3E3]/15 text-[#E5A83B] border border-[#E5A83B]/30 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{tLocal.b2bTitle}</span>
            </div>
            <h2 className="text-[21px] sm:text-[26px] font-black text-white leading-tight">
              {currentCategory.name[language]} — Xüsusi Loqo Çapı və Fabrik Qiymətləri
            </h2>
            <p className="text-[13px] sm:text-[14px] text-slate-300 leading-relaxed">
              {tLocal.b2bDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-[13px] shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleWhatsAppCategoryOrder}
              className="w-full sm:w-auto h-[50px] inline-flex items-center justify-center gap-[8px] bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-[14px] px-[21px] rounded-[13px] shadow-lg transition-all cursor-pointer active:scale-[0.99]"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              <span>{tLocal.whatsappOrder}</span>
            </button>

            <a
              href={`tel:${(content.contacts?.phonePrimary || "+994507951787").replace(/\s+/g, "")}`}
              className="w-full sm:w-auto h-[50px] inline-flex items-center justify-center gap-[8px] bg-white/10 hover:bg-white/20 text-white font-bold text-[14px] px-[21px] rounded-[13px] transition-all cursor-pointer border border-white/20"
            >
              <Phone className="w-4 h-4 text-[#E5A83B]" />
              <span>{content.contacts?.phonePrimary || "+994 50 795 17 87"}</span>
            </a>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
