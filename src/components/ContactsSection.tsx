"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryId } from "@/i18n/translations";
import { MapPin, Phone, Clock, ChevronDown, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactsSection() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<CategoryId>("coffee-cups");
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

  const categoryOptions: CategoryId[] = [
    "coffee-cups",
    "cardboard-boxes",
    "kraft-bags",
    "cocktail-cups",
    "accessories",
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryLabel = t.catalog.categories[category];
    const message = [
      `Salam SUNPAK MMC! Saytdan yeni sifariş sorğusu:`,
      `• Müştəri / Şirkət: ${name || "-"}`,
      `• Əlaqə nömrəsi: ${phone || "-"}`,
      `• Kateqoriya: ${categoryLabel}`,
      `• Miqdar: ${quantity || "-"}`,
      `• Qeyd: ${notes || "-"}`,
    ].join("\n");

    window.open(
      `https://wa.me/994507951787?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contacts"
      className="py-20 bg-gradient-to-b from-[#FAF8F5] to-[#F3EBDD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal direction="up" distance={24}>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-extrabold tracking-wider uppercase">
              {t.contacts.sectionBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B3A4E] tracking-tight">
              {t.contacts.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {t.contacts.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 h-full">
            <ScrollReveal delay={100} direction="up" distance={24} className="h-full">
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] text-white rounded-3xl p-7 sm:p-9 shadow-xl border-2 border-[#E5A83B] space-y-8 h-full">
                <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  {t.header.companyName}
                </h3>
                <p className="text-sm text-[#E5A83B] font-semibold mt-0.5">
                  {t.header.companyTagline}
                </p>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E5A83B]">
                    {t.contacts.locationLabel}
                  </div>
                  <div className="text-base font-extrabold text-white mt-0.5">
                    {t.contacts.locationValue}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    {t.contacts.locationDetail}
                  </div>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E5A83B]">
                    {t.contacts.phoneLabel}
                  </div>
                  <div className="space-y-1">
                    <a
                      href="tel:+994507951787"
                      className="block text-lg font-extrabold text-white hover:text-[#E5A83B] transition-colors"
                    >
                      +994 50 795 17 87
                    </a>
                    <a
                      href="tel:+994553951787"
                      className="block text-lg font-extrabold text-white hover:text-[#E5A83B] transition-colors"
                    >
                      +994 55 395 17 87
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E5A83B]">
                    {t.contacts.workingHoursLabel}
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {t.contacts.workingHoursValue}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp & Call Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-white/15">
              <a
                href="https://wa.me/994507951787"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-base py-3.5 px-5 rounded-xl shadow-md transition-all active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+994507951787"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-[#E5A83B] font-extrabold text-base py-3 px-5 rounded-xl border border-white/15 transition-all"
              >
                <Phone className="w-4.5 h-4.5" />
                <span>+994 50 795 17 87</span>
              </a>

              <a
                href="tel:+994553951787"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-[#E5A83B] font-extrabold text-base py-3 px-5 rounded-xl border border-white/15 transition-all"
              >
                <Phone className="w-4.5 h-4.5" />
                <span>+994 55 395 17 87</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>

          {/* Right Column: Quick WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 h-full">
            <ScrollReveal delay={180} direction="up" distance={24} className="h-full">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border-2 border-[#EAE2D5] shadow-md h-full">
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
                      {t.catalog.categories[category]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E5A83B] shrink-0 transition-transform duration-200 ${
                        isCategoryDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isCategoryDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border-2 border-[#E5A83B] rounded-2xl shadow-xl p-1.5 space-y-1 backdrop-blur-md animate-in fade-in slide-in-from-top-1">
                      {categoryOptions.map((catId) => {
                        const isSelected = catId === category;
                        return (
                          <button
                            key={catId}
                            type="button"
                            onClick={() => {
                              setCategory(catId);
                              setIsCategoryDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#2B3A4E] text-[#E5A83B] shadow-xs"
                                : "text-[#2B3A4E] hover:bg-[#FAF3E3] hover:text-[#C88D25]"
                            }`}
                          >
                            <span>{t.catalog.categories[catId]}</span>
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
      </div>
    </section>
  );
}
