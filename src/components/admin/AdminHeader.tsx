"use client";

import React from "react";
import { Language } from "@/i18n/translations";
import {
  Menu,
  Save,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Globe,
} from "lucide-react";

interface AdminHeaderProps {
  tabTitle: string;
  tabSubtitle: string;
  editLang: Language;
  onSetEditLang: (lang: Language) => void;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  onSave: () => void;
  onLogout: () => void;
  onOpenMobileMenu: () => void;
}

export function AdminHeader({
  tabTitle,
  tabSubtitle,
  editLang,
  onSetEditLang,
  isSaving,
  hasUnsavedChanges,
  onSave,
  onLogout,
  onOpenMobileMenu,
}: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAE2D5] px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
      {/* Left: Mobile menu toggle & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 -ml-2 rounded-xl text-[#2B3A4E] hover:bg-[#FAF8F5] lg:hidden cursor-pointer shrink-0"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-black text-[#2B3A4E] leading-tight truncate">
            {tabTitle}
          </h1>
          <p className="text-xs text-slate-500 hidden sm:block truncate">
            {tabSubtitle}
          </p>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Language Tabs for Multi-language Content */}
        <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#EAE2D5] shrink-0">
          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 pl-2.5 pr-2.5 mr-0.5 border-r border-[#EAE2D5] whitespace-nowrap shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#E5A83B] shrink-0" />
            <span>
              {editLang === "ru" ? "Язык:" : editLang === "en" ? "Lang:" : "Dillər:"}
            </span>
          </span>
          {(["az", "ru", "en"] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onSetEditLang(lang)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase transition-all cursor-pointer shrink-0 ${
                editLang === lang
                  ? "bg-[#2B3A4E] text-[#E5A83B] shadow-xs"
                  : "text-slate-600 hover:text-[#2B3A4E]"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* View Live Website */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#2B3A4E] bg-white border border-[#EAE2D5] hover:bg-[#FAF8F5] hover:border-[#E5A83B] transition-all shadow-2xs"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#E5A83B]" />
          <span>Sayta baxış</span>
        </a>

        {/* Save Button */}
        <button
          onClick={onSave}
          disabled={isSaving}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer active:scale-[0.98] shadow-md ${
            hasUnsavedChanges
              ? "bg-[#1FA65D] hover:bg-[#178C4D] text-white shadow-emerald-500/20 animate-pulse"
              : "bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white"
          }`}
        >
          {isSaving ? (
            <span>Saxlanılır...</span>
          ) : (
            <>
              <Save className="w-4 h-4 text-[#E5A83B]" />
              <span>{hasUnsavedChanges ? "Dəyişiklikləri saxla" : "Saxlanıldı"}</span>
            </>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          title="Çıxış"
          className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5" />
        </button>
      </div>
    </header>
  );
}

