"use client";

import React from "react";
import { CalculatorSettings, CalculatorCategory, CalculatorPrintOption } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { Calculator, DollarSign, Plus, Trash2 } from "lucide-react";

interface CalculatorTabProps {
  calculator: CalculatorSettings;
  editLang: Language;
  onUpdateCalculator: (calc: CalculatorSettings) => void;
}

export function CalculatorTab({
  calculator,
  editLang,
  onUpdateCalculator,
}: CalculatorTabProps) {
  const categories = calculator.categories || [];
  const printOptions = calculator.printOptions || [];

  const handleUpdateCategory = (index: number, updated: CalculatorCategory) => {
    const list = [...categories];
    list[index] = updated;
    onUpdateCalculator({ ...calculator, categories: list });
  };

  const handleUpdatePrintOption = (index: number, updated: CalculatorPrintOption) => {
    const list = [...printOptions];
    list[index] = updated;
    onUpdateCalculator({ ...calculator, printOptions: list });
  };

  const handleUpdateNote = (val: string) => {
    onUpdateCalculator({
      ...calculator,
      note: {
        ...calculator.note,
        [editLang]: val,
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#E5A83B]" />
            <span>Onlayn Qiymət Kalkulyatoru Tənzimləmələri</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Məhsul kateqoriyaları üzrə baza vahid qiymətləri (AZN) və loqo çapı üçün əlavə dəyərlər.
          </p>
        </div>

        {/* Categories table */}
        <div className="space-y-3">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            Məhsul Növləri və Baza Qiymətlər
          </h4>

          <div className="space-y-3">
            {categories.map((cat, idx) => (
              <div
                key={cat.id || idx}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-6">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Adı ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={cat.name[editLang] || cat.name.az || ""}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          ...cat,
                          name: { ...cat.name, [editLang]: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Baza Qiymət (AZN)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.001"
                        value={cat.basePrice}
                        onChange={(e) =>
                          handleUpdateCategory(idx, {
                            ...cat,
                            basePrice: parseFloat(e.target.value) || 0,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                        AZN
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Min. Tiraj (ədəd)
                    </label>
                    <input
                      type="number"
                      step="100"
                      value={cat.minQty}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          ...cat,
                          minQty: parseInt(e.target.value, 10) || 500,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Ölçülər (vergüllə ayrılmış)
                  </label>
                  <input
                    type="text"
                    value={cat.sizes?.join(", ") || ""}
                    onChange={(e) =>
                      handleUpdateCategory(idx, {
                        ...cat,
                        sizes: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="250 ml, 350 ml, 450 ml"
                    className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs text-slate-600 font-medium"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Print options */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-3">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            Çap Seçimləri və Əlavə Qiymətlər (AZN / ədəd)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {printOptions.map((opt, idx) => (
              <div
                key={opt.id || idx}
                className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5A83B]">
                    ID: {opt.id}
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={opt.name[editLang] || opt.name.az || ""}
                    onChange={(e) =>
                      handleUpdatePrintOption(idx, {
                        ...opt,
                        name: { ...opt.name, [editLang]: e.target.value },
                      })
                    }
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                  <div className="relative w-28">
                    <input
                      type="number"
                      step="0.001"
                      value={opt.surcharge}
                      onChange={(e) =>
                        handleUpdatePrintOption(idx, {
                          ...opt,
                          surcharge: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-black text-[#2B3A4E]"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                      AZN
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer note */}
        <div className="pt-4 border-t border-[#EAE2D5]">
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Xəbərdarlıq / Qeyd Mətni ({editLang.toUpperCase()})
          </label>
          <textarea
            rows={2}
            value={calculator.note[editLang] || ""}
            onChange={(e) => handleUpdateNote(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700 leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}

