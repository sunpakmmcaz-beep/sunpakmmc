"use client";

import React from "react";
import { CalculatorSettings, CalculatorPrintOption } from "@/lib/defaultContent";
import { ProductItem, formatPriceAZN } from "@/data/products";
import { Language } from "@/i18n/translations";
import { Calculator, Package, ArrowRight } from "lucide-react";

interface CalculatorTabProps {
  calculator: CalculatorSettings;
  products: ProductItem[];
  editLang: Language;
  onUpdateCalculator: (calc: CalculatorSettings) => void;
  onGoToProducts: () => void;
}

export function CalculatorTab({
  calculator,
  products,
  editLang,
  onUpdateCalculator,
  onGoToProducts,
}: CalculatorTabProps) {
  const printOptions = calculator.printOptions || [];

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
    <div className="space-y-6 max-w-5xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#E5A83B]" />
              <span>Onlayn Qiymət Kalkulyatoru Tənzimləmələri</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kalkulyator saytdakı real kataloq məhsulları ilə sinxronlaşdırılıb. Buradan loqo çapı əlavə qiymətlərini və xəbərdarlıq mətnini idarə edə bilərsiniz.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToProducts}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF3E3] hover:bg-[#E5A83B]/20 border border-[#E5A83B]/40 text-[#2B3A4E] font-extrabold text-xs cursor-pointer shrink-0 transition-all"
          >
            <Package className="w-4 h-4 text-[#C88D25]" />
            <span>Məhsul qiymətlərini dəyiş</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Synced Real Catalog Products Overview */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold text-[#2B3A4E]">
              Kalkulyatora Qoşulu Real Məhsullar ({products.length})
            </h4>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              Avtomatik sinxronizasiya aktivdir
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[260px] overflow-y-auto p-1">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold text-[#C93B2B]">
                    #{prod.code} · Min: {prod.minOrder || 100}
                  </div>
                  <div className="text-xs font-extrabold text-[#2B3A4E] truncate">
                    {prod.title[editLang] || prod.title.az}
                  </div>
                </div>
                <span className="text-xs font-black text-[#C88D25] shrink-0">
                  {formatPriceAZN(prod.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Print options (Live connected to PriceCalculator) */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-3">
          <div>
            <h4 className="text-sm font-extrabold text-[#2B3A4E]">
              Loqo Çapı Seçimləri və Əlavə Qiymətlər (AZN / vahid)
            </h4>
            <p className="text-[11px] text-slate-500">
              Dəyişikliklər saytdakı kalkulyatorda dərhal hesablamaya təsir edir.
            </p>
          </div>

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
                      min="0"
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
