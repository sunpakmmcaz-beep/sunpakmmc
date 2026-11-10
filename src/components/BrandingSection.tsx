"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MousePointerClick,
  Upload,
  Truck,
  Factory,
  ShieldCheck,
  Leaf,
  Boxes,
  Sparkles,
  MessageCircle,
  ArrowRight,
  Phone,
} from "lucide-react";

export function BrandingSection() {
  const { t, language } = useLanguage();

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

  const whatsappUrl = `https://wa.me/994507951787?text=${encodeURIComponent(
    "Salam SUNPAK MMC! Loqotip çapı sifarişi üçün məlumat almaq və loqomu göndərmək istəyirəm."
  )}`;

  return (
    <section
      id="branding"
      className="py-20 bg-gradient-to-b from-[#FAF6F0] to-[#F2E8DA] border-b border-[#E2D2BE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0F2547] text-[#DFBE99] text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C49A6C]" />
            {t.branding.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2547] tracking-tight">
            {t.branding.title}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            {t.branding.subtitle}
          </p>
        </div>

        {/* 3-Step Process Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Step 1 */}
          <div className="relative bg-white rounded-2xl p-7 border-2 border-[#E2D2BE] shadow-xs hover:border-[#8C5E35] transition-all">
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-[#FAF4EC] border border-[#DFBE99] flex items-center justify-center text-[#8C5E35]">
                <MousePointerClick className="w-6 h-6" />
              </div>
              <span className="text-3xl font-black text-[#E5D5C0]">
                {t.branding.steps.step1.number}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F2547] mb-2">
              {t.branding.steps.step1.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.branding.steps.step1.description}
            </p>
            <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#0F2547] text-[#DFBE99] items-center justify-center shadow-md">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative bg-white rounded-2xl p-7 border-2 border-[#8C5E35] shadow-md">
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-[#0F2547] flex items-center justify-center text-[#DFBE99]">
                <Upload className="w-6 h-6" />
              </div>
              <span className="text-3xl font-black text-[#C49A6C]">
                {t.branding.steps.step2.number}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F2547] mb-2">
              {t.branding.steps.step2.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.branding.steps.step2.description}
            </p>
            <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#0F2547] text-[#DFBE99] items-center justify-center shadow-md">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative bg-white rounded-2xl p-7 border-2 border-[#E2D2BE] shadow-xs hover:border-[#8C5E35] transition-all">
            <div className="flex items-center justify-between mb-5">
              <div className="w-13 h-13 rounded-2xl bg-[#FAF4EC] border border-[#DFBE99] flex items-center justify-center text-[#8C5E35]">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-3xl font-black text-[#E5D5C0]">
                {t.branding.steps.step3.number}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F2547] mb-2">
              {t.branding.steps.step3.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.branding.steps.step3.description}
            </p>
          </div>
        </div>

        {/* 4 Factory Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#0F2547] text-white rounded-2xl p-6 space-y-2.5 shadow-md">
            <Factory className="w-7 h-7 text-[#DFBE99]" />
            <h4 className="text-base font-extrabold text-[#DFBE99]">
              {t.branding.highlights.directPrice.title}
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed">
              {t.branding.highlights.directPrice.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#DECBB2] shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#8C5E35]" />
            <h4 className="text-base font-extrabold text-[#0F2547]">
              {t.branding.highlights.foodGrade.title}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.branding.highlights.foodGrade.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#DECBB2] shadow-xs">
            <Leaf className="w-7 h-7 text-emerald-700" />
            <h4 className="text-base font-extrabold text-[#0F2547]">
              {t.branding.highlights.ecoFriendly.title}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.branding.highlights.ecoFriendly.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-2.5 border border-[#DECBB2] shadow-xs">
            <Boxes className="w-7 h-7 text-[#0F2547]" />
            <h4 className="text-base font-extrabold text-[#0F2547]">
              {t.branding.highlights.flexibleVolume.title}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.branding.highlights.flexibleVolume.description}
            </p>
          </div>
        </div>

        {/* Clean Direct CTA Banner (replaces problematic simulator) */}
        <div className="bg-gradient-to-r from-[#0F2547] via-[#163666] to-[#0F2547] rounded-3xl p-8 sm:p-10 text-white shadow-xl border-2 border-[#C49A6C] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFBE99] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#DFBE99]" />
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
              className="inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-base font-bold px-7 py-4 rounded-xl shadow-lg transition-all hover:scale-102 active:scale-98"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{ctaText.btn}</span>
            </a>
            <a
              href="tel:+994507951787"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-[#DFBE99] border border-[#DFBE99]/40 text-sm font-bold px-5 py-4 rounded-xl transition-all"
            >
              <Phone className="w-4 h-4 text-[#DFBE99]" />
              <span>+994 50 795 17 87</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
