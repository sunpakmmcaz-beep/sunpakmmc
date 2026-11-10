"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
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

  const productPhotos: Record<SimPackageType, string> = {
    cup: "/images/products/blank-cup.jpg",
    box: "/images/products/mockup-box.jpg",
    bag: "/images/products/mockup-bag.jpg",
  };

  const finishOverlays: Record<SimFinishType, { filter: string; badgeBg: string; badgeText: string }> = {
    kraft: {
      filter: "sepia(0.4) saturate(1.2) brightness(0.95)",
      badgeBg: "rgba(223, 190, 153, 0.95)",
      badgeText: "#0F2547",
    },
    white: {
      filter: "grayscale(1) brightness(1.2) contrast(1.05)",
      badgeBg: "rgba(255, 255, 255, 0.95)",
      badgeText: "#0F2547",
    },
    navy: {
      filter: "hue-rotate(185deg) saturate(1.3) brightness(0.8)",
      badgeBg: "rgba(15, 37, 71, 0.95)",
      badgeText: "#DFBE99",
    },
  };

  // Perfectly centered on the physical product surfaces
  const mockupPlacements: Record<
    SimPackageType,
    {
      top: string;
      left: string;
      perspective: string;
      logoSize: string;
    }
  > = {
    cup: {
      top: "52%",
      left: "50%",
      perspective: "perspective(450px) rotateX(10deg)",
      logoSize: "w-28 h-28 max-w-[110px] max-h-[110px]",
    },
    box: {
      top: "44%",
      left: "56%",
      perspective: "perspective(500px) rotateX(40deg) rotateZ(-14deg)",
      logoSize: "w-32 h-32 max-w-[120px] max-h-[120px]",
    },
    bag: {
      top: "56%",
      left: "50%",
      perspective: "perspective(600px) rotateY(-3deg)",
      logoSize: "w-32 h-32 max-w-[120px] max-h-[120px]",
    },
  };

  const currentPlacement = mockupPlacements[packageType];
  const currentOverlay = finishOverlays[finish];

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

        {/* 3-Step Process Cards */}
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

        {/* Photorealistic Interactive Brand & Logo Previewer */}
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

            {/* Photorealistic Product Mockup Showcase Column */}
            <div className="lg:col-span-5 bg-[#0F2547] p-6 sm:p-8 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-xs text-[#DFBE99] font-semibold">
                <span>SUNPAK STUDIO MOCKUP</span>
                <span className="uppercase">{finish} • {packageType}</span>
              </div>

              {/* Realistic Photo Frame with Flat Realistic Logo Overlay */}
              <div className="my-4 w-72 h-72 sm:w-80 sm:h-80 relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black/40">
                {/* 1. Real Product Photograph */}
                <Image
                  src={productPhotos[packageType]}
                  alt="Packaging Mockup"
                  fill
                  sizes="320px"
                  className="object-cover transition-all duration-300"
                  style={{
                    filter: currentOverlay.filter,
                  }}
                />

                {/* Subtle soft lighting vignette */}
                <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/30 pointer-events-none" />

                {/* 2. Logo / Brand Name Mockup Layer with Perspective Mapping */}
                <div
                  className="absolute flex items-center justify-center transition-all duration-300 pointer-events-none"
                  style={{
                    top: currentPlacement.top,
                    left: currentPlacement.left,
                    transform: `translate(-50%, -50%) ${currentPlacement.perspective}`,
                  }}
                >
                  {uploadedLogo ? (
                    /* User-uploaded custom logo, properly blended and positioned flat */
                    <div className="relative p-1.5 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={uploadedLogo}
                        alt="Custom brand logo"
                        className={`${currentPlacement.logoSize} object-contain rounded-lg drop-shadow-md`}
                      />
                    </div>
                  ) : (
                    /* Default text logo badge styled seamlessly to packaging surface */
                    <div
                      className="px-4 py-2.5 rounded-xl shadow-md border border-white/20 flex flex-col items-center justify-center backdrop-blur-xs"
                      style={{
                        backgroundColor: currentOverlay.badgeBg,
                        color: currentOverlay.badgeText,
                      }}
                    >
                      <span className="text-xs sm:text-sm font-black tracking-wider uppercase text-center leading-tight">
                        {brandName || "YOUR LOGO"}
                      </span>
                      <span className="text-[9px] font-bold opacity-80 uppercase tracking-widest mt-0.5">
                        SUNPAK • BAKU
                      </span>
                    </div>
                  )}
                </div>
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
