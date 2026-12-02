"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { MapPin, Phone, Lock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function Footer() {
  const { language, t } = useLanguage();
  const { content } = useSiteData();

  const primaryPhone = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const secondaryPhone = content.contacts?.phoneSecondary || "+994 55 395 17 87";
  const cleanPrimaryPhone = primaryPhone.replace(/[^0-9+]/g, "");
  const cleanSecondaryPhone = secondaryPhone.replace(/[^0-9+]/g, "");
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";
  const addressText = content.contacts?.address?.[language] || t.contacts.locationValue;

  return (
    <>
      <footer className="bg-[#1E2B3A] text-slate-300 border-t-4 border-[#E5A83B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[34px] sm:pt-[55px] lg:pt-[89px] pb-[89px] sm:pb-[55px] lg:pb-[89px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[21px] lg:gap-[34px]">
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
                  <Link href="/categories/coffee-cups" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["coffee-cups"]}
                  </Link>
                </li>
                <li>
                  <Link href="/categories/cardboard-boxes" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["cardboard-boxes"]}
                  </Link>
                </li>
                <li>
                  <Link href="/categories/kraft-bags" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["kraft-bags"]}
                  </Link>
                </li>
                <li>
                  <Link href="/categories/cocktail-cups" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["cocktail-cups"]}
                  </Link>
                </li>
                <li>
                  <Link href="/categories/straws" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories.straws}
                  </Link>
                </li>
                <li>
                  <Link href="/categories/accessories" className="hover:text-[#E5A83B] transition-colors">
                    {t.catalog.categories["accessories"]}
                  </Link>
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
                <span>{addressText}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Phone className="w-4 h-4 text-[#E5A83B] shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <a href={`tel:${cleanPrimaryPhone}`} className="hover:text-[#E5A83B] transition-colors">
                    {primaryPhone}
                  </a>
                  <a href={`tel:${cleanSecondaryPhone}`} className="hover:text-[#E5A83B] transition-colors">
                    {secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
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

          <div className="mt-12 pt-6 pb-[21px] sm:pb-0 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="text-center sm:text-left">
              © {new Date().getFullYear()} SUNPAK MMC. {t.footer.rights}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[#E5A83B] font-medium">
                {t.footer.madeInBaku}
              </span>
              <span className="text-slate-600">·</span>
              <a
                href="/admin"
                className="inline-flex items-center gap-1 text-slate-500 hover:text-[#E5A83B] transition-colors"
                title="İdarəetmə Paneli (Admin)"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Integration Button (positioned above mobile bottom nav) */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Order"
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs sm:text-sm p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl hover:shadow-2xl transition-all border-2 border-white active:scale-95 transform-gpu"
      >
        <WhatsAppIcon className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}

