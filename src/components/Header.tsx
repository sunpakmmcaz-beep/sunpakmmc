"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/i18n/translations";
import { Menu, X, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useSiteData } from "@/context/SiteDataContext";

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "az", label: "AZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { content } = useSiteData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phonePrimary = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const phoneSecondary = content.contacts?.phoneSecondary || "+994 55 395 17 87";
  const cleanPhonePrimary = phonePrimary.replace(/[^0-9+]/g, "");
  const cleanPhoneSecondary = phoneSecondary.replace(/[^0-9+]/g, "");
  const whatsappNum = content.contacts?.whatsappNumber || "994507951787";

  const navItems = [
    { href: "/#home", label: t.header.nav.home },
    { href: "/#products", label: t.header.nav.products },
    { href: "/#about", label: t.header.nav.about },
    { href: "/#branding", label: t.header.nav.branding },
    { href: "/#contacts", label: t.header.nav.contacts },
  ];

  const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    "Salam SUNPAK MMC! Qablaşdırma məhsulları və qiymətlər barədə məlumat almaq istəyirəm."
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#EAE2D5] shadow-xs">
      {/* Top thin info bar in Sunpak Brand Navy */}
      <div className="bg-[#2B3A4E] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[#E5A83B]">
            <span className="font-semibold tracking-wide">
              {content.hero?.badge?.[language] || t.hero.badge}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${cleanPhonePrimary}`}
              className="flex items-center gap-1.5 hover:text-[#E5A83B] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{phonePrimary}</span>
            </a>
            <a
              href={`tel:${cleanPhoneSecondary}`}
              className="flex items-center gap-1.5 hover:text-[#E5A83B] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{phoneSecondary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="/#home"
          className="flex items-center group focus:outline-none"
        >
          <div className="relative h-12 sm:h-14 w-auto flex items-center">
            <Image
              src="/sunpak-logo.png"
              alt="SUNPAK MMC"
              width={180}
              height={56}
              className="h-11 sm:h-13 w-auto object-contain transition-transform group-hover:scale-102"
              priority
            />
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-[#2B3A4E] hover:text-[#C88D25] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#E5A83B] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Switcher + WhatsApp CTA */}
        <div className="flex items-center gap-3">
          {/* Language Switcher (AZ / EN / RU) */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center bg-[#FAF3E3] p-1 rounded-lg border border-[#EAE2D5]"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    active
                      ? "bg-[#2B3A4E] text-[#E5A83B] shadow-xs"
                      : "text-[#2B3A4E] hover:text-[#C88D25] hover:bg-white/60"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          {/* WhatsApp CTA Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.99]"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-[#2B3A4E] hover:bg-[#FAF3E3] border border-[#EAE2D5]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#EAE2D5] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-bold text-[#2B3A4E] hover:bg-[#FAF3E3] hover:text-[#C88D25] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#EAE2D5] flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white text-base font-bold px-4 py-3.5 rounded-xl shadow-sm active:scale-[0.99] transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              <span>WhatsApp</span>
            </a>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={`tel:${cleanPhonePrimary}`}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FAF8F5] hover:bg-[#FAF3E3] border-2 border-[#EAE2D5] hover:border-[#E5A83B] text-[#2B3A4E] hover:text-[#C88D25] text-base font-black py-3.5 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
              >
                <Phone className="w-5 h-5 text-[#C88D25] shrink-0" />
                <span>{phonePrimary}</span>
              </a>
              <a
                href={`tel:${cleanPhoneSecondary}`}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FAF8F5] hover:bg-[#FAF3E3] border-2 border-[#EAE2D5] hover:border-[#E5A83B] text-[#2B3A4E] hover:text-[#C88D25] text-base font-black py-3.5 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
              >
                <Phone className="w-5 h-5 text-[#C88D25] shrink-0" />
                <span>{phoneSecondary}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

