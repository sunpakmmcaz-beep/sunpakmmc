"use client";

import React, { useState } from "react";
import { FaqItem } from "@/data/faqs";
import { Language } from "@/i18n/translations";
import { HelpCircle, Plus, Trash2, Edit2, Check, X } from "lucide-react";

interface FaqsTabProps {
  faqs: FaqItem[];
  editLang: Language;
  onUpdateFaqs: (faqs: FaqItem[]) => void;
}

export function FaqsTab({ faqs, editLang, onUpdateFaqs }: FaqsTabProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<FaqItem | null>(null);

  const handleAddNew = () => {
    const newItem: FaqItem = {
      question: {
        az: "Yeni sual mətni",
        ru: "Новый вопрос",
        en: "New question text",
      },
      answer: {
        az: "Yeni sualın ətraflı cavabı.",
        ru: "Подробный ответ на вопрос.",
        en: "Detailed answer to the question.",
      },
    };
    onUpdateFaqs([...faqs, newItem]);
    setEditingIndex(faqs.length);
    setEditItem(newItem);
  };

  const handleSaveEdit = () => {
    if (editingIndex === null || !editItem) return;
    const list = [...faqs];
    list[editingIndex] = editItem;
    onUpdateFaqs(list);
    setEditingIndex(null);
    setEditItem(null);
  };

  const handleDelete = (index: number) => {
    if (confirm("Bu FAQ sualını silmək istədiyinizdən əminsiniz?")) {
      onUpdateFaqs(faqs.filter((_, idx) => idx !== index));
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#E5A83B]" />
              <span>Tez-tez Verilən Suallar (FAQ)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Müştərilərin ən çox maraqlandığı sual və cavabların idarə edilməsi ({editLang.toUpperCase()}).
            </p>
          </div>

          <button
            onClick={handleAddNew}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Sual Əlavə Et</span>
          </button>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isEditing = editingIndex === idx;

            if (isEditing && editItem) {
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#FAF8F5] border-2 border-[#E5A83B] space-y-3"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                      Sual ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={editItem.question[editLang] || ""}
                      onChange={(e) =>
                        setEditItem({
                          ...editItem,
                          question: {
                            ...editItem.question,
                            [editLang]: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                      Cavab ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editItem.answer[editLang] || ""}
                      onChange={(e) =>
                        setEditItem({
                          ...editItem,
                          answer: {
                            ...editItem.answer,
                            [editLang]: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-slate-700"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => {
                        setEditingIndex(null);
                        setEditItem(null);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer"
                    >
                      Ləğv et
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="px-4 py-1.5 rounded-lg bg-[#1FA65D] text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Yadda saxla</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] flex items-start justify-between gap-4 hover:border-[#E5A83B] transition-all"
              >
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-black text-[#2B3A4E]">
                    #{idx + 1}. {faq.question[editLang] || faq.question.az}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {faq.answer[editLang] || faq.answer.az}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => {
                      setEditingIndex(idx);
                      setEditItem(faq);
                    }}
                    title="Redaktə et"
                    className="p-1.5 rounded-lg text-slate-600 hover:text-[#E5A83B] hover:bg-white transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(idx)}
                    title="Sil"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

