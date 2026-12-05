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
    <div className="h-14 sm:h-16 w-[135px] sm:w-[160px] flex items-center justify-center mb-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        loading="eager"
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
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

        {/* Seamless Single-Line Auto-Scrolling Marquee */}
        <div className="relative partners-marquee overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="partners-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
              >
                {items.map((partner, idx) => {
                  const tagText = getLocalizedValue(partner.tag, language);
                  return (
                    <div
                      key={`${dupIdx}-${partner.id || idx}`}
                      className="flex flex-col items-center justify-center text-center shrink-0 group select-none"
                    >
                      <PartnerLogo src={partner.logoUrl} name={partner.name} />
                      <span className="text-xs sm:text-sm font-bold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors whitespace-nowrap leading-snug">
                        {partner.name}
                      </span>
                      {tagText && (
                        <span className="text-[10px] text-[#8A9BA8] font-medium whitespace-nowrap mt-0.5">
                          {tagText}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
