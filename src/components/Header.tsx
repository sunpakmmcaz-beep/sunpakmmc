"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/i18n/translations";
import { MessageCircle, Menu, X, Phone } from "lucide-react";

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "az", label: "AZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#home", label: t.header.nav.home },
    { href: "#products", label: t.header.nav.products },
    { href: "#about", label: t.header.nav.about },
    { href: "#branding", label: t.header.nav.branding },
    { href: "#contacts", label: t.header.nav.contacts },
  ];

  const whatsappUrl = `https://wa.me/994507951787?text=${encodeURIComponent(
    "Salam SUNPAK MMC! Qablaşdırma məhsulları və qiymətlər barədə məlumat almaq istəyirəm."
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E5D7C4] shadow-xs">
      {/* Top thin info bar */}
      <div className="bg-[#0F2547] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[#DFBE99]">
            <span className="font-medium tracking-wide">{t.hero.badge}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="tel:+994507951787"
              className="flex items-center gap-1.5 hover:text-[#DFBE99] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#C49A6C]" />
              <span>+994 50 795 17 87</span>
            </a>
            <a
              href="tel:+994554823264"
              className="flex items-center gap-1.5 hover:text-[#DFBE99] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#C49A6C]" />
              <span>+994 55 482 32 64</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-3.5 group focus:outline-none"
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
          <div className="hidden sm:flex flex-col border-l border-[#DFBE99] pl-3 py-0.5">
            <span className="text-xs font-black tracking-wider text-[#0F2547] uppercase leading-tight">
              {t.header.companyName}
            </span>
            <span className="text-[11px] font-bold text-[#8C5E35] tracking-tight leading-tight mt-0.5">
              {t.header.companyTagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 hover:text-[#8C5E35] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#8C5E35] hover:after:w-full after:transition-all"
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
            className="inline-flex items-center bg-[#F7F2EB] p-1 rounded-lg border border-[#E2D2BE]"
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
                      ? "bg-[#0F2547] text-white shadow-xs"
                      : "text-[#6E4B2A] hover:text-[#0F2547] hover:bg-white/60"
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
            className="hidden sm:inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.99]"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{t.header.whatsappCta}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-[#0F2547] hover:bg-[#F7F2EB] border border-[#E2D2BE]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5D7C4] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#0F2547] hover:bg-[#F7F2EB] hover:text-[#8C5E35] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#EFE6D8] flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold px-4 py-3 rounded-xl shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.header.whatsappCta} (+994 50 795 17 87)</span>
            </a>
            <div className="flex items-center justify-between text-xs text-slate-600 px-1 pt-1">
              <a href="tel:+994507951787" className="font-semibold text-[#0F2547]">
                📞 +994 50 795 17 87
              </a>
              <a href="tel:+994554823264" className="font-semibold text-[#0F2547]">
                📞 +994 55 482 32 64
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

