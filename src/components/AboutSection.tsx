"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { CheckCircle2, Factory, Award, Recycle, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteData } from "@/context/SiteDataContext";

export function AboutSection() {
  const { t } = useLanguage();
  const { content } = useSiteData();

  const phonePrimary = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const phoneSecondary = content.contacts?.phoneSecondary || "+994 55 395 17 87";

  return (
    <section id="about" className="section-phi bg-white border-b border-[#EAE2D5] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="golden-grid-reverse gap-[21px] lg:gap-[34px] items-center">
          {/* Left Visual Column (Golden Minor: 38.2%) */}
          <div className="min-w-0">
            <ScrollReveal direction="up" distance={21}>
              <div className="bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] rounded-[21px] p-[21px] sm:p-[34px] text-white shadow-xl relative overflow-hidden border-2 border-[#E5A83B]">
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between">
                    <Image
                      src="/sunpak-logo-white.png"
                      alt="SUNPAK MMC"
                      width={150}
                      height={46}
                      className="h-10 w-auto object-contain"
                    />
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#E5A83B] text-xs font-bold">
                      <Factory className="w-3.5 h-3.5 text-[#E5A83B]" />
                      <span>BAKU • 2026</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold leading-snug text-white">
                    {t.header.companyName} — {t.header.companyTagline}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                      <Award className="w-6 h-6 text-[#E5A83B] mb-2" />
                      <div className="text-lg font-extrabold text-white">Food-Safe</div>
                      <div className="text-xs text-slate-300">PE & Eco-Kraft</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                      <Recycle className="w-6 h-6 text-emerald-400 mb-2" />
                      <div className="text-lg font-extrabold text-white">100% Eco</div>
                      <div className="text-xs text-slate-300">Recyclable Paper</div>
                    </div>
                  </div>

                  <div className="bg-white text-[#2B3A4E] rounded-2xl p-4 flex items-center justify-between border border-[#EAE2D5] shadow-xs">
                    <div>
                      <div className="text-xs font-bold text-[#C88D25] uppercase tracking-wide">
                        Bakı İstehsalat Mərkəzi
                      </div>
                      <div className="text-sm font-extrabold text-[#2B3A4E]">
                        {phonePrimary} • {phoneSecondary}
                      </div>
                    </div>
                    <a
                      href="#contacts"
                      className="w-9 h-9 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center hover:bg-[#E5A83B] hover:text-[#1E2B3A] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content Column (Golden Major: 61.8%) */}
          <div className="space-y-[21px] min-w-0">
            <ScrollReveal delay={120} direction="up" distance={21}>
              <span className="inline-block px-[13px] py-[5px] rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-xs font-extrabold tracking-wider uppercase">
                {t.about.sectionBadge}
              </span>

              <h2 className="section-title-phi font-extrabold text-[#2B3A4E] tracking-tight leading-tight mt-3">
                {t.about.title}
              </h2>

              <p className="text-base text-slate-700 leading-relaxed mt-4">
                {t.about.description}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                {t.about.secondaryDescription}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-5">
                {t.about.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EAE2D5]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#E5A83B] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-[#2B3A4E]">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

