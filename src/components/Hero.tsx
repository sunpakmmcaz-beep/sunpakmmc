"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteData } from "@/context/SiteDataContext";

const HERO_ITEMS = [
  {
    id: "coffee-cups",
    productId: "12oz-coffee-cup-logo",
    title: {
      az: "Kofe Stəkanları",
      en: "Coffee Cups",
      ru: "Кофейные стаканы",
    },
    image: "/images/products/hero-coffee-white.jpg",
  },
  {
    id: "cardboard-boxes",
    productId: "custom-pizza-box",
    title: {
      az: "Pizza Qutuları",
      en: "Pizza Boxes",
      ru: "Коробки для пиццы",
    },
    image: "/images/products/hero-pizza-white.jpg",
  },
  {
    id: "kraft-bags",
    productId: "kraft-bag-twisted",
    title: {
      az: "Kraft Çantalar",
      en: "Kraft Bags",
      ru: "Крафт пакеты",
    },
    image: "/images/products/hero-bag-white.jpg",
  },
  {
    id: "cocktail-cups",
    productId: "pet-dome-cocktail-cup",
    title: {
      az: "Kokteyl Stəkanları",
      en: "Cocktail Cups",
      ru: "Коктейльные стаканы",
    },
    image: "/images/products/hero-pet-white.jpg",
  },
];

export function Hero() {
  const { language, t } = useLanguage();
  const { content } = useSiteData();

  const heroBadge = content.hero?.badge?.[language] || t.hero.badge;
  const heroHeadline = content.hero?.title?.[language] || t.hero.headline;
  const heroSubheadline = content.hero?.subtitle?.[language] || t.hero.subheadline;
  const heroCatalogBtn = content.hero?.catalogBtn?.[language] || t.hero.viewProductsBtn;
  const heroCalcBtn = content.hero?.calcBtn?.[language] || t.hero.orderLogoBtn;

  const statProd = content.hero?.stats?.dailyProduction;
  const statClients = content.hero?.stats?.corporateClients;
  const statDelivery = content.hero?.stats?.deliveryHours;
  const statQuality = content.hero?.stats?.foodSafety;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F3EBDD] py-8 sm:py-12 lg:py-20 border-b border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subheadline, CTAs and Stats (2nd on mobile, 1st on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-6 text-left w-full">
            <ScrollReveal delay={50} direction="up" distance={15}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-bold tracking-wider uppercase">
                {heroBadge}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={120} direction="up" distance={20}>
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-[#2B3A4E] tracking-tight leading-[1.15]">
                {heroHeadline}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={180} direction="up" distance={20}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
                {heroSubheadline}
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal delay={250} direction="up" distance={20}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2B3A4E] hover:bg-[#E5A83B] hover:text-[#1E2B3A] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-md transition-all group"
                >
                  <span>{heroCatalogBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#E5A83B] group-hover:text-[#1E2B3A] group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#branding"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF3E3] text-[#2B3A4E] border-2 border-[#E5A83B] font-bold text-sm sm:text-base px-6 py-4 rounded-xl transition-all shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-[#E5A83B]" />
                  <span>{heroCalcBtn}</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Stats Row */}
            <ScrollReveal delay={320} direction="up" distance={25}>
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {statProd?.value || t.hero.stats.production.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {statProd?.label?.[language] || t.hero.stats.production.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {statClients?.value || t.hero.stats.clients.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {statClients?.label?.[language] || t.hero.stats.clients.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {statDelivery?.value || t.hero.stats.delivery.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {statDelivery?.label?.[language] || t.hero.stats.delivery.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {statQuality?.value || t.hero.stats.quality.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {statQuality?.label?.[language] || t.hero.stats.quality.label}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Clean Grid of Product Photos (1st on mobile, 2nd on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-6 w-full">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
              {HERO_ITEMS.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  delay={120 + idx * 80}
                  direction="up"
                  distance={25}
                >
                  <Link
                    href={`/products/${item.productId}`}
                    className="block relative h-60 sm:h-72 lg:h-80 rounded-3xl overflow-hidden bg-white border-2 border-[#EAE2D5] hover:border-[#E5A83B] shadow-sm hover:shadow-xl transition-all duration-300 group p-3 sm:p-4 flex flex-col justify-between"
                  >
                    {/* Seamless White Product Photo */}
                    <div className="relative w-full flex-1 flex items-center justify-center min-h-[150px] sm:min-h-[190px] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title[language]}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 35vw, 360px"
                        className="object-contain p-2 sm:p-3 group-hover:scale-108 transition-transform duration-500"
                        priority={idx < 2}
                      />
                    </div>

                    {/* Bottom Title Pill */}
                    <div className="mt-2 bg-[#FAF8F5] group-hover:bg-[#FAF3E3] border border-[#EAE2D5] group-hover:border-[#E5A83B]/60 rounded-xl sm:rounded-2xl px-3 sm:px-3.5 py-2 sm:py-2.5 transition-all flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-black text-[#2B3A4E] group-hover:text-[#C88D25] transition-colors truncate">
                        {item.title[language]}
                      </span>
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-white border border-[#EAE2D5] flex items-center justify-center text-[#2B3A4E] group-hover:bg-[#2B3A4E] group-hover:text-[#E5A83B] group-hover:border-[#2B3A4E] transition-all shrink-0 ml-1.5 shadow-2xs">
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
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
