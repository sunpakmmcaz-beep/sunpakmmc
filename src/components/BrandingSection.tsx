"use client";

import React, { useState, useRef } from "react";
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
  X,
  ArrowRight,
} from "lucide-react";

type SimPackageType = "cup" | "box" | "bag";
type SimFinishType = "kraft" | "white" | "navy";

export function BrandingSection() {
  const { t } = useLanguage();
  const [brandName, setBrandName] = useState("SUNPAK CAFE");
  const [packageType, setPackageType] = useState<SimPackageType>("cup");
  const [finish, setFinish] = useState<SimFinishType>("kraft");
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuoteRequest = () => {
    const pkgName = t.branding.simulator.packageTypes[packageType];
    const finishName = t.branding.simulator.finishes[finish];
    const text = `Salam SUNPAK MMC! Loqotip çapı sifariş etmək istəyirəm:\n• Məhsul: ${pkgName}\n• Rəng/Material: ${finishName}\n• Brend adı: ${
      brandName || "-"
    }`;
    window.open(
      `https://wa.me/994507951787?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const finishColors = {
    kraft: {
      main: "#D5B28A",
      shade: "#B6895B",
      stroke: "#7A4F2B",
      badgeBg: "#0F2547",
      badgeText: "#FFFFFF",
    },
    white: {
      main: "#FFFFFF",
      shade: "#F1F5F9",
      stroke: "#0F2547",
      badgeBg: "#0F2547",
      badgeText: "#FFFFFF",
    },
    navy: {
      main: "#0F2547",
      shade: "#1E3A68",
      stroke: "#091830",
      badgeBg: "#DFBE99",
      badgeText: "#0F2547",
    },
  }[finish];

  return (
    <section
      id="branding"
      className="py-20 bg-gradient-to-b from-[#FAF6F0] to-[#F2E8DA] border-b border-[#E2D2BE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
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

        {/* 3-Step Process Cards: 1. Məhsul seçimi -> 2. Loqotip yükləmə -> 3. Çatdırılma */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Step 1 */}
          <div className="relative bg-white rounded-2xl p-7 border-2 border-[#E2D2BE] shadow-sm hover:border-[#8C5E35] transition-all">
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
          <div className="relative bg-white rounded-2xl p-7 border-2 border-[#E2D2BE] shadow-sm hover:border-[#8C5E35] transition-all">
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

        {/* 4 Factory Highlights (Direct manufacturer prices, Food-grade cardboard, Eco-friendly, Wholesale & Retail) */}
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

        {/* Interactive Custom Logo Mockup Previewer */}
        <div className="bg-white rounded-3xl border-2 border-[#D8C2A6] shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#8C5E35] bg-[#F7EFE4] px-3 py-1 rounded-full">
                  {t.branding.simulator.badge}
                </span>
                <h3 className="text-2xl font-extrabold text-[#0F2547]">
                  {t.branding.simulator.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {t.branding.simulator.description}
                </p>
              </div>

              <div className="space-y-4">
                {/* Brand Name Input */}
                <div>
                  <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                    {t.branding.simulator.brandNameLabel}
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder={t.branding.simulator.brandNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm font-bold text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#0F2547]"
                  />
                </div>

                {/* Package Type Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                      {t.branding.simulator.packageTypeLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["cup", "box", "bag"] as SimPackageType[]).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPackageType(type)}
                          className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            packageType === type
                              ? "bg-[#0F2547] text-white border-[#0F2547]"
                              : "bg-[#FAF6F0] text-[#6E4B2A] border-[#E2D2BE] hover:border-[#8C5E35]"
                          }`}
                        >
                          {t.branding.simulator.packageTypes[type]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Finish Selector */}
                  <div>
                    <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                      {t.branding.simulator.finishLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["kraft", "white", "navy"] as SimFinishType[]).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFinish(f)}
                          className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            finish === f
                              ? "bg-[#8C5E35] text-white border-[#8C5E35]"
                              : "bg-[#FAF6F0] text-[#6E4B2A] border-[#E2D2BE] hover:border-[#8C5E35]"
                          }`}
                        >
                          {t.branding.simulator.finishes[f]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Upload Logo File or Clear */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE4D4] text-[#0F2547] border border-[#C49A6C] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#8C5E35]" />
                    <span>{t.branding.simulator.uploadLogoBtn}</span>
                  </button>

                  {uploadedLogo && (
                    <button
                      type="button"
                      onClick={() => setUploadedLogo(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{t.branding.simulator.clearLogoBtn}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleQuoteRequest}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.branding.simulator.requestQuoteBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Preview Canvas Column */}
            <div className="lg:col-span-5 bg-[#0F2547] p-6 sm:p-8 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-xs text-[#DFBE99] font-semibold">
                <span>SUNPAK 2D STUDIO</span>
                <span className="uppercase">{finish} • {packageType}</span>
              </div>

              {/* Dynamic SVG Packaging Preview with User's Brand Name / Logo */}
              <div className="my-4 w-60 h-60 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center p-4 relative">
                {packageType === "cup" && (
                  <svg viewBox="0 0 220 220" className="w-full h-full">
                    <path
                      d="M68 48H152L139 188C138.5 192 135 195 131 195H89C85 195 81.5 192 81 188L68 48Z"
                      fill={finishColors.main}
                      stroke={finishColors.stroke}
                      strokeWidth="3"
                    />
                    <rect x="62" y="36" width="96" height="12" rx="4" fill="#1E293B" />
                    <path d="M70 36L76 24H144L150 36H70Z" fill="#334155" />
                    <circle
                      cx="110"
                      cy="118"
                      r="30"
                      fill={finishColors.badgeBg}
                    />
                    {!uploadedLogo && (
                      <text
                        x="110"
                        y="121"
                        textAnchor="middle"
                        fill={finishColors.badgeText}
                        fontSize="8.5"
                        fontWeight="800"
                      >
                        {(brandName || "YOUR LOGO").slice(0, 14)}
                      </text>
                    )}
                  </svg>
                )}

                {packageType === "box" && (
                  <svg viewBox="0 0 220 220" className="w-full h-full">
                    <path
                      d="M110 44L194 86L110 128L26 86L110 44Z"
                      fill={finishColors.main}
                      stroke={finishColors.stroke}
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M26 86L110 128V162L26 118V86Z"
                      fill={finishColors.shade}
                      stroke={finishColors.stroke}
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M194 86L110 128V162L194 118V86Z"
                      fill={finishColors.main}
                      stroke={finishColors.stroke}
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <ellipse
                      cx="110"
                      cy="86"
                      rx="38"
                      ry="20"
                      fill={finishColors.badgeBg}
                    />
                    {!uploadedLogo && (
                      <text
                        x="110"
                        y="89"
                        textAnchor="middle"
                        fill={finishColors.badgeText}
                        fontSize="8.5"
                        fontWeight="800"
                      >
                        {(brandName || "YOUR LOGO").slice(0, 14)}
                      </text>
                    )}
                  </svg>
                )}

                {packageType === "bag" && (
                  <svg viewBox="0 0 220 220" className="w-full h-full">
                    <path
                      d="M88 58C88 26 132 26 132 58"
                      stroke="#DFBE99"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect
                      x="62"
                      y="58"
                      width="96"
                      height="132"
                      rx="3"
                      fill={finishColors.main}
                      stroke={finishColors.stroke}
                      strokeWidth="3"
                    />
                    <rect
                      x="78"
                      y="94"
                      width="64"
                      height="56"
                      rx="8"
                      fill={finishColors.badgeBg}
                    />
                    {!uploadedLogo && (
                      <text
                        x="110"
                        y="125"
                        textAnchor="middle"
                        fill={finishColors.badgeText}
                        fontSize="8.5"
                        fontWeight="800"
                      >
                        {(brandName || "YOUR LOGO").slice(0, 14)}
                      </text>
                    )}
                  </svg>
                )}

                {/* Uploaded Image Overlay */}
                {uploadedLogo && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadedLogo}
                      alt="Uploaded custom logo"
                      className="w-14 h-14 object-contain rounded-full bg-white p-1 shadow-md"
                    />
                  </div>
                )}
              </div>

              <p className="text-[11px] text-slate-300 max-w-xs">
                {t.branding.simulator.previewCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

