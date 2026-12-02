"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { getLocalizedValue } from "@/data/categories";
import { Handshake } from "lucide-react";

function PartnerLogo({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;

  return (
    <div className="h-11 sm:h-12 w-full flex items-center justify-center mb-1.5 px-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
      />
    </div>
  );
}

export function PartnersSection() {
  const { language } = useLanguage();
  const { partners } = useSiteData();

  const items = partners?.items || [];
  if (items.length === 0) return null;

  const badgeText = getLocalizedValue(
    partners.badge,
    language,
    language === "az"
      ? "Etibarlı Tərəfdaşlar"
      : language === "ru"
      ? "Надежные партнеры"
      : "Trusted Partners"
  );

  const titleText = getLocalizedValue(
    partners.title,
    language,
    language === "az"
      ? "Bizi seçən aparıcı brendlər və şirkətlər"
      : language === "ru"
      ? "Ведущие бренды и компании, выбравшие нас"
      : "Leading brands and companies who choose us"
  );

  return (
    <section className="section-phi bg-white border-b border-[#EAE2D5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C88D25] mb-2">
          <Handshake className="w-4 h-4 text-[#C88D25]" />
          <span>{badgeText}</span>
        </div>
        <h2 className="section-title-phi font-extrabold text-[#1E2B3A] mb-[34px]">
          {titleText}
        </h2>

        {/* Brand Badges Grid (Fibonacci gap) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-[13px] sm:gap-[21px]">
          {items.map((partner, idx) => {
            const tagText = getLocalizedValue(partner.tag, language);
            return (
              <div
                key={partner.id || idx}
                className="bg-[#FAF8F5] hover:bg-white border border-[#EAE2D5] hover:border-[#1E2B3A] rounded-xl p-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 hover:shadow-xs group min-h-[85px]"
              >
                <PartnerLogo src={partner.logoUrl} name={partner.name} />
                <span className="text-sm font-extrabold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug">
                  {partner.name}
                </span>
                {tagText && (
                  <span className="text-[10px] text-[#8A9BA8] font-medium mt-1">
                    {tagText}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
