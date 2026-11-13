"use client";

import React from "react";
import { HeroSettings } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { Sparkles, BarChart2 } from "lucide-react";

interface HeroTabProps {
  hero: HeroSettings;
  editLang: Language;
  onUpdateHero: (hero: HeroSettings) => void;
}

export function HeroTab({ hero, editLang, onUpdateHero }: HeroTabProps) {
  const updateLocalized = (
    field: "badge" | "title" | "subtitle" | "catalogBtn" | "calcBtn",
    val: string
  ) => {
    onUpdateHero({
      ...hero,
      [field]: {
        ...hero[field],
        [editLang]: val,
      },
    });
  };

  const updateStatValue = (
    key: "dailyProduction" | "corporateClients" | "deliveryHours" | "foodSafety",
    val: string
  ) => {
    onUpdateHero({
      ...hero,
      stats: {
        ...hero.stats,
        [key]: {
          ...hero.stats[key],
          value: val,
        },
      },
    });
  };

  const updateStatLabel = (
    key: "dailyProduction" | "corporateClients" | "deliveryHours" | "foodSafety",
    val: string
  ) => {
    onUpdateHero({
      ...hero,
      stats: {
        ...hero.stats,
        [key]: {
          ...hero.stats[key],
          label: {
            ...hero.stats[key].label,
            [editLang]: val,
          },
        },
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#E5A83B]" />
            <span>Ana Səhifə Başlıqları və Hero Bloku</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Ziyarətçinin ilk gördüyü əsas şüarlar, mətnlər və statistika göstəriciləri ({editLang.toUpperCase()}).
          </p>
        </div>

        {/* Badge */}
        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Üst Qara Nişan / Badge ({editLang.toUpperCase()})
          </label>
          <input
            type="text"
            value={hero.badge[editLang] || ""}
            onChange={(e) => updateLocalized("badge", e.target.value)}
            placeholder="Birbaşa İstehsalçıdan · Bakı, Azərbaycan"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
          />
        </div>

        {/* Main Title */}
        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Əsas Başlıq (H1 Title) ({editLang.toUpperCase()})
          </label>
          <textarea
            rows={2}
            value={hero.title[editLang] || ""}
            onChange={(e) => updateLocalized("title", e.target.value)}
            placeholder="Markanızı bizimlə tanıdın — Keyfiyyətli qablaşdırma həlləri"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm font-black text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Alt Mətn (Subtitle) ({editLang.toUpperCase()})
          </label>
          <textarea
            rows={3}
            value={hero.subtitle[editLang] || ""}
            onChange={(e) => updateLocalized("subtitle", e.target.value)}
            placeholder="Keyfiyyətli kağız stəkanlar, qutular və paketlər üzərində sizin loqotipiniz..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
          />
        </div>

        {/* Buttons labels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
              1-ci Düymə Mətni ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={hero.catalogBtn[editLang] || ""}
              onChange={(e) => updateLocalized("catalogBtn", e.target.value)}
              placeholder="Məhsullara baxmaq"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
              2-ci Düymə Mətni ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={hero.calcBtn[editLang] || ""}
              onChange={(e) => updateLocalized("calcBtn", e.target.value)}
              placeholder="Loqotip çapı sifariş et"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
            />
          </div>
        </div>

        {/* 4 Statistics Items */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
          <h4 className="text-sm font-extrabold text-[#2B3A4E] flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4 text-[#E5A83B]" />
            <span>Statistika Kartları (Hero Metrikləri)</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stat 1 */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2">
              <label className="block text-xs font-bold text-[#2B3A4E]">
                1. Günlük İstehsal Gücü
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.stats.dailyProduction.value}
                  onChange={(e) => updateStatValue("dailyProduction", e.target.value)}
                  placeholder="50,000+"
                  className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                />
                <input
                  type="text"
                  value={hero.stats.dailyProduction.label[editLang] || ""}
                  onChange={(e) => updateStatLabel("dailyProduction", e.target.value)}
                  placeholder="Günlük istehsal gücü"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-medium text-slate-700"
                />
              </div>
            </div>

            {/* Stat 2 */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2">
              <label className="block text-xs font-bold text-[#2B3A4E]">
                2. Korporativ Müştərilər
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.stats.corporateClients.value}
                  onChange={(e) => updateStatValue("corporateClients", e.target.value)}
                  placeholder="600+"
                  className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                />
                <input
                  type="text"
                  value={hero.stats.corporateClients.label[editLang] || ""}
                  onChange={(e) => updateStatLabel("corporateClients", e.target.value)}
                  placeholder="Korporativ müştəri"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-medium text-slate-700"
                />
              </div>
            </div>

            {/* Stat 3 */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2">
              <label className="block text-xs font-bold text-[#2B3A4E]">
                3. Çatdırılma Müddəti
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.stats.deliveryHours.value}
                  onChange={(e) => updateStatValue("deliveryHours", e.target.value)}
                  placeholder="24 Saat"
                  className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                />
                <input
                  type="text"
                  value={hero.stats.deliveryHours.label[editLang] || ""}
                  onChange={(e) => updateStatLabel("deliveryHours", e.target.value)}
                  placeholder="Bakı daxili sürətli çatdırılma"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-medium text-slate-700"
                />
              </div>
            </div>

            {/* Stat 4 */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2">
              <label className="block text-xs font-bold text-[#2B3A4E]">
                4. Qida Təhlükəsizliyi
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.stats.foodSafety.value}
                  onChange={(e) => updateStatValue("foodSafety", e.target.value)}
                  placeholder="100%"
                  className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                />
                <input
                  type="text"
                  value={hero.stats.foodSafety.label[editLang] || ""}
                  onChange={(e) => updateStatLabel("foodSafety", e.target.value)}
                  placeholder="Qida üçün təhlükəsiz xammal"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-medium text-slate-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

