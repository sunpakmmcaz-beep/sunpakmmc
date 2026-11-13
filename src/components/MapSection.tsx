"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, ExternalLink, Navigation, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const GOOGLE_MAPS_LOCATION_URL =
  "https://www.google.com/maps/place/40%C2%B024'55.8%22N+49%C2%B050'56.4%22E/@40.4154985,49.8464176,17z/data=!3m1!4b1!4m4!3m3!8m2!3d40.4154985!4d49.8489925?hl=ru&entry=ttu";

export function MapSection() {
  const { language } = useLanguage();

  const content = {
    az: {
      badge: "XƏRİTƏ VƏ ÜNVAN",
      title: "İstehsalat və Anbar Mərkəzimiz",
      subtitle:
        "Bakıdakı fabrik və anbarımıza yaxınlaşaraq məhsul nümunələri ilə yerində tanış ola və birbaşa sifariş verə bilərsiniz.",
      openInMaps: "Google Maps-də aç",
      routeBtn: "Marşrut qur",
      companyName: "SUNPAK MMC",
      companyTagline: "Karton Qutu və Qablaşdırma Fabriki",
      addressLabel: "Ünvan:",
      address: "Bakı şəhəri, Azərbaycan",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      workingHoursLabel: "İş vaxtı:",
      workingHours: "Bazar ertəsi – Şənbə: 09:00 – 19:00",
    },
    en: {
      badge: "MAP & LOCATION",
      title: "Our Factory & Warehouse Location",
      subtitle:
        "Visit our production facility and warehouse in Baku to inspect packaging samples and discuss wholesale orders.",
      openInMaps: "Open in Google Maps",
      routeBtn: "Get Directions",
      companyName: "SUNPAK MMC",
      companyTagline: "Cardboard Packaging Factory",
      addressLabel: "Address:",
      address: "Baku city, Azerbaijan",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      workingHoursLabel: "Working Hours:",
      workingHours: "Monday – Saturday: 09:00 – 19:00",
    },
    ru: {
      badge: "КАРТА И ЛОКАЦИЯ",
      title: "Наше производство и склад",
      subtitle:
        "Вы можете приехать на наше производство в Баку, ознакомиться с образцами продукции и оформить оптовый заказ на месте.",
      openInMaps: "Открыть в Google Maps",
      routeBtn: "Построить маршрут",
      companyName: "SUNPAK MMC",
      companyTagline: "Фабрика картонной упаковки",
      addressLabel: "Адрес:",
      address: "г. Баку, Азербайджан",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      workingHoursLabel: "Режим работы:",
      workingHours: "Понедельник – Суббота: 09:00 – 19:00",
    },
  }[language];

  const mapLang = language === "az" ? "az" : language === "ru" ? "ru" : "en";
  const embedSrc = `https://maps.google.com/maps?q=40.4154985,49.8489925&hl=${mapLang}&z=16&output=embed`;

  return (
    <section
      id="location"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#F3EBDD] to-[#FAF8F5] border-t border-[#EAE2D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <ScrollReveal direction="up" distance={20}>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2B3A4E] text-[#E5A83B] text-xs font-extrabold tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#E5A83B]" />
              {content.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B3A4E] tracking-tight">
              {content.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {content.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Map Container with Overlay Card */}
        <ScrollReveal delay={120} direction="up" distance={25}>
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#EAE2D5] shadow-xl bg-white">
            {/* Embedded Interactive Google Map */}
            <div className="w-full h-[400px] sm:h-[480px] lg:h-[540px] relative bg-[#FAF8F5]">
              <iframe
                title="SUNPAK MMC Google Maps Location"
                src={embedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-[1.08]"
              />
            </div>

            {/* Location Info Card Overlay */}
            <div className="sm:absolute sm:top-5 sm:left-5 z-20 m-3 sm:m-0 max-w-sm sm:max-w-md bg-white sm:bg-[#2B3A4E]/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 border-2 border-[#E5A83B] shadow-2xl text-[#2B3A4E] sm:text-white space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#C88D25] sm:text-[#E5A83B]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{content.coordinates}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#2B3A4E] sm:text-white mt-1">
                  {content.companyName}
                </h3>
                <p className="text-xs text-slate-600 sm:text-slate-300 font-medium">
                  {content.companyTagline}
                </p>
              </div>

              <div className="space-y-2 text-xs sm:text-sm border-t border-[#EAE2D5] sm:border-white/15 pt-3">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-500 sm:text-slate-400 shrink-0">
                    {content.addressLabel}
                  </span>
                  <span className="font-extrabold text-[#2B3A4E] sm:text-white">
                    {content.address}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-500 sm:text-slate-400 shrink-0">
                    {content.workingHoursLabel}
                  </span>
                  <span className="font-semibold text-slate-700 sm:text-slate-200">
                    {content.workingHours}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 pt-0.5">
                  <Phone className="w-4 h-4 text-[#C88D25] sm:text-[#E5A83B] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 font-extrabold text-[#2B3A4E] sm:text-white">
                    <a
                      href="tel:+994507951787"
                      className="hover:text-[#E5A83B] transition-colors"
                    >
                      +994 50 795 17 87
                    </a>
                    <a
                      href="tel:+994553951787"
                      className="hover:text-[#E5A83B] transition-colors"
                    >
                      +994 55 395 17 87
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons to open in Google Maps directly */}
              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-xs transition-all active:scale-[0.98] text-center"
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>{content.routeBtn}</span>
                </a>
                <a
                  href={GOOGLE_MAPS_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FAF8F5] sm:bg-white/10 hover:bg-[#FAF3E3] sm:hover:bg-white/20 border border-[#EAE2D5] sm:border-white/20 text-[#2B3A4E] sm:text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all text-center"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{content.openInMaps}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

