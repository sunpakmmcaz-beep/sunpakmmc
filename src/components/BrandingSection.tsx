"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import {
  MousePointerClick,
  Upload,
  Truck,
  Factory,
  ShieldCheck,
  Leaf,
  Boxes,
  Sparkles,
  ArrowRight,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function BrandingSection() {
  const { t, language } = useLanguage();
  const { content } = useSiteData();
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";
  const phonePrimary = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const cleanPhone = phonePrimary.replace(/\s+/g, "");

  const ctaText = {
    az: {
      title: "Brendinizin loqotipini WhatsApp-la göndərin",
      desc: "Dizaynerlərimiz stəkan və qutular üzərində loqonuzun pulsuz vizual maketini hazırlayıb sizə təqdim edəcək.",
      btn: "WhatsApp ilə Loqo Göndər",
    },
    en: {
      title: "Send your brand logo via WhatsApp",
      desc: "Our designers will prepare a free visual packaging mockup with your custom logo.",
      btn: "Send Logo via WhatsApp",
    },
    ru: {
      title: "Отправьте логотип вашего бренда в WhatsApp",
      desc: "Наши дизайнеры бесплатно подготовят визуальный макет с вашим логотипом на стаканах и коробках.",
      btn: "Отправить логотип в WhatsApp",
    },
  }[language] || {
    title: "Brendinizin loqotipini WhatsApp-la göndərin",
    desc: "Dizaynerlərimiz stəkan və qutular üzərində loqonuzun pulsuz vizual maketini hazırlayıb sizə təqdim edəcək.",
    btn: "WhatsApp ilə Loqo Göndər",
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Salam SUNPAK MMC! Loqotip çapı sifarişi üçün məlumat almaq və loqomu göndərmək istəyirəm."
  )}`;

  return (
    <section
      id="branding"
      className="py-20 bg-gradient-to-b from-[#FAF8F5] to-[#F3EBDD] border-b border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <ScrollReveal direction="up" distance={24}>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-extrabold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
              {t.branding.sectionBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B3A4E] tracking-tight">
              {t.branding.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {t.branding.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3-Step Process Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Step 1 */}
          <ScrollReveal delay={100} direction="up" distance={24}>
            <div className="relative bg-white rounded-2xl p-7 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all h-full">
              <div className="flex items-center justify-between mb-5">
                <div className="w-13 h-13 rounded-2xl bg-[#FAF8F5] border border-[#E5A83B]/40 flex items-center justify-center text-[#C88D25]">
                  <MousePointerClick className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black text-[#E8DFD1]">
                  {t.branding.steps.step1.number}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#2B3A4E] mb-2">
                {t.branding.steps.step1.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.branding.steps.step1.description}
              </p>
              <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#2B3A4E] text-[#E5A83B] items-center justify-center shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </ScrollReveal>

          {/* Step 2 */}
          <ScrollReveal delay={220} direction="up" distance={24}>
            <div className="relative bg-white rounded-2xl p-7 border-2 border-[#E5A83B] shadow-md h-full">
              <div className="flex items-center justify-between mb-5">
                <div className="w-13 h-13 rounded-2xl bg-[#2B3A4E] flex items-center justify-center text-[#E5A83B]">
                  <Upload className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black text-[#E5A83B]">
                  {t.branding.steps.step2.number}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#2B3A4E] mb-2">
                {t.branding.steps.step2.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.branding.steps.step2.description}
              </p>
              <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#2B3A4E] text-[#E5A83B] items-center justify-center shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </ScrollReveal>

          {/* Step 3 */}
          <ScrollReveal delay={340} direction="up" distance={24}>
            <div className="relative bg-white rounded-2xl p-7 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all h-full">
              <div className="flex items-center justify-between mb-5">
                <div className="w-13 h-13 rounded-2xl bg-[#FAF8F5] border border-[#E5A83B]/40 flex items-center justify-center text-[#C88D25]">
                  <Truck className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black text-[#E8DFD1]">
                  {t.branding.steps.step3.number}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#2B3A4E] mb-2">
                {t.branding.steps.step3.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.branding.steps.step3.description}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Factory Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ScrollReveal delay={100} direction="up" distance={20}>
            <div className="bg-[#2B3A4E] text-white rounded-2xl p-6 space-y-2.5 shadow-md border border-[#E5A83B]/40 h-full">
              <Factory className="w-7 h-7 text-[#E5A83B]" />
              <h4 className="text-base font-extrabold text-[#E5A83B]">
                {t.branding.highlights.directPrice.title}
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                {t.branding.highlights.directPrice.description}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180} direction="up" distance={20}>
            <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all h-full">
              <ShieldCheck className="w-7 h-7 text-[#C88D25]" />
              <h4 className="text-base font-extrabold text-[#2B3A4E]">
                {t.branding.highlights.foodGrade.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.branding.highlights.foodGrade.description}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={260} direction="up" distance={20}>
            <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all h-full">
              <Leaf className="w-7 h-7 text-emerald-700" />
              <h4 className="text-base font-extrabold text-[#2B3A4E]">
                {t.branding.highlights.ecoFriendly.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.branding.highlights.ecoFriendly.description}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={340} direction="up" distance={20}>
            <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all h-full">
              <Boxes className="w-7 h-7 text-[#2B3A4E]" />
              <h4 className="text-base font-extrabold text-[#2B3A4E]">
                {t.branding.highlights.flexibleVolume.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.branding.highlights.flexibleVolume.description}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Clean Direct CTA Banner */}
        <ScrollReveal delay={150} direction="up" distance={24}>
          <div className="bg-gradient-to-r from-[#2B3A4E] via-[#374C66] to-[#2B3A4E] rounded-3xl p-8 sm:p-10 text-white shadow-xl border-2 border-[#E5A83B] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E5A83B] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>SUNPAK • Loqo Çap Xidməti</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {ctaText.title}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {ctaText.desc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1FA65D] hover:bg-[#178C4D] text-white text-base font-bold px-7 py-4 rounded-xl shadow-lg transition-all hover:scale-102 active:scale-98"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>{ctaText.btn}</span>
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-[#E5A83B] border border-[#E5A83B]/40 text-base font-extrabold px-5 py-4 rounded-xl transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-[#E5A83B]" />
                <span>{phonePrimary}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
