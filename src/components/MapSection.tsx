"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, ExternalLink, Navigation, Phone, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const GOOGLE_MAPS_LOCATION_URL =
  "https://www.google.com/maps/place/40%C2%B024'55.8%22N+49%C2%B050'56.4%22E/@40.4154985,49.8464176,17z/data=!3m1!4b1!4m4!3m3!8m2!3d40.4154985!4d49.8489925?hl=ru&entry=ttu";

export function MapSection() {
  const { language } = useLanguage();

  const content = {
    az: {
      badge: "BAŞ OFİS VƏ XƏRİTƏ",
      title: "Baş Ofisimiz Xəritədə",
      subtitle:
        "Bakıdakı baş ofisimizə yaxınlaşaraq məhsul nümunələri ilə yerində tanış ola, satış menecerlərimizlə görüşə və birbaşa sifariş verə bilərsiniz.",
      openInMaps: "Google Maps-də aç",
      routeBtn: "Marşrut qur",
      companyName: "SUNPAK MMC",
      companyTagline: "Baş Ofis və Satış Mərkəzi",
      locationBadge: "BAŞ OFİS",
      locationValue: "Bakı şəhəri, Azərbaycan",
      locationDetail: "Müştəri qəbulu və satış şöbəsi",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      phoneLabel: "KONTAKT TELEFONLARI",
      workingHoursLabel: "İŞ SAATLARI",
      workingHoursValue: "Bazar ertəsi – Şənbə: 09:00 – 19:00",
      whatsappCta: "WhatsApp",
    },
    en: {
      badge: "HEAD OFFICE & MAP",
      title: "Our Head Office on Google Maps",
      subtitle:
        "Visit our head office in Baku to inspect packaging samples firsthand, meet with our sales team, and place orders directly.",
      openInMaps: "Open in Google Maps",
      routeBtn: "Get Directions",
      companyName: "SUNPAK MMC",
      companyTagline: "Head Office & Sales Department",
      locationBadge: "HEAD OFFICE",
      locationValue: "Baku city, Azerbaijan",
      locationDetail: "Client reception & sales department",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      phoneLabel: "CONTACT PHONES",
      workingHoursLabel: "WORKING HOURS",
      workingHoursValue: "Monday – Saturday: 09:00 – 19:00",
      whatsappCta: "WhatsApp",
    },
    ru: {
      badge: "ГЛАВНЫЙ ОФИС И КАРТА",
      title: "Наш главный офис на карте",
      subtitle:
        "Вы можете приехать в наш главный офис в Баку, ознакомиться с образцами продукции, пообщаться с менеджерами и оформить заказ на месте.",
      openInMaps: "Открыть в Google Maps",
      routeBtn: "Построить маршрут",
      companyName: "SUNPAK MMC",
      companyTagline: "Главный офис и отдел продаж",
      locationBadge: "ГЛАВНЫЙ ОФИС",
      locationValue: "г. Баку, Азербайджан",
      locationDetail: "Прием клиентов и отдел продаж",
      coordinates: "40°24'55.8\"N 49°50'56.4\"E",
      phoneLabel: "КОНТАКТНЫЕ ТЕЛЕФОНЫ",
      workingHoursLabel: "РЕЖИМ РАБОТЫ",
      workingHoursValue: "Понедельник – Суббота: 09:00 – 19:00",
      whatsappCta: "WhatsApp",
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

        {/* Map Container with Complete Contact Card Overlay */}
        <ScrollReveal delay={120} direction="up" distance={25}>
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#EAE2D5] shadow-2xl bg-[#2B3A4E]">
            {/* Embedded Interactive Google Map */}
            <div className="w-full h-[360px] sm:h-[620px] lg:h-[660px] relative bg-[#FAF8F5]">
              <iframe
                title="SUNPAK MMC Head Office Google Maps Location"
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

            {/* Complete Contact Card Overlay */}
            <div className="sm:absolute sm:top-6 sm:left-6 sm:bottom-6 z-20 m-3 sm:m-0 w-auto sm:w-[380px] lg:w-[410px] bg-[#2B3A4E]/95 backdrop-blur-md rounded-2xl p-5 sm:p-7 border-2 border-[#E5A83B] shadow-2xl text-white flex flex-col justify-between overflow-y-auto space-y-5">
              <div className="space-y-4 sm:space-y-5">
                {/* Header */}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/10 text-[#E5A83B] text-[11px] font-black uppercase tracking-wider mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{content.coordinates}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">
                    {content.companyName}
                  </h3>
                  <p className="text-xs text-[#E5A83B] font-bold mt-0.5">
                    {content.companyTagline}
                  </p>
                </div>

                {/* Location Item */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#E5A83B]">
                      {content.locationBadge}
                    </div>
                    <div className="text-base font-extrabold text-white mt-0.5">
                      {content.locationValue}
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      {content.locationDetail}
                    </div>
                  </div>
                </div>

                {/* Phone Numbers Item */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#E5A83B]">
                      {content.phoneLabel}
                    </div>
                    <div className="space-y-0.5">
                      <a
                        href="tel:+994507951787"
                        className="block text-base font-extrabold text-white hover:text-[#E5A83B] transition-colors"
                      >
                        +994 50 795 17 87
                      </a>
                      <a
                        href="tel:+994553951787"
                        className="block text-base font-extrabold text-white hover:text-[#E5A83B] transition-colors"
                      >
                        +994 55 395 17 87
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours Item */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#E5A83B]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#E5A83B]">
                      {content.workingHoursLabel}
                    </div>
                    <div className="text-xs font-bold text-white mt-0.5">
                      {content.workingHoursValue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Full Actions Buttons Block from Screenshot 1 + Google Maps */}
              <div className="space-y-2 pt-4 border-t border-white/15">
                {/* 1. Green WhatsApp Button */}
                <a
                  href="https://wa.me/994507951787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-sm sm:text-base py-3 px-4 rounded-xl shadow-md transition-all active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>{content.whatsappCta}</span>
                </a>

                {/* 2. Direct Call 1 */}
                <a
                  href="tel:+994507951787"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-[#E5A83B] font-extrabold text-sm py-2.5 px-4 rounded-xl border border-white/15 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>+994 50 795 17 87</span>
                </a>

                {/* 3. Direct Call 2 */}
                <a
                  href="tel:+994553951787"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-[#E5A83B] font-extrabold text-sm py-2.5 px-4 rounded-xl border border-white/15 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>+994 55 395 17 87</span>
                </a>

                {/* 4. Navigation Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={GOOGLE_MAPS_LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs transition-all active:scale-[0.98] text-center"
                  >
                    <Navigation className="w-3.5 h-3.5 shrink-0" />
                    <span>{content.routeBtn}</span>
                  </a>
                  <a
                    href={GOOGLE_MAPS_LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all text-center"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>{content.openInMaps}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
