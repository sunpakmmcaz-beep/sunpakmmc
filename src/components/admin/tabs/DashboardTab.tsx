"use client";

import React from "react";
import { SiteContent } from "@/lib/defaultContent";
import { AdminTab } from "../AdminSidebar";
import {
  Package,
  PhoneCall,
  Sparkles,
  Calculator,
  HelpCircle,
  Image as ImageIcon,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface DashboardTabProps {
  content: SiteContent;
  onNavigate: (tab: AdminTab) => void;
}

export function DashboardTab({ content, onNavigate }: DashboardTabProps) {
  const products = content.products || [];
  const customLogoCount = products.filter((p) => p.customLogo).length;

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E2B3A] via-[#2B3A4E] to-[#16212D] text-white p-7 sm:p-9 shadow-xl border-2 border-[#E5A83B]/40">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5A83B]/20 text-[#E5A83B] border border-[#E5A83B]/30 text-xs font-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SUNPAK MMC İdarəetmə Mərkəzi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Xoş gəlmisiniz! Saytınızı tam nəzarətdə saxlayın
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Buradan saytın bütün məhsullarını, qiymətlərini, əlaqə nömrələrini, ünvan məlumatlarını, ana səhifə başlıqlarını və şəkilləri dərhal yeniləyə bilərsiniz.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("products")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs shadow-md transition-all cursor-pointer"
            >
              <Package className="w-4 h-4" />
              <span>Məhsulları idarə et</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-[#E5A83B]" />
              <span>Saytı canlı aç</span>
            </a>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-80 h-80 rounded-full bg-[#E5A83B]/10 blur-3xl pointer-events-none" />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div
          onClick={() => onNavigate("products")}
          className="bg-white rounded-2xl p-5 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Kataloq Məhsulları
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#E5A83B] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-[#2B3A4E]">
            {products.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>{customLogoCount} loqolu məhsul aktiv</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div
          onClick={() => onNavigate("contacts")}
          className="bg-white rounded-2xl p-5 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Əlaqə Nömrələri
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#E5A83B] flex items-center justify-center group-hover:scale-110 transition-transform">
              <PhoneCall className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-lg font-black text-[#2B3A4E] truncate">
            {content.contacts.phonePrimary}
          </div>
          <div className="mt-1 text-xs text-slate-500 truncate">
            2-ci: {content.contacts.phoneSecondary}
          </div>
        </div>

        {/* Metric 3 */}
        <div
          onClick={() => onNavigate("calculator")}
          className="bg-white rounded-2xl p-5 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Kalkulyator kateqoriyaları
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#E5A83B] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-[#2B3A4E]">
            {content.calculator?.categories?.length || 6}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {content.calculator?.printOptions?.length || 4} çap formatı
          </div>
        </div>

        {/* Metric 4 */}
        <div
          onClick={() => onNavigate("faqs")}
          className="bg-white rounded-2xl p-5 border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              FAQ Sualları
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#E5A83B] flex items-center justify-center group-hover:scale-110 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-[#2B3A4E]">
            {content.faqs?.length || 5}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            3 dildə cavablar aktivdir
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="space-y-4">
        <h3 className="text-base font-black text-[#2B3A4E] uppercase tracking-wider">
          Tez Giriş və Bölmələr
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate("products")}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#EAE2D5] hover:border-[#E5A83B] shadow-2xs hover:shadow-md transition-all text-left cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[#2B3A4E] group-hover:text-[#E5A83B] transition-colors flex items-center gap-1.5">
                <span>Məhsulları redaktə et</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Yeni qablaşdırma əlavə edin, şəkillərini, ölçülərini və xüsusiyyətlərini dəyişin.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate("contacts")}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#EAE2D5] hover:border-[#E5A83B] shadow-2xs hover:shadow-md transition-all text-left cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[#2B3A4E] group-hover:text-[#E5A83B] transition-colors flex items-center gap-1.5">
                <span>Əlaqə və Lokasiya</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Telefon nömrələrini, WhatsApp ünvanını, iş qrafikini və xəritə koordinatlarını tənzimləyin.
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate("hero")}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#EAE2D5] hover:border-[#E5A83B] shadow-2xs hover:shadow-md transition-all text-left cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[#2B3A4E] group-hover:text-[#E5A83B] transition-colors flex items-center gap-1.5">
                <span>Ana Səhifə Başlıqları</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Saytın ilk açılış mətnlərini, şüarlarını və statistika rəqəmlərini 3 dildə yeniləyin.
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

