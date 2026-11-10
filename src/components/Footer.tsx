"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function Footer() {
  const { t } = useLanguage();

  return (
    <>
      <footer className="bg-[#1E2B3A] text-slate-300 border-t-4 border-[#E5A83B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Col 1: Brand Info */}
            <div className="space-y-4">
              <a href="#home" className="inline-block focus:outline-none">
                <Image
                  src="/sunpak-logo-white.png"
                  alt="SUNPAK MMC"
                  width={180}
                  height={56}
                  className="h-12 w-auto object-contain"
                />
              </a>
              <div className="text-xs font-semibold text-[#E5A83B]">
                {t.header.companyTagline}
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            {/* Col 2: Quick Navigation */}
            <div>
              <h4 className="text-sm font-extrabold text-[#E5A83B] uppercase tracking-wider mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#E5A83B] transition-colors">
                    {t.header.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.header.nav.products}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E5A83B] transition-colors">
                    {t.header.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#branding" className="hover:text-[#E5A83B] transition-colors">
                    {t.header.nav.branding}
                  </a>
                </li>
                <li>
                  <a href="#contacts" className="hover:text-[#E5A83B] transition-colors">
                    {t.header.nav.contacts}
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Product Categories */}
            <div>
              <h4 className="text-sm font-extrabold text-[#E5A83B] uppercase tracking-wider mb-4">
                {t.footer.categoriesTitle}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["coffee-cups"]}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["cardboard-boxes"]}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["kraft-bags"]}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["cocktail-cups"]}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["accessories"]}
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact Info */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold text-[#E5A83B] uppercase tracking-wider mb-4">
                {t.footer.contactTitle}
              </h4>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <MapPin className="w-4 h-4 text-[#E5A83B] shrink-0" />
                <span>{t.contacts.locationValue}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Phone className="w-4 h-4 text-[#E5A83B] shrink-0" />
                <a href="tel:+994507951787" className="hover:text-[#E5A83B]">
                  +994 50 795 17 87
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Phone className="w-4 h-4 text-[#E5A83B] shrink-0" />
                <a href="tel:+994554823264" className="hover:text-[#E5A83B]">
                  +994 55 482 32 64
                </a>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/994507951787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              © {new Date().getFullYear()} SUNPAK MMC. {t.footer.rights}
            </div>
            <div className="text-[#E5A83B] font-medium">
              {t.footer.madeInBaku}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Integration Button */}
      <a
        href="https://wa.me/994507951787"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Order"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-white active:scale-95"
      >
        <WhatsAppIcon className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}

