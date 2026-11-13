"use client";

import React from "react";
import { BrandingSettings } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { Layers } from "lucide-react";

interface BrandingTabProps {
  branding: BrandingSettings;
  editLang: Language;
  onUpdateBranding: (branding: BrandingSettings) => void;
}

export function BrandingTab({
  branding,
  editLang,
  onUpdateBranding,
}: BrandingTabProps) {
  const steps = branding.steps || [];

  const updateLocalized = (
    field: "badge" | "title" | "subtitle",
    val: string
  ) => {
    onUpdateBranding({
      ...branding,
      [field]: {
        ...branding[field],
        [editLang]: val,
      },
    });
  };

  const updateStep = (index: number, field: "title" | "desc", val: string) => {
    const list = [...steps];
    list[index] = {
      ...list[index],
      [field]: {
        ...list[index][field],
        [editLang]: val,
      },
    };
    onUpdateBranding({ ...branding, steps: list });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#E5A83B]" />
            <span>Fərdi Brendinq və 4 Mərhələli Proses</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Müştərinin sifarişdən təhvil almağa qədər keçdiyi addımlar və brendinq xidmətləri ({editLang.toUpperCase()}).
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Bölmə Başlığı ({editLang.toUpperCase()})
          </label>
          <input
            type="text"
            value={branding.title[editLang] || ""}
            onChange={(e) => updateLocalized("title", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Alt Təsvir ({editLang.toUpperCase()})
          </label>
          <textarea
            rows={2}
            value={branding.subtitle[editLang] || ""}
            onChange={(e) => updateLocalized("subtitle", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700"
          />
        </div>

        <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            4 İstehsal Mərhələsi
          </h4>

          <div className="space-y-3">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#2B3A4E] text-[#E5A83B] text-xs font-black flex items-center justify-center">
                    {step.number}
                  </span>
                  <input
                    type="text"
                    value={step.title[editLang] || ""}
                    onChange={(e) => updateStep(idx, "title", e.target.value)}
                    placeholder="Mərhələ adı"
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={step.desc[editLang] || ""}
                  onChange={(e) => updateStep(idx, "desc", e.target.value)}
                  placeholder="Mərhələ təsviri"
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-slate-600"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

