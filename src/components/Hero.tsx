"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ShoppingBag, Calculator, Sparkles, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const HERO_FEATURED = [
  {
    id: "coffee-cups",
    title: { az: "Kofe Stəkanları", en: "Coffee Cups", ru: "Кофейные стаканы" },
    desc: { az: "Fərdi Loqo & İkiqatlı", en: "Custom Logo & Double Wall", ru: "С логотипом и двухслойные" },
    image: "/images/products/hero-coffee-white.jpg",
    sku: "3738",
  },
  {
    id: "pizza-boxes",
    title: { az: "Pizza Qutuları", en: "Pizza Boxes", ru: "Коробки для пиццы" },
    desc: { az: "Ventilyasiyalı mikro-qofra", en: "Ventilated micro-flute", ru: "Вентилируемый микрогофрокартон" },
    image: "/images/products/hero-pizza-white.jpg",
    sku: "3742",
  },
  {
    id: "kraft-bags",
    title: { az: "Kraft Paketlər", en: "Kraft Bags", ru: "Крафт пакеты" },
    desc: { az: "Möhkəm burulmuş saplı", en: "Reinforced twisted handle", ru: "Усиленные крученые ручки" },
    image: "/images/products/hero-bag-white.jpg",
    sku: "3745",
  },
  {
    id: "cold-cups",
    title: { az: "Kokteyl Stəkanları", en: "Cocktail Cups", ru: "Коктейльные стаканы" },
    desc: { az: "Şəffaf PET & Qapaqlı", en: "Clear PET & Dome lids", ru: "ПЭТ с купольной крышкой" },
    image: "/images/products/hero-pet-white.jpg",
    sku: "3746",
  },
];

export function Hero() {
  const { language } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#FAF8F5] py-8 sm:py-12 lg:py-16 border-b border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Monopak-Style Hero Banner Statement */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <ScrollReveal delay={50} direction="up" distance={15}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2B3A] text-[#E5A83B] text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {language === "az"
                    ? "İstehsalat və Topdan Satış • Bakı"
                    : language === "ru"
                    ? "Производство и Оптовые Продажи • Баку"
                    : "Manufacturing & Wholesale • Baku"}
                </span>
              </span>
            </ScrollReveal>

            <ScrollReveal delay={120} direction="up" distance={20}>
              <h1 className="text-3xl sm:text-5xl lg:text-5.5xl font-black text-[#1E2B3A] tracking-tight leading-[1.12]">
                {language === "az"
                  ? "BİZNESLƏR ÜÇÜN TAM QABLAŞDIRILMA HƏLLƏRİ"
                  : language === "ru"
                  ? "ПОЛНЫЕ РЕШЕНИЯ УПАКОВКИ ДЛЯ ВАШЕГО БИЗНЕСА"
                  : "COMPLETE PACKAGING SOLUTIONS FOR BUSINESS"}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={180} direction="up" distance={20}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
                {language === "az"
                  ? "Qəhvəxanalar, restoranlar və fast-food brendləri üçün birbaşa fabrikdən kağız stəkanlar, pizza və burger qutuları, kraft çantalar. Fərdi loqo çapı və Bakı daxili operativ çatdırılma."
                  : language === "ru"
                  ? "Бумажные стаканы, коробки для пиццы и бургеров, крафт-пакеты напрямую от производителя для кофеен и ресторанов. Фирменная печать логотипа и оперативная доставка по Баку."
                  : "Paper cups, pizza & burger boxes, kraft bags directly from the manufacturer for cafes and restaurants. Custom logo printing and fast Baku delivery."}
              </p>
            </ScrollReveal>

            {/* Quality & Trust Badges */}
            <ScrollReveal delay={220} direction="up" distance={15}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2B3A]">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA65D] shrink-0" />
                  <span>{language === "az" ? "Fabrik Qiymətləri" : language === "ru" ? "Фабричные цены" : "Factory Prices"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2B3A]">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA65D] shrink-0" />
                  <span>{language === "az" ? "Qida Sertifikatı" : language === "ru" ? "Пищевой сертификат" : "Food-Grade Certified"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2B3A]">
                  <CheckCircle2 className="w-4 h-4 text-[#1FA65D] shrink-0" />
                  <span>{language === "az" ? "Fərdi Loqo Çapı" : language === "ru" ? "Своя печать" : "Custom Logo Print"}</span>
                </div>
              </div>
            </ScrollReveal>

            {/* CTAs matching Monopak: "Daha ətraflı →" & "Kalkulyator" */}
            <ScrollReveal delay={280} direction="up" distance={20}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#bestsellers"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#1FA65D] hover:bg-[#18854A] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-md transition-all group"
                >
                  <span>{language === "az" ? "Daha ətraflı" : language === "ru" ? "Подробнее" : "Learn More"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#1E2B3A] border-2 border-[#1E2B3A] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all shadow-xs"
                >
                  <Calculator className="w-4 h-4 text-[#C88D25]" />
                  <span>{language === "az" ? "Qiymət Hesabla" : language === "ru" ? "Калькулятор цен" : "Price Calculator"}</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: 4-Item Visual Showcase Grid */}
          <div className="lg:col-span-6 w-full">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {HERO_FEATURED.map((item, idx) => (
                <ScrollReveal key={item.id} delay={100 + idx * 70} direction="up" distance={20}>
                  <Link
                    href="#bestsellers"
                    className="block relative rounded-2xl overflow-hidden bg-white border border-[#EAE2D5] hover:border-[#1E2B3A] shadow-xs hover:shadow-xl transition-all duration-300 group p-3.5 sm:p-4 flex flex-col justify-between"
                  >
                    {/* Top SKU Badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold bg-[#C93B2B] text-white px-2 py-0.5 rounded">
                        #{item.sku}
                      </span>
                      <span className="text-[11px] font-bold text-[#1FA65D] bg-[#E8F7EE] px-2 py-0.5 rounded-full">
                        {language === "az" ? "Anbarda" : language === "ru" ? "В наличии" : "In Stock"}
                      </span>
                    </div>

                    {/* Product Photo */}
                    <div className="relative w-full h-36 sm:h-44 flex items-center justify-center overflow-hidden my-1">
                      <Image
                        src={item.image}
                        alt={item.title[language]}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 35vw, 280px"
                        className="object-contain p-2 group-hover:scale-108 transition-transform duration-500"
                        priority={idx < 2}
                      />
                    </div>

                    {/* Bottom Info Pill */}
                    <div className="mt-2 bg-[#FAF8F5] group-hover:bg-[#1E2B3A] rounded-xl px-3 py-2 transition-colors flex items-center justify-between">
                      <div className="min-w-0 pr-1">
                        <div className="text-xs sm:text-sm font-extrabold text-[#1E2B3A] group-hover:text-white truncate transition-colors">
                          {item.title[language]}
                        </div>
                        <div className="text-[10px] text-[#8A9BA8] group-hover:text-white/70 truncate transition-colors">
                          {item.desc[language]}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#1E2B3A] group-hover:text-[#E5A83B] shrink-0 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
