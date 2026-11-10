"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F3EBDD] py-14 lg:py-20 border-b border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headline, Subheadline, CTAs and Stats */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <ScrollReveal delay={50} direction="up" distance={15}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-bold tracking-wider uppercase">
                {t.hero.badge}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={120} direction="up" distance={20}>
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-[#2B3A4E] tracking-tight leading-[1.15]">
                {t.hero.headline}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={180} direction="up" distance={20}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
                {t.hero.subheadline}
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal delay={250} direction="up" distance={20}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2B3A4E] hover:bg-[#E5A83B] hover:text-[#1E2B3A] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-md transition-all group"
                >
                  <span>{t.hero.viewProductsBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#E5A83B] group-hover:text-[#1E2B3A] group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#branding"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF3E3] text-[#2B3A4E] border-2 border-[#E5A83B] font-bold text-sm sm:text-base px-6 py-4 rounded-xl transition-all shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-[#E5A83B]" />
                  <span>{t.hero.orderLogoBtn}</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Stats Row */}
            <ScrollReveal delay={320} direction="up" distance={25}>
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {t.hero.stats.production.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {t.hero.stats.production.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {t.hero.stats.clients.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {t.hero.stats.clients.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {t.hero.stats.delivery.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {t.hero.stats.delivery.label}
                  </div>
                </div>

                <div className="bg-white/95 p-4 rounded-2xl border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-colors">
                  <div className="text-2xl font-black text-[#2B3A4E]">
                    {t.hero.stats.quality.value}
                  </div>
                  <div className="text-xs font-bold text-[#C88D25] mt-0.5">
                    {t.hero.stats.quality.label}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Clean Grid of Product Photos */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              
              <ScrollReveal delay={150} direction="up" distance={25}>
                <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-[#EAE2D5]">
                  <Image
                    src="/images/products/coffee-cup.jpg"
                    alt="Kofe Stəkanları"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-6">
                    <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide drop-shadow-xs">
                      Kofe Stəkanları
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={250} direction="up" distance={25}>
                <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-[#EAE2D5]">
                  <Image
                    src="/images/products/pizza-box.jpg"
                    alt="Pizza & Burger Qutuları"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-6">
                    <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide drop-shadow-xs">
                      Pizza Qutuları
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={350} direction="up" distance={25}>
                <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-[#EAE2D5]">
                  <Image
                    src="/images/products/kraft-bag-twisted.jpg"
                    alt="Kraft Çantalar"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-6">
                    <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide drop-shadow-xs">
                      Kraft Çantalar
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={450} direction="up" distance={25}>
                <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-md group border border-[#EAE2D5]">
                  <Image
                    src="/images/products/pet-cup.jpg"
                    alt="Kokteyl Stəkanları"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-6">
                    <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide drop-shadow-xs">
                      Kokteyl Stəkanları
                    </span>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
