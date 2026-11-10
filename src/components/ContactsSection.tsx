"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Phone, Clock, MessageCircle, Send } from "lucide-react";

export function ContactsSection() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("coffee-cups");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoryLabel =
      t.catalog.categories[category as keyof typeof t.catalog.categories] ||
      category;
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
      className="py-20 bg-gradient-to-b from-[#FAF6F0] to-[#F3E9DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F2547] text-[#DFBE99] text-xs font-extrabold tracking-wider uppercase">
            {t.contacts.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2547] tracking-tight">
            {t.contacts.title}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            {t.contacts.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0F2547] text-white rounded-3xl p-7 sm:p-9 shadow-xl border-2 border-[#C49A6C] space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  {t.header.companyName}
                </h3>
                <p className="text-sm text-[#DFBE99] font-semibold mt-0.5">
                  {t.header.companyTagline}
                </p>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#DFBE99]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C49A6C]">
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
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#DFBE99]">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C49A6C]">
                    {t.contacts.phoneLabel}
                  </div>
                  <div>
                    <a
                      href="tel:+994507951787"
                      className="block text-lg font-extrabold text-white hover:text-[#DFBE99] transition-colors"
                    >
                      +994 50 795 17 87
                    </a>
                    <a
                      href="tel:+994554823264"
                      className="block text-lg font-extrabold text-white hover:text-[#DFBE99] transition-colors"
                    >
                      +994 55 482 32 64
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#DFBE99]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C49A6C]">
                    {t.contacts.workingHoursLabel}
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {t.contacts.workingHoursValue}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp & Call Buttons */}
            <div className="space-y-3 pt-4 border-t border-white/15">
              <a
                href="https://wa.me/994507951787"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm py-3.5 px-5 rounded-xl shadow-md transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.contacts.whatsappDirectBtn} (+994 50 795 17 87)</span>
              </a>

              <a
                href="tel:+994554823264"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-[#DFBE99] font-bold text-sm py-3 px-5 rounded-xl border border-white/15 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{t.contacts.callNowBtn}: +994 55 482 32 64</span>
              </a>
            </div>
          </div>

          {/* Right Column: Quick WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border-2 border-[#DECBB2] shadow-md">
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-[#0F2547]">
                {t.contacts.form.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {t.contacts.form.subtitle}
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                    {t.contacts.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contacts.form.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#8C5E35]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                    {t.contacts.form.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contacts.form.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#8C5E35]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                    {t.contacts.form.productTypeLabel}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm font-semibold text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#8C5E35]"
                  >
                    <option value="coffee-cups">
                      {t.catalog.categories["coffee-cups"]}
                    </option>
                    <option value="cardboard-boxes">
                      {t.catalog.categories["cardboard-boxes"]}
                    </option>
                    <option value="kraft-bags">
                      {t.catalog.categories["kraft-bags"]}
                    </option>
                    <option value="cocktail-cups">
                      {t.catalog.categories["cocktail-cups"]}
                    </option>
                    <option value="accessories">
                      {t.catalog.categories["accessories"]}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                    {t.contacts.form.quantityLabel}
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={t.contacts.form.quantityPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#8C5E35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2547] mb-1.5">
                  {t.contacts.form.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.contacts.form.notesPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D8C2A6] text-sm text-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#8C5E35]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0F2547] hover:bg-[#8C5E35] text-white font-bold text-sm sm:text-base py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.contacts.form.submitWhatsappBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

