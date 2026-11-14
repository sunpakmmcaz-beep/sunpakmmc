"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Handshake } from "lucide-react";

const PARTNERS = [
  { name: "Azersun Holding", tag: "Qida sənayesi" },
  { name: "Bravo Supermarket", tag: "Pərakəndə satış" },
  { name: "MADO Azerbaijan", tag: "Kafe və Restoran" },
  { name: "Borani Restoranlar", tag: "Milli mətbəx" },
  { name: "Coffeemania Baku", tag: "Qəhvəxana şəbəkəsi" },
  { name: "Paul Bakery", tag: "Fransız şirniyyatı" },
  { name: "Entrée Cafe", tag: "Avropa kafesi" },
  { name: "Bazarstore", tag: "Supermarket" },
];

export function PartnersSection() {
  const { language } = useLanguage();

  return (
    <section className="section-phi bg-white border-b border-[#EAE2D5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C88D25] mb-2">
          <Handshake className="w-4 h-4 text-[#C88D25]" />
          <span>
            {language === "az" ? "Etibarlı Tərəfdaşlar" : language === "ru" ? "Надежные партнеры" : "Trusted Partners"}
          </span>
        </div>
        <h2 className="section-title-phi font-extrabold text-[#1E2B3A] mb-[34px]">
          {language === "az"
            ? "Bizi seçən aparıcı brendlər və şirkətlər"
            : language === "ru"
            ? "Ведущие бренды и компании, выбравшие нас"
            : "Leading brands and companies who choose us"}
        </h2>

        {/* Brand Badges Grid (Fibonacci gap) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-[13px] sm:gap-[21px]">
          {PARTNERS.map((partner, idx) => (
            <div
              key={idx}
              className="bg-[#FAF8F5] hover:bg-white border border-[#EAE2D5] hover:border-[#1E2B3A] rounded-xl p-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 hover:shadow-xs group min-h-[85px]"
            >
              <span className="text-sm font-extrabold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug">
                {partner.name}
              </span>
              <span className="text-[10px] text-[#8A9BA8] font-medium mt-1">
                {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

