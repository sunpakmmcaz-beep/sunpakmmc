"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { ChevronDown, HelpCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FaqSection() {
  const { language } = useLanguage();
  const { faqs, content } = useSiteData();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const titles = {
    az: {
      badge: "TEZ-TEZ VERİLƏN SUALLAR (FAQ)",
      title: "Sifariş və İstehsalat Haqqında Ətraflı",
      subtitle:
        "Minimum sifariş miqdarı, çatdırılma və loqotip çapı ilə bağlı ən çox soruşulan sualların cavabları.",
      moreQuestions: "Başqa sualınız var? Bizimlə birbaşa əlaqə saxlayın:",
      askWhatsapp: "WhatsApp-da sual ver",
    },
    en: {
      badge: "FREQUENTLY ASKED QUESTIONS (FAQ)",
      title: "Everything You Need to Know About Ordering & Production",
      subtitle:
        "Clear answers regarding minimum order quantities, delivery terms, materials, and logo printing.",
      moreQuestions: "Have more questions? Speak directly with our production manager:",
      askWhatsapp: "Ask on WhatsApp",
    },
    ru: {
      badge: "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ (FAQ)",
      title: "Все о заказе, производстве и доставке упаковки",
      subtitle:
        "Ответы на популярные вопросы о минимальном тираже, сроках брендирования и пищевых сертификатах.",
      moreQuestions: "Остались вопросы? Свяжитесь напрямую с менеджером производства:",
      askWhatsapp: "Задать вопрос в WhatsApp",
    },
  }[language];

  return (
    <section className="py-20 bg-white border-b border-[#EAE2D5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={24}>
          <div className="text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-xs font-extrabold tracking-wider uppercase">
              <HelpCircle className="w-3.5 h-3.5" />
              {titles.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B3A4E] tracking-tight">
              {titles.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {titles.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const q = item.question[language] || item.question.az;
            const a = item.answer[language] || item.answer.az;

            return (
              <ScrollReveal
                key={index}
                delay={index * 50}
                direction="up"
                distance={18}
              >
                <div
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-[#FAF8F5] border-[#E5A83B] shadow-xs"
                      : "bg-white border-[#EAE2D5] hover:border-[#E5A83B]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer gap-4"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#2B3A4E]">
                      {q}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#2B3A4E] text-[#E5A83B] rotate-180"
                          : "bg-[#FAF8F5] text-[#2B3A4E] border border-[#EAE2D5]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-[#EAE2D5] pt-4">
                      {a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <ScrollReveal delay={150} direction="up" distance={20}>
          <div className="mt-10 p-6 rounded-2xl bg-[#2B3A4E] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left text-sm sm:text-base text-slate-200 font-semibold">
              {titles.moreQuestions}
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Salam%20SUNPAK%20MMC!%20Sual%C4%B1m%20var:`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md shrink-0 active:scale-[0.99]"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>{titles.askWhatsapp}</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

