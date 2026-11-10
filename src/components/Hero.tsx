"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Sparkles, ShieldCheck, Truck, Factory, Layers } from "lucide-react";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#FBF8F3] via-[#F5ECE0] to-[#EFE2CE] pt-10 pb-20 lg:pt-16 lg:pb-24 border-b border-[#E2D2BE]"
    >
      {/* Subtle geometric kraft grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#8C5E35 0.75px, transparent 0.75px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F2547] text-[#DFBE99] text-xs font-bold tracking-wider uppercase shadow-xs">
              <Factory className="w-3.5 h-3.5 text-[#C49A6C]" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2547] tracking-tight leading-[1.15]">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-2xl font-normal">
              {t.hero.subheadline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0F2547] hover:bg-[#193869] text-white font-bold text-base px-7 py-4 rounded-xl shadow-md hover:shadow-lg transition-all group"
              >
                <span>{t.hero.viewProductsBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#DFBE99] group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#branding"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FAF5EE] text-[#0F2547] border-2 border-[#8C5E35] font-bold text-base px-7 py-4 rounded-xl shadow-xs hover:shadow-md transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#8C5E35]" />
                <span>{t.hero.orderLogoBtn}</span>
              </a>
            </div>

            {/* Key Value Pills */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-[#DECBB2]">
              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-[#E5D5C0]">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F2547]">
                  {t.hero.stats.production.value}
                </div>
                <div className="text-xs font-medium text-[#7A4F2B] mt-0.5">
                  {t.hero.stats.production.label}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-[#E5D5C0]">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F2547]">
                  {t.hero.stats.clients.value}
                </div>
                <div className="text-xs font-medium text-[#7A4F2B] mt-0.5">
                  {t.hero.stats.clients.label}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-[#E5D5C0]">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F2547]">
                  {t.hero.stats.delivery.value}
                </div>
                <div className="text-xs font-medium text-[#7A4F2B] mt-0.5">
                  {t.hero.stats.delivery.label}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-[#E5D5C0]">
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F2547]">
                  {t.hero.stats.quality.value}
                </div>
                <div className="text-xs font-medium text-[#7A4F2B] mt-0.5">
                  {t.hero.stats.quality.label}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Packaging Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#D8C2A6] shadow-xl">
              {/* Top Factory Stamp */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8C5E35] bg-[#F7EFE4] px-3 py-1 rounded-full">
                  <Layers className="w-3.5 h-3.5" />
                  {t.hero.visualCard.factoryBadge}
                </span>
                <span className="text-xs font-bold text-[#0F2547] bg-slate-100 px-2.5 py-1 rounded-md">
                  ISO / Food-Grade
                </span>
              </div>

              {/* 2x2 Packaging Grid Showcase with Real Photos */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-[#FAF6F0] rounded-2xl p-2.5 border border-[#E8DAC7] flex flex-col items-center hover:border-[#8C5E35] transition-all overflow-hidden group">
                  <div className="relative w-full h-32 rounded-xl overflow-hidden mb-2">
                    <Image
                      src="/images/products/coffee-cup.jpg"
                      alt="12 oz Coffee Cup"
                      fill
                      sizes="200px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0F2547]">
                    12 oz Coffee Cup
                  </span>
                </div>

                <div className="bg-[#FAF6F0] rounded-2xl p-2.5 border border-[#E8DAC7] flex flex-col items-center hover:border-[#8C5E35] transition-all overflow-hidden group">
                  <div className="relative w-full h-32 rounded-xl overflow-hidden mb-2">
                    <Image
                      src="/images/products/pizza-box.jpg"
                      alt="Pizza Box"
                      fill
                      sizes="200px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0F2547]">
                    Pizza & Burger Box
                  </span>
                </div>

                <div className="bg-[#FAF6F0] rounded-2xl p-2.5 border border-[#E8DAC7] flex flex-col items-center hover:border-[#8C5E35] transition-all overflow-hidden group">
                  <div className="relative w-full h-32 rounded-xl overflow-hidden mb-2">
                    <Image
                      src="/images/products/kraft-bag-twisted.jpg"
                      alt="Kraft Takeaway Bag"
                      fill
                      sizes="200px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0F2547]">
                    Kraft Takeaway Bag
                  </span>
                </div>

                <div className="bg-[#FAF6F0] rounded-2xl p-2.5 border border-[#E8DAC7] flex flex-col items-center hover:border-[#8C5E35] transition-all overflow-hidden group">
                  <div className="relative w-full h-32 rounded-xl overflow-hidden mb-2">
                    <Image
                      src="/images/products/pet-cup.jpg"
                      alt="PET Cocktail Cup"
                      fill
                      sizes="200px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0F2547]">
                    PET Cocktail Cup
                  </span>
                </div>
              </div>

              {/* Custom Print Highlight Bar inside Showcase */}
              <div className="mt-4 bg-[#0F2547] text-white rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-[#DFBE99]">
                    {t.hero.visualCard.customPrintTitle}
                  </div>
                  <div className="text-xs text-slate-200 mt-0.5">
                    {t.hero.visualCard.customPrintDesc}
                  </div>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#1E3A68] text-[#DFBE99] px-2.5 py-1 rounded-md">
                    <ShieldCheck className="w-3 h-3" />
                    {t.hero.visualCard.ecoLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#8C5E35] text-white px-2.5 py-1 rounded-md">
                    <Truck className="w-3 h-3" />
                    {t.hero.visualCard.wholesaleLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
