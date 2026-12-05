"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { CategoryIconName, getLocalizedValue } from "@/data/categories";
import {
  ArrowUpRight,
  Box,
  Coffee,
  CupSoda,
  Grid,
  Layers,
  LayoutGrid,
  Package,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const CAT_ICON_MAP: Record<
  CategoryIconName,
  React.ComponentType<{ className?: string }>
> = {
  coffee: Coffee,
  box: Box,
  "shopping-bag": ShoppingBag,
  "cup-soda": CupSoda,
  sparkles: Sparkles,
  layers: Layers,
  package: Package,
  grid: LayoutGrid,
};

const SURFACE_PALETTES = [
  "bg-gradient-to-br from-[#1E2B3A] to-[#2B3A4E] text-white border-[#1E2B3A] is-dark",
  "bg-[#F3ECE1] text-[#1E2B3A] border-[#E4D9C8] hover:border-[#1E2B3A]",
  "bg-[#EEF2F6] text-[#1E2B3A] border-[#D8E0E8] hover:border-[#1E2B3A]",
  "bg-white text-[#1E2B3A] border-[#EAE2D5] hover:border-[#C88D25]",
  "bg-[#FAF3E3] text-[#1E2B3A] border-[#E8D7B4] hover:border-[#1E2B3A]",
  "bg-[#F1F5F2] text-[#1E2B3A] border-[#D5E2D9] hover:border-[#1E2B3A]",
  "bg-white text-[#1E2B3A] border-[#EAE2D5] hover:border-[#C88D25]",
];

export function CategoryCardsSection() {
  const { language } = useLanguage();
  const { categories, products } = useSiteData();

  const totalCats = categories.length;

  const getGridSpanClass = (idx: number) => {
    if (totalCats === 7) {
      // Balanced 3 + 4 Mosaic with zero trailing gap
      return idx < 3 ? "lg:col-span-4" : "lg:col-span-3";
    }
    if (totalCats === 6 || totalCats === 9) {
      return "lg:col-span-4";
    }
    if (totalCats === 5) {
      return idx < 2 ? "lg:col-span-6" : "lg:col-span-4";
    }
    return "lg:col-span-3";
  };

  return (
    <section
      id="categories"
      className="section-phi bg-[#FAF8F5] border-b border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-[28px] sm:mb-[34px]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C93B2B] mb-1">
              <Grid className="w-3.5 h-3.5" />
              <span>
                {language === "az"
                  ? "Kataloq Bölmələri"
                  : language === "ru"
                  ? "Разделы каталога"
                  : "Catalog Sections"}
              </span>
            </div>
            <h2 className="section-title-phi font-extrabold text-[#1E2B3A] tracking-tight">
              {language === "az"
                ? "Kateqoriyalar"
                : language === "ru"
                ? "Категории"
                : "Categories"}
            </h2>
          </div>

          <Link
            href="/categories/all"
            className="text-xs sm:text-sm font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors underline underline-offset-4 decoration-2"
          >
            {language === "az"
              ? "Hamısına bax →"
              : language === "ru"
              ? "Смотреть все →"
              : "View all →"}
          </Link>
        </div>

        {/* Architectural Horizontal Bento Grid (Distinct from vertical Product Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[14px] sm:gap-[18px]">
          {categories.map((cat, idx) => {
            const catTitle = getLocalizedValue(cat.name, language);
            const liveCount = products.filter((p) => p.category === cat.id).length;
            const countText =
              language === "az"
                ? `${liveCount} məhsul`
                : language === "ru"
                ? `${liveCount} товаров`
                : `${liveCount} items`;
            const coverSrc = cat.imageUrl || "/images/products/hero-coffee-white.jpg";
            const subs = cat.subcategories || [];
            const Icon = CAT_ICON_MAP[cat.iconName] || LayoutGrid;

            const isHeroDark = idx === 0;
            const surfaceClass =
              SURFACE_PALETTES[idx % SURFACE_PALETTES.length];
            const spanClass = getGridSpanClass(idx);
            const isTopRow = totalCats === 7 && idx < 3;

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className={`group relative rounded-[22px] border p-5 sm:p-6 flex items-center justify-between gap-4 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 ${spanClass} ${surfaceClass} ${
                  isTopRow ? "min-h-[180px] sm:min-h-[205px]" : "min-h-[160px] sm:min-h-[180px]"
                }`}
              >
                {/* Left Typography Column */}
                <div className="relative z-10 flex flex-col justify-between h-full min-w-0 flex-1 space-y-3">
                  <div className="space-y-2">
                    {/* Icon + Live Count */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                          isHeroDark
                            ? "bg-white/10 text-[#E5A83B] border border-white/15"
                            : "bg-white text-[#C88D25] border border-[#EAE2D5] shadow-2xs"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isHeroDark
                            ? "bg-[#E5A83B]/20 text-[#E5A83B]"
                            : "bg-white/85 text-[#5A6E82] border border-[#EAE2D5]/80"
                        }`}
                      >
                        {countText}
                      </span>
                    </div>

                    {/* Category Title */}
                    <h3
                      className={`text-base sm:text-[17px] font-black leading-snug tracking-tight transition-colors ${
                        isHeroDark
                          ? "text-white group-hover:text-[#E5A83B]"
                          : "text-[#1E2B3A] group-hover:text-[#C93B2B]"
                      }`}
                    >
                      {catTitle}
                    </h3>

                    {/* Clean typographic subcategory list */}
                    {subs.length > 0 && (
                      <p
                        className={`text-[11.5px] font-medium leading-relaxed line-clamp-2 ${
                          isHeroDark ? "text-slate-300" : "text-[#5A6E82]"
                        }`}
                      >
                        {subs
                          .map((sub) => getLocalizedValue(sub.name, language))
                          .join(" · ")}
                      </p>
                    )}
                  </div>

                  {/* Minimalist Circular Arrow Action */}
                  <div className="pt-1 flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isHeroDark
                          ? "bg-white/15 text-white group-hover:bg-[#E5A83B] group-hover:text-[#1E2B3A]"
                          : "bg-white text-[#1E2B3A] border border-[#EAE2D5] group-hover:bg-[#1E2B3A] group-hover:text-[#E5A83B] group-hover:border-[#1E2B3A]"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${
                        isHeroDark ? "text-[#E5A83B]" : "text-[#1E2B3A]"
                      }`}
                    >
                      {language === "az"
                        ? "Keçid"
                        : language === "ru"
                        ? "Открыть"
                        : "Explore"}
                    </span>
                  </div>
                </div>

                {/* Right Floating Visual Pedestal */}
                <div
                  className={`relative shrink-0 rounded-full flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-106 ${
                    isTopRow
                      ? "w-28 h-28 sm:w-32 sm:h-32"
                      : "w-24 h-24 sm:w-26 sm:h-26"
                  } ${
                    isHeroDark
                      ? "bg-white/95 ring-4 ring-white/10 shadow-xl"
                      : "bg-white/95 border border-[#EAE2D5]/80 shadow-sm"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverSrc}
                    alt={catTitle}
                    className="w-full h-full object-contain p-3 group-hover:rotate-3 transition-transform duration-500"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
