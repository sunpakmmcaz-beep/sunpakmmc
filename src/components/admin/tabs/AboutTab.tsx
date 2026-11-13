"use client";

import React from "react";
import { AboutSettings } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { Building2 } from "lucide-react";

interface AboutTabProps {
  about: AboutSettings;
  editLang: Language;
  onUpdateAbout: (about: AboutSettings) => void;
}

export function AboutTab({ about, editLang, onUpdateAbout }: AboutTabProps) {
  const features = about.features || [];
  const paragraphs = about.paragraphs[editLang] || about.paragraphs.az || [];

  const updateTitle = (val: string) => {
    onUpdateAbout({
      ...about,
      title: {
        ...about.title,
        [editLang]: val,
      },
    });
  };

  const updateParagraph = (index: number, val: string) => {
    const list = [...paragraphs];
    list[index] = val;
    onUpdateAbout({
      ...about,
      paragraphs: {
        ...about.paragraphs,
        [editLang]: list,
      },
    });
  };

  const updateFeature = (
    index: number,
    field: "title" | "desc",
    val: string
  ) => {
    const list = [...features];
    list[index] = {
      ...list[index],
      [field]: {
        ...list[index][field],
        [editLang]: val,
      },
    };
    onUpdateAbout({ ...about, features: list });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#E5A83B]" />
            <span>«Haqqımızda» və Üstünlüklər Bloku</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Fabrik haqqında məlumatlar, istehsal prinsipləri və əsas rəqabət üstünlükləri ({editLang.toUpperCase()}).
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Bölmə Başlığı ({editLang.toUpperCase()})
          </label>
          <input
            type="text"
            value={about.title[editLang] || ""}
            onChange={(e) => updateTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
          />
        </div>

        {/* Paragraphs */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-[#2B3A4E]">
            Mətn Paraqrafları ({editLang.toUpperCase()})
          </label>
          {paragraphs.map((p, idx) => (
            <textarea
              key={idx}
              rows={3}
              value={p}
              onChange={(e) => updateParagraph(idx, e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700"
            />
          ))}
        </div>

        {/* 4 Features */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            4 Əsas Üstünlük Kartı
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2"
              >
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Kart #{idx + 1}
                </label>
                <input
                  type="text"
                  value={feat.title[editLang] || ""}
                  onChange={(e) => updateFeature(idx, "title", e.target.value)}
                  placeholder="Üstünlük başlığı"
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                />
                <textarea
                  rows={2}
                  value={feat.desc[editLang] || ""}
                  onChange={(e) => updateFeature(idx, "desc", e.target.value)}
                  placeholder="Üstünlük təsviri"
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

