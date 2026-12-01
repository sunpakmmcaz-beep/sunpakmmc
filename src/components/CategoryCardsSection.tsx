"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Grid, Sparkles } from "lucide-react";

interface CategoryCardItem {
  id: string;
  targetCategory: string;
  title: {
    az: string;
    en: string;
    ru: string;
  };
  image: string;
  count: string;
}

const CATEGORIES: CategoryCardItem[] = [
  {
    id: "coffee-cups",
    targetCategory: "coffee-cups",
    title: {
      az: "Kağız stəkanlar, Pipetlər və Qapaqlar",
      en: "Paper Cups, Straws & Lids",
      ru: "Бумажные стаканы, трубочки и крышки",
    },
    image: "/images/products/hero-coffee-white.jpg",
    count: "120+ çeşid",
  },
  {
    id: "fast-food",
    targetCategory: "fast-food",
    title: {
      az: "Fast-food, Burger və Fri qutuları",
      en: "Fast-Food, Burger & Fries Boxes",
      ru: "Коробки для фаст-фуда, бургеров и фри",
    },
    image: "/images/products/burger-box-white.jpg",
    count: "45+ çeşid",
  },
  {
    id: "pizza-boxes",
    targetCategory: "fast-food",
    title: {
      az: "Ventilyasiyalı Pizza qutuları",
      en: "Ventilated Pizza & Pie Cartons",
      ru: "Вентилируемые коробки для пиццы",
    },
    image: "/images/products/hero-pizza-white.jpg",
    count: "20+ ölçü",
  },
  {
    id: "kraft-bags",
    targetCategory: "kraft-bags",
    title: {
      az: "Kraft çantalar və Paketlər",
      en: "Kraft Bags & Delivery Bags",
      ru: "Крафт пакеты с ручками и без",
    },
    image: "/images/products/hero-bag-white.jpg",
    count: "60+ növ",
  },
  {
    id: "cold-cups",
    targetCategory: "cold-cups",
    title: {
      az: "Şəffaf PET və Kokteyl qabları",
      en: "Clear PET & Cocktail Cups",
      ru: "Прозрачные ПЭТ стаканы с крышкой",
    },
    image: "/images/products/hero-pet-white.jpg",
    count: "30+ çeşid",
  },
  {
    id: "double-wall",
    targetCategory: "straws",
    title: {
      az: "Pipetlər (Artistik, Moxito, Jumbo, Kağızlı)",
      en: "Drinking Straws (Mojito, Jumbo, Wrapped)",
      ru: "Трубочки (Артистик, Мохито, Джамбо, В бумаге)",
    },
    image: "/images/products/straws-artistic-white.jpg",
    count: "22+ çeşid",
  },
  {
    id: "accessories",
    targetCategory: "accessories",
    title: {
      az: "Qapaqlar, Altlıqlar və Tutacaqlar",
      en: "Lids, Trays & Cup Holders",
      ru: "Крышки, капхолдеры и подстаканники",
    },
    image: "/images/products/cup-holder-white.jpg",
    count: "40+ çeşid",
  },
  {
    id: "custom-print",
    targetCategory: "all",
    title: {
      az: "Fərdi loqotip çapı və brendinq",
      en: "Custom Logo Printing & Branding",
      ru: "Печать логотипа и брендирование",
    },
    image: "/images/products/kraft-bag-twisted.jpg",
    count: "Fabrik sifarişi",
  },
];

export function CategoryCardsSection() {
  const { language } = useLanguage();

  return (
    <section id="categories" className="section-phi bg-[#FAF8F5] border-b border-[#EAE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-[34px]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C93B2B] mb-1">
              <Grid className="w-3.5 h-3.5" />
              <span>
                {language === "az" ? "Kataloq Bölmələri" : language === "ru" ? "Разделы каталога" : "Catalog Sections"}
              </span>
            </div>
            <h2 className="section-title-phi font-extrabold text-[#1E2B3A] tracking-tight">
              {language === "az" ? "Kateqoriyalar" : language === "ru" ? "Категории" : "Categories"}
            </h2>
          </div>

          <Link
            href="/categories/all"
            className="text-xs sm:text-sm font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors underline underline-offset-4 decoration-2"
          >
            {language === "az" ? "Hamısına bax →" : language === "ru" ? "Смотреть все →" : "View all →"}
          </Link>
        </div>

        {/* 2 COLUMNS ON MOBILE (grid-cols-2), 4 COLUMNS ON DESKTOP (lg:grid-cols-4) with Fibonacci gap */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[13px] sm:gap-[21px]">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.targetCategory}`}
              className="group bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#1E2B3A] p-[13px] sm:p-[21px] flex flex-col justify-between transition-all duration-300 hover:shadow-lg relative overflow-hidden shadow-2xs"
            >
              {/* Top: Title & Count */}
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors line-clamp-2 leading-tight min-h-[30px] sm:min-h-[38px]">
                  {cat.title[language]}
                </h3>
                <span className="text-[10px] sm:text-[11px] text-[#C88D25] font-bold mt-0.5 block truncate">
                  {cat.count}
                </span>
              </div>

              {/* Photo Stage filling the container completely */}
              <div className="relative w-full aspect-square sm:aspect-[4/3] my-2 sm:my-3 rounded-xl overflow-hidden bg-white border border-[#F0EAE1] flex items-center justify-center">
                <Image
                  src={cat.image}
                  alt={cat.title[language]}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                  className="object-cover group-hover:scale-106 transition-transform duration-500"
                />
              </div>

              {/* Button / Action Pill */}
              <div className="pt-1 sm:pt-2">
                <span className="inline-flex items-center justify-between sm:justify-start gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-[#1E2B3A] bg-[#FAF8F5] group-hover:bg-[#1E2B3A] group-hover:text-white border border-[#EAE2D5] group-hover:border-[#1E2B3A] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all w-full sm:w-fit">
                  <span className="truncate">
                    {language === "az" ? "Daha ətraflı" : language === "ru" ? "Подробнее" : "Learn more"}
                  </span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
