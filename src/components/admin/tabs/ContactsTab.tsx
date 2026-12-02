"use client";

import React from "react";
import { ContactSettings, FooterSettings } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { Phone, Clock, MapPin, Mail, Navigation } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface ContactsTabProps {
  contacts: ContactSettings;
  footer?: FooterSettings;
  editLang: Language;
  onUpdateContacts: (contacts: ContactSettings) => void;
  onUpdateFooter?: (footer: FooterSettings) => void;
}

export function ContactsTab({
  contacts,
  footer,
  editLang,
  onUpdateContacts,
  onUpdateFooter,
}: ContactsTabProps) {
  const updateField = <K extends keyof ContactSettings>(key: K, value: ContactSettings[K]) => {
    onUpdateContacts({
      ...contacts,
      [key]: value,
    });
  };

  const updateLocalizedField = (
    field: "address" | "locationDetail" | "workingHours",
    val: string
  ) => {
    onUpdateContacts({
      ...contacts,
      [field]: {
        ...contacts[field],
        [editLang]: val,
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E]">
            Əlaqə Məlumatları və Telefon Nömrələri
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Burada dəyişdirilən nömrələr və ünvan saytın bütün yerlərində (Header, Hero, Əlaqə forması, Xəritə, Footer) avtomatik yenilənir.
          </p>
        </div>

        {/* Phones & WhatsApp */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>Əsas Telefon (1-ci Nömrə)</span>
            </label>
            <input
              type="text"
              value={contacts.phonePrimary}
              onChange={(e) => updateField("phonePrimary", e.target.value)}
              placeholder="+994 50 795 17 87"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>İkinci Telefon (2-ci Nömrə)</span>
            </label>
            <input
              type="text"
              value={contacts.phoneSecondary}
              onChange={(e) => updateField("phoneSecondary", e.target.value)}
              placeholder="+994 55 395 17 87"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
              <WhatsAppIcon className="w-3.5 h-3.5 fill-[#1FA65D]" />
              <span>WhatsApp Nömrəsi (Beynəlxalq format, boşluqsuz)</span>
            </label>
            <input
              type="text"
              value={contacts.whatsappNumber}
              onChange={(e) => updateField("whatsappNumber", e.target.value)}
              placeholder="994507951787"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              Bütün WhatsApp düymələri bu nömrəyə yönləndirilir (məsələn: 994507951787).
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>E-poçt Ünvanı</span>
            </label>
            <input
              type="email"
              value={contacts.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="info@sunpak.az"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>
        </div>

        {/* Working Hours */}
        <div className="pt-2">
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#E5A83B]" />
            <span>İş Saatları ({editLang.toUpperCase()})</span>
          </label>
          <input
            type="text"
            value={contacts.workingHours[editLang] || ""}
            onChange={(e) => updateLocalizedField("workingHours", e.target.value)}
            placeholder="Bazar ertəsi – Şənbə: 09:00 – 19:00"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
          />
        </div>

        {/* Address and Location details */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            Baş Ofis və Xəritə Məlumatları
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Ünvan Mətni ({editLang.toUpperCase()})</span>
              </label>
              <input
                type="text"
                value={contacts.address[editLang] || ""}
                onChange={(e) => updateLocalizedField("address", e.target.value)}
                placeholder="Bakı şəhəri, Azərbaycan"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Ofis Təyinatı ({editLang.toUpperCase()})</span>
              </label>
              <input
                type="text"
                value={contacts.locationDetail[editLang] || ""}
                onChange={(e) => updateLocalizedField("locationDetail", e.target.value)}
                placeholder="Baş Ofis və Müştəri Xidmətləri Mərkəzi"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                GPS Koordinatları
              </label>
              <input
                type="text"
                value={contacts.coordinates}
                onChange={(e) => updateField("coordinates", e.target.value)}
                placeholder="40°24'55.8&quot;N 49°50'56.4&quot;E"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                Google Maps Linki
              </label>
              <input
                type="text"
                value={contacts.mapsUrl}
                onChange={(e) => updateField("mapsUrl", e.target.value)}
                placeholder="https://www.google.com/maps/place/..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs text-[#2B3A4E]"
              />
            </div>
          </div>
        </div>

        {/* Footer Settings */}
        {footer && onUpdateFooter && (
          <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
            <h4 className="text-sm font-extrabold text-[#2B3A4E]">
              Saytın Alt Hissəsi (Footer) Mətnləri
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                  Şirkət Sloqanı ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={footer.companyTagline?.[editLang] || ""}
                  onChange={(e) =>
                    onUpdateFooter({
                      ...footer,
                      companyTagline: {
                        ...footer.companyTagline,
                        [editLang]: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                  Copyright Mətni
                </label>
                <input
                  type="text"
                  value={footer.copyright || ""}
                  onChange={(e) =>
                    onUpdateFooter({
                      ...footer,
                      copyright: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
                Footer Qısa Təsvir ({editLang.toUpperCase()})
              </label>
              <textarea
                rows={2}
                value={footer.description?.[editLang] || ""}
                onChange={(e) =>
                  onUpdateFooter({
                    ...footer,
                    description: {
                      ...footer.description,
                      [editLang]: e.target.value,
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

