"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { CheckCircle2, Factory, Award, Recycle, ArrowUpRight } from "lucide-react";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white border-b border-[#E5D7C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-[#0F2547] to-[#1D3B6C] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden border-2 border-[#C49A6C]">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <Image
                    src="/sunpak-logo-white.png"
                    alt="SUNPAK MMC"
                    width={150}
                    height={46}
                    className="h-10 w-auto object-contain"
                  />
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#DFBE99] text-xs font-bold">
                    <Factory className="w-3.5 h-3.5" />
                    <span>BAKU • 2026</span>
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold leading-snug text-white">
                  {t.header.companyName} — {t.header.companyTagline}
                </h3>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                    <Award className="w-6 h-6 text-[#DFBE99] mb-2" />
                    <div className="text-lg font-extrabold text-white">Food-Safe</div>
                    <div className="text-xs text-slate-300">PE & Eco-Kraft</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                    <Recycle className="w-6 h-6 text-emerald-400 mb-2" />
                    <div className="text-lg font-extrabold text-white">100% Eco</div>
                    <div className="text-xs text-slate-300">Recyclable Paper</div>
                  </div>
                </div>

                <div className="bg-[#FAF6F0] text-[#0F2547] rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#8C5E35] uppercase">
                      Bakı İstehsalat Mərkəzi
                    </div>
                    <div className="text-sm font-extrabold">
                      +994 50 795 17 87 • +994 55 482 32 64
                    </div>
                  </div>
                  <a
                    href="#contacts"
                    className="w-9 h-9 rounded-xl bg-[#0F2547] text-[#DFBE99] flex items-center justify-center hover:bg-[#8C5E35] hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F7EFE4] text-[#8C5E35] border border-[#E2D2BE] text-xs font-extrabold tracking-wider uppercase">
              {t.about.sectionBadge}
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2547] tracking-tight leading-tight">
              {t.about.title}
            </h2>

            <p className="text-base text-slate-700 leading-relaxed">
              {t.about.description}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.about.secondaryDescription}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {t.about.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 bg-[#FAF6F0] p-3.5 rounded-xl border border-[#E5D5C0]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#8C5E35] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-[#0F2547]">
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

