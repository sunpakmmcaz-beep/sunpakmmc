"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { getLocalizedValue } from "@/data/categories";
import { ArrowRight, Grid } from "lucide-react";

export function CategoryCardsSection() {
  const { language } = useLanguage();
  const { categories, products } = useSiteData();

  return (
    <section id="categories" className="section-phi bg-[#FAF8F5] border-b border-[#EAE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-[34px]">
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

        {/* Dynamic Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[13px] sm:gap-[21px]">
          {categories.map((cat) => {
            const catTitle = getLocalizedValue(cat.name, language);
            const liveCount = products.filter((p) => p.category === cat.id).length;
            const badgeText =
              getLocalizedValue(cat.badge, language) ||
              (language === "az"
                ? `${liveCount} məhsul`
                : language === "ru"
                ? `${liveCount} товаров`
                : `${liveCount} items`);
            const coverSrc = cat.imageUrl || "/images/products/hero-coffee-white.jpg";
            const subs = cat.subcategories || [];

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="group bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#1E2B3A] p-[13px] sm:p-[21px] flex flex-col justify-between transition-all duration-300 hover:shadow-lg relative overflow-hidden shadow-2xs"
              >
                {/* Top: Title & Count */}
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors line-clamp-2 leading-tight min-h-[30px] sm:min-h-[38px]">
                    {catTitle}
                  </h3>
                  <span className="text-[10px] sm:text-[11px] text-[#C88D25] font-bold mt-0.5 block truncate">
                    {badgeText}
                  </span>
                </div>

                {/* Photo Stage */}
                <div className="relative w-full aspect-square sm:aspect-[4/3] my-2 sm:my-3 rounded-xl overflow-hidden bg-white border border-[#F0EAE1] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverSrc}
                    alt={catTitle}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  />
                </div>

                {/* Optional subcategory preview tags */}
                {subs.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {subs.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className="px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#EAE2D5] text-[9px] font-bold text-[#5A6E82] truncate max-w-[110px]"
                      >
                        {getLocalizedValue(sub.name, language)}
                      </span>
                    ))}
                  </div>
                )}

                {/* Button / Action Pill */}
                <div className="pt-1 sm:pt-2">
                  <span className="inline-flex items-center justify-between sm:justify-start gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-[#1E2B3A] bg-[#FAF8F5] group-hover:bg-[#1E2B3A] group-hover:text-white border border-[#EAE2D5] group-hover:border-[#1E2B3A] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all w-full sm:w-fit">
                    <span className="truncate">
                      {language === "az"
                        ? "Daha ətraflı"
                        : language === "ru"
                        ? "Подробнее"
                        : "Learn more"}
                    </span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
