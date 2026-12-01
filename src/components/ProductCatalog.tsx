"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryId } from "@/i18n/translations";
import { useSiteData } from "@/context/SiteDataContext";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Search,
  Coffee,
  Box,
  ShoppingBag,
  CupSoda,
  Layers,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

const CATEGORIES: { id: CategoryId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", icon: LayoutGrid },
  { id: "coffee-cups", icon: Coffee },
  { id: "cardboard-boxes", icon: Box },
  { id: "kraft-bags", icon: ShoppingBag },
  { id: "cocktail-cups", icon: CupSoda },
  { id: "straws", icon: Sparkles },
  { id: "accessories", icon: Layers },
];

export function ProductCatalog() {
  const { language, t } = useLanguage();
  const { products } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        item.code.toLowerCase().includes(q) ||
        (item.sizeCodes
          ? Object.values(item.sizeCodes).some((c) => c.toLowerCase().includes(q))
          : false) ||
        item.title[language].toLowerCase().includes(q) ||
        item.description[language].toLowerCase().includes(q) ||
        item.sizes.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery, language, products]);

  return (
    <section id="products" className="section-phi bg-white border-b border-[#EAE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="up" distance={21}>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-[34px] lg:mb-[55px]">
            <span className="inline-block px-[13px] py-[5px] rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-xs font-extrabold tracking-wider uppercase">
              {t.catalog.sectionBadge}
            </span>
            <h2 className="section-title-phi font-extrabold text-[#2B3A4E] tracking-tight">
              {t.catalog.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.catalog.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Navigation Bar */}
        <ScrollReveal delay={100} direction="up" distance={20}>
          <div className="space-y-5 mb-10">
            {/* Responsive multi-row wrap: all category badges visible without any scrolling */}
            <div
              role="tablist"
              aria-label="Product Categories"
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-5xl mx-auto"
            >
              {CATEGORIES.map(({ id, icon: Icon }) => {
                const isSelected = selectedCategory === id;
                const count =
                  id === "all"
                    ? products.length
                    : products.filter((p) => p.category === id).length;

                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(id);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border select-none ${
                      isSelected
                        ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-md scale-[1.03] ring-2 ring-[#E5A83B]/30"
                        : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:bg-[#FAF3E3] hover:border-[#E5A83B] active:scale-95"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 pointer-events-none ${
                        isSelected ? "text-[#E5A83B]" : "text-[#C88D25]"
                      }`}
                    />
                    <span className="pointer-events-none">{t.catalog.categories[id]}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full font-extrabold pointer-events-none ${
                        isSelected
                          ? "bg-[#E5A83B]/20 text-[#E5A83B]"
                          : "bg-[#EAE2D5] text-[#2B3A4E]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search input & result count */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 max-w-2xl mx-auto pt-1">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white transition-all"
                />
              </div>
              <div className="text-xs font-bold text-slate-500 text-right sm:text-left shrink-0 px-1">
                {filteredProducts.length} {t.catalog.showingCount}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Product Grid (Fibonacci gap) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[21px] lg:gap-[34px] items-stretch">
          {filteredProducts.map((product, idx) => (
            <ScrollReveal
              key={product.id}
              delay={(idx % 4) * 75}
              direction="up"
              distance={25}
              className="h-full flex flex-col"
            >
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
