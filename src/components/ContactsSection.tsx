"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ChevronDown, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteData } from "@/context/SiteDataContext";
import { getLocalizedValue } from "@/data/categories";

export function ContactsSection() {
  const { language, t } = useLanguage();
  const { content, categories } = useSiteData();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(categories[0]?.id || "coffee-cups");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCategoryDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedCategoryObj = categories.find((c) => c.id === category);
  const selectedCategoryLabel = selectedCategoryObj
    ? getLocalizedValue(selectedCategoryObj.name, language)
    : t.catalog.categories[category] || category;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryLabel = selectedCategoryLabel;
    const message = [
      `Salam SUNPAK MMC! Saytdan yeni sifariş sorğusu:`,
      `• Müştəri / Şirkət: ${name || "-"}`,
      `• Əlaqə nömrəsi: ${phone || "-"}`,
      `• Kateqoriya: ${categoryLabel}`,
      `• Miqdar: ${quantity || "-"}`,
      `• Qeyd: ${notes || "-"}`,
    ].join("\n");

    const whatsappNum = content.contacts?.whatsappNumber || "994507951787";

    window.open(
      `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contacts"
      className="section-phi bg-gradient-to-b from-[#FAF8F5] to-[#F3EBDD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading (Golden Ratio Typography & Fibonacci Spacing) */}
        <ScrollReveal direction="up" distance={21}>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-[34px] lg:mb-[55px]">
            <span className="inline-block px-[13px] py-[5px] rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-extrabold tracking-wider uppercase">
              {t.contacts.sectionBadge}
            </span>
            <h2 className="section-title-phi font-extrabold text-[#2B3A4E] tracking-tight">
              {t.contacts.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
              {t.contacts.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Quick WhatsApp Inquiry Form (Centered) */}
        <div className="max-w-3xl mx-auto">
          <ScrollReveal delay={120} direction="up" distance={21}>
            <div className="bg-white rounded-[21px] p-[21px] sm:p-[34px] border-2 border-[#EAE2D5] shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-extrabold text-[#2B3A4E]">
                  {t.contacts.form.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {t.contacts.form.subtitle}
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                    {t.contacts.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contacts.form.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                    {t.contacts.form.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contacts.form.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Custom Branded Category Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                    {t.contacts.form.productTypeLabel}
                  </label>

                  <button
                    type="button"
                    onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border text-left flex items-center justify-between text-sm font-semibold transition-all cursor-pointer ${
                      isCategoryDropdownOpen
                        ? "border-[#E5A83B] ring-2 ring-[#E5A83B]/20 bg-white"
                        : "border-[#EAE2D5] hover:border-[#E5A83B]"
                    }`}
                  >
                    <span className="text-[#2B3A4E] truncate">
                      {selectedCategoryLabel}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E5A83B] shrink-0 transition-transform duration-200 ${
                        isCategoryDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isCategoryDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border-2 border-[#E5A83B] rounded-2xl shadow-xl p-1.5 space-y-1 backdrop-blur-md animate-in fade-in slide-in-from-top-1 max-h-64 overflow-y-auto">
                      {categories.map((cat) => {
                        const isSelected = cat.id === category;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setCategory(cat.id);
                              setIsCategoryDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#2B3A4E] text-[#E5A83B] shadow-xs"
                                : "text-[#2B3A4E] hover:bg-[#FAF3E3] hover:text-[#C88D25]"
                            }`}
                          >
                            <span>{getLocalizedValue(cat.name, language)}</span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-[#E5A83B] stroke-[2.5]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                    {t.contacts.form.quantityLabel}
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={t.contacts.form.quantityPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                  {t.contacts.form.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.contacts.form.notesPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white transition-all font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#2B3A4E] hover:bg-[#1FA65D] hover:text-white text-white font-bold text-sm sm:text-base py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.99] group"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current text-[#1FA65D] group-hover:text-white transition-colors" />
                <span>{t.contacts.form.submitWhatsappBtn}</span>
              </button>
            </form>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
