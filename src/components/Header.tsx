"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/i18n/translations";
import {
  Menu,
  X,
  Phone,
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  LayoutGrid,
  Sparkles,
  ArrowRight,
  Package,
  Coffee,
  UtensilsCrossed,
  ShoppingBag,
  CupSoda,
  Layers,
  User,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useSiteData } from "@/context/SiteDataContext";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { products, ProductItem } from "@/data/products";

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "az", label: "AZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

const CATEGORIES_LIST = [
  {
    id: "all",
    name: { az: "Bütün məhsullar", en: "All Products", ru: "Все товары" },
    Icon: Package,
  },
  {
    id: "coffee-cups",
    name: { az: "Kofe və Çay stəkanları", en: "Coffee & Tea Cups", ru: "Кофейные стаканы" },
    Icon: Coffee,
  },
  {
    id: "fast-food",
    name: { az: "Fast-food qabları və qutuları", en: "Fast Food Packaging", ru: "Упаковка для фаст-фуда" },
    Icon: UtensilsCrossed,
  },
  {
    id: "kraft-bags",
    name: { az: "Kraft çantalar və paketlər", en: "Kraft Paper Bags", ru: "Крафт пакеты" },
    Icon: ShoppingBag,
  },
  {
    id: "cold-cups",
    name: { az: "Soyuq içki stəkanları", en: "Cold Drink Cups", ru: "Стаканы для холодных напитков" },
    Icon: CupSoda,
  },
  {
    id: "accessories",
    name: { az: "Qapaqlar və Tutacaqlar", en: "Lids & Cup Holders", ru: "Крышки и капхолдеры" },
    Icon: Layers,
  },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { content } = useSiteData();
  const { totalItems, totalAmount, setIsCartOpen, wishlist, setIsWishlistOpen } = useCart();
  const { user, openAuthModal } = useUser();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<ProductItem[]>([]);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  const phonePrimary = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const phoneSecondary = content.contacts?.phoneSecondary || "+994 55 395 17 87";
  const cleanPhonePrimary = phonePrimary.replace(/[^0-9+]/g, "");
  const cleanPhoneSecondary = phoneSecondary.replace(/[^0-9+]/g, "");
  const whatsappNum = content.contacts?.whatsappNumber || "994507951787";

  // Filter products when search changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const matches = products.filter(
      (p) =>
        p.code.toLowerCase().includes(q) ||
        p.title[language].toLowerCase().includes(q) ||
        p.description[language].toLowerCase().includes(q)
    );
    setSearchResults(matches.slice(0, 5));
  }, [searchQuery, language]);

  // Click outside to close search and category dropdown
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { href: "/#home", label: language === "az" ? "Əsas səhifə" : language === "ru" ? "Главная" : "Home" },
    { href: "/#bestsellers", label: language === "az" ? "Ən çox satılanlar" : language === "ru" ? "Хиты продаж" : "Bestsellers" },
    { href: "/#categories", label: language === "az" ? "Kateqoriyalar" : language === "ru" ? "Категории" : "Categories" },
    { href: "/#about", label: language === "az" ? "Haqqımızda" : language === "ru" ? "О компании" : "About Us" },
    { href: "/#calculator", label: language === "az" ? "Kalkulyator" : language === "ru" ? "Калькулятор" : "Calculator" },
    { href: "/#news", label: language === "az" ? "Xəbərlər" : language === "ru" ? "Новости" : "News" },
    { href: "/#contacts", label: language === "az" ? "Əlaqə" : language === "ru" ? "Контакты" : "Contacts" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* 1. TOP ANNOUNCEMENT & CONTACT BAR */}
      <div className="bg-[#1E2B3A] text-white text-xs py-1.5 px-4 border-b border-[#2B3A4E]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#C93B2B] text-white text-[11px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              {language === "az" ? "Topdan & Fərdi Loqo" : language === "ru" ? "Опт & Свой Логотип" : "Wholesale & Custom Logo"}
            </span>
            <span className="hidden sm:inline text-white/80">
              {language === "az"
                ? "Bakı daxili sürətli çatdırılma və fabrik qiymətləri"
                : language === "ru"
                ? "Быстрая доставка по Баку и фабричные цены"
                : "Fast Baku delivery & factory prices"}
            </span>
          </div>

          <div className="flex items-center gap-5 text-white/90">
            <a
              href={`tel:${cleanPhonePrimary}`}
              className="flex items-center gap-1.5 hover:text-[#E5A83B] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{phonePrimary}</span>
            </a>
            <span className="text-white/30 hidden md:inline">|</span>
            <a
              href={`tel:${cleanPhoneSecondary}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#E5A83B] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{phoneSecondary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (Logo, Search Bar, Wishlist, Cart) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <a href="/#home" className="flex items-center shrink-0">
          <Image
            src="/sunpak-logo.png"
            alt="SUNPAK MMC"
            width={175}
            height={52}
            className="h-10 sm:h-12 w-auto object-contain"
            priority
          />
        </a>

        {/* Search Bar with Autocomplete */}
        <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-xl relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/#catalog?q=${encodeURIComponent(searchQuery)}`;
              }
            }}
            className="w-full flex items-center rounded-lg border border-[#D5DCE4] bg-[#FAF8F5] focus-within:border-[#1E2B3A] focus-within:ring-2 focus-within:ring-[#1E2B3A]/10 transition-all overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder={
                language === "az"
                  ? "Məhsul üzrə axtarış (ad və ya kod)..."
                  : language === "ru"
                  ? "Поиск по названию или коду товара..."
                  : "Search products by name or code..."
              }
              className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none text-[#1E2B3A] placeholder-[#8A9BA8]"
            />
            <button
              type="submit"
              className="bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white px-5 py-2.5 text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{language === "az" ? "Axtar" : language === "ru" ? "Искать" : "Search"}</span>
            </button>
          </form>

          {/* Autocomplete Dropdown */}
          {searchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-[#EAE2D5] py-2 z-50 overflow-hidden">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8A9BA8] border-b border-[#F0EAE1]">
                {language === "az" ? "Tapılan məhsullar" : language === "ru" ? "Найденные товары" : "Products found"}
              </div>
              {searchResults.map((item) => (
                <a
                  key={item.id}
                  href={`/#product-${item.id}`}
                  onClick={() => setSearchFocused(false)}
                  className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#FAF8F5] transition-colors border-b border-[#F7F4EE] last:border-0"
                >
                  <div className="w-10 h-10 rounded-md bg-[#F4EFE6] relative overflow-hidden shrink-0">
                    <Image src={item.imageUrl} alt={item.title[language]} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold bg-[#EAE2D5] text-[#1E2B3A] px-1.5 py-0.5 rounded">
                        #{item.code}
                      </span>
                      <p className="text-xs font-bold text-[#1E2B3A] truncate">{item.title[language]}</p>
                    </div>
                    <p className="text-[11px] text-[#C88D25] font-semibold">{item.price.toFixed(3)} ₼ / ədəd</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A9BA8]" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Right side controls: Language, Wishlist, Cart */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Clean Language Switcher */}
          <div className="flex items-center bg-[#F4EFE6] rounded-lg p-0.5 text-xs font-bold text-[#1E2B3A]">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 rounded transition-colors ${
                  language === lang.code
                    ? "bg-[#1E2B3A] text-white shadow-xs"
                    : "text-[#5A6E82] hover:text-[#1E2B3A]"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* User Account / Profile Button (Monopak style) */}
          <button
            type="button"
            onClick={() => openAuthModal(user ? "profile" : "register")}
            className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#1E2B3A] hover:bg-[#FAF8F5] transition-colors cursor-pointer group"
            title={user ? user.name : (language === "az" ? "Daxil ol / Qeydiyyat" : language === "ru" ? "Вход / Регистрация" : "Sign in / Register")}
          >
            <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-center text-[#1E2B3A] group-hover:border-[#C93B2B] transition-colors">
              <User className="w-4 h-4 text-[#1E2B3A]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase font-bold text-[#8A9BA8] leading-none">
                {user
                  ? (language === "az" ? "Profilim" : language === "ru" ? "Кабинет" : "Account")
                  : (language === "az" ? "Daxil ol" : language === "ru" ? "Войти" : "Sign in")}
              </span>
              <span className="text-xs font-bold text-[#1E2B3A] leading-tight truncate max-w-[95px]">
                {user ? user.name : (language === "az" ? "Qeydiyyat" : language === "ru" ? "Регистрация" : "Register")}
              </span>
            </div>
          </button>

          {/* Wishlist Button (hidden on mobile header since it's in the fixed bottom bar) */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            className="hidden md:flex relative items-center gap-2 px-2.5 py-2 rounded-lg text-[#1E2B3A] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            title={language === "az" ? "İstək siyahısı" : language === "ru" ? "Избранное" : "Wishlist"}
          >
            <div className="relative">
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-[#C93B2B] text-[#C93B2B]" : "text-[#1E2B3A]"}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C93B2B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </div>
            <div className="hidden xl:flex flex-col text-left">
              <span className="text-[11px] text-[#8A9BA8] leading-none">
                {language === "az" ? "Seçilmişlər" : language === "ru" ? "Избранное" : "Wishlist"}
              </span>
              <span className="text-xs font-bold text-[#1E2B3A] leading-tight">({wishlist.length})</span>
            </div>
          </button>

          {/* Cart Button (hidden on mobile header since it's in the fixed bottom bar) */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="hidden md:flex items-center gap-2.5 bg-[#FAF8F5] hover:bg-[#F2EDE4] border border-[#EAE2D5] px-3 sm:px-3.5 py-2 rounded-xl transition-all shadow-xs cursor-pointer group"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-[#1E2B3A] group-hover:scale-105 transition-transform" />
              <span className="absolute -top-2.5 -right-2.5 bg-[#1FA65D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                {totalItems}
              </span>
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[10px] uppercase font-bold text-[#8A9BA8] leading-none">
                {language === "az" ? "Səbət" : language === "ru" ? "Корзина" : "Cart"}
              </span>
              <span className="text-xs font-bold text-[#1FA65D] leading-tight">
                {totalAmount.toFixed(2)} ₼
              </span>
            </div>
          </button>

          {/* Mobile menu trigger (hidden on mobile since bottom bar has Menyu button) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hidden md:flex lg:hidden p-2 rounded-lg text-[#1E2B3A] hover:bg-[#FAF8F5]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. NAVIGATION ROW WITH "BÜTÜN KATEQORİYALAR" (Red Dropdown + Menu Links) */}
      <div className="border-t border-[#EAE2D5] bg-[#FAF8F5] hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Red "Bütün kateqoriyalar" Dropdown Button */}
            <div ref={catMenuRef} className="relative">
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="bg-[#C93B2B] hover:bg-[#B32F20] text-white font-bold text-sm px-5 py-3 flex items-center gap-3 transition-colors rounded-t-sm shadow-xs cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>
                  {language === "az"
                    ? "Bütün kateqoriyalar"
                    : language === "ru"
                    ? "Все категории"
                    : "All Categories"}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoriesOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Category Dropdown Menu with Clean Minimalist Vector SVG Icons */}
              {categoriesOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-b-xl shadow-2xl border border-[#EAE2D5] border-t-0 py-2.5 z-50">
                  {CATEGORIES_LIST.map((cat) => {
                    const Icon = cat.Icon;
                    return (
                      <a
                        key={cat.id}
                        href={`/#category-${cat.id}`}
                        onClick={() => setCategoriesOpen(false)}
                        className="flex items-center gap-3.5 px-4 py-2.5 text-sm text-[#1E2B3A] hover:bg-[#FAF8F5] hover:text-[#C93B2B] font-semibold transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] group-hover:bg-[#F3EFE8] text-[#1E2B3A] group-hover:text-[#C93B2B] flex items-center justify-center transition-colors shrink-0 border border-[#EAE2D5]/70">
                          <Icon className="w-4 h-4 text-[#C88D25] group-hover:text-[#C93B2B] transition-colors" />
                        </div>
                        <span>{cat.name[language]}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Main Nav Links */}
            <nav className="flex items-center gap-7">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-bold text-[#1E2B3A] hover:text-[#C93B2B] transition-colors py-3 relative"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Quick WhatsApp Action Button */}
          <a
            href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(
              "Salam SUNPAK MMC! Saytdan məhsul sifarişi barədə yazmaq istəyirəm."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors bg-[#E8F7EE] px-3.5 py-1.5 rounded-full"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#1FA65D]" />
            <span>{language === "az" ? "WhatsApp Sifariş" : language === "ru" ? "Заказ в WhatsApp" : "Order via WhatsApp"}</span>
          </a>
        </div>
      </div>

      {/* MOBILE MENU ACCORDION */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAE2D5] bg-white px-4 pt-3 pb-6 space-y-3">
          {/* User profile card or login / register buttons in mobile menu */}
          {user ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAuthModal("profile");
              }}
              className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#EAE2D5] text-left w-full cursor-pointer hover:border-[#C93B2B] transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1E2B3A] text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                {user.name.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-[#1E2B3A] truncate">{user.name}</p>
                <p className="text-[11px] text-[#5A6E82] truncate">{user.phone}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8A9BA8]" />
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal("login");
                }}
                className="py-2 px-3 text-xs font-bold text-center bg-[#FAF8F5] border border-[#EAE2D5] text-[#1E2B3A] rounded-xl hover:border-[#C93B2B] transition-colors cursor-pointer"
              >
                {language === "az" ? "Daxil ol" : language === "ru" ? "Войти" : "Sign in"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal("register");
                }}
                className="py-2 px-3 text-xs font-bold text-center bg-[#C93B2B] hover:bg-[#B02E20] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                {language === "az" ? "Qeydiyyat" : language === "ru" ? "Регистрация" : "Register"}
              </button>
            </div>
          )}

          {/* Mobile search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/#catalog?q=${encodeURIComponent(searchQuery)}`;
                setMobileMenuOpen(false);
              }
            }}
            className="flex items-center rounded-lg border border-[#D5DCE4] bg-[#FAF8F5] overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === "az" ? "Məhsul axtar..." : language === "ru" ? "Поиск товара..." : "Search..."}
              className="flex-1 px-3 py-2 text-sm bg-transparent outline-none text-[#1E2B3A]"
            />
            <button type="submit" className="bg-[#1E2B3A] text-white p-2">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Mobile categories header */}
          <div className="bg-[#C93B2B] text-white p-2.5 rounded-lg font-bold text-sm flex items-center justify-between">
            <span className="flex items-center gap-2">
              <LayoutGrid className="w-4 h-4" />
              {language === "az" ? "Kateqoriyalar" : language === "ru" ? "Категории" : "Categories"}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-1.5 pl-1">
            {CATEGORIES_LIST.map((cat) => {
              const Icon = cat.Icon;
              return (
                <a
                  key={cat.id}
                  href={`/#category-${cat.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 text-xs text-[#5A6E82] hover:text-[#1E2B3A] py-1.5 font-semibold"
                >
                  <Icon className="w-4 h-4 text-[#C88D25]" />
                  <span>{cat.name[language]}</span>
                </a>
              );
            })}
          </div>

          <div className="border-t border-[#EAE2D5] pt-2 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold text-[#1E2B3A] hover:text-[#C93B2B]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-[#EAE2D5] flex flex-col gap-2">
            <a
              href={`tel:${cleanPhonePrimary}`}
              className="flex items-center gap-2 text-xs font-semibold text-[#1E2B3A]"
            >
              <Phone className="w-4 h-4 text-[#C88D25]" />
              <span>{phonePrimary}</span>
            </a>
            <a
              href={`tel:${cleanPhoneSecondary}`}
              className="flex items-center gap-2 text-xs font-semibold text-[#1E2B3A]"
            >
              <Phone className="w-4 h-4 text-[#C88D25]" />
              <span>{phoneSecondary}</span>
            </a>
          </div>
        </div>
      )}

      {/* 4. MOBILE BOTTOM NAVIGATION BAR (Matches user screenshot: Menu, Account, Wishlist, Cart) */}
      <nav className="fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-md border-t border-[#EAE2D5] shadow-lg md:hidden">
        <div className="grid grid-cols-4 h-14 max-w-md mx-auto items-center">
          {/* 1. Menu (Toggles Mobile Menu / Categories) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col items-center justify-center gap-1 text-[#1E2B3A] hover:text-[#C93B2B] active:scale-95 transition-all py-1 cursor-pointer touch-manipulation"
            aria-label="Menyu"
          >
            <Menu className="w-5 h-5 text-[#1E2B3A]" />
            <span className="text-[10px] font-bold text-[#1E2B3A]">
              {language === "az" ? "Menyu" : language === "ru" ? "Меню" : "Menu"}
            </span>
          </button>

          {/* 2. Account / Profile */}
          <button
            type="button"
            onClick={() => openAuthModal(user ? "profile" : "register")}
            className="flex flex-col items-center justify-center gap-1 text-[#1E2B3A] hover:text-[#C93B2B] active:scale-95 transition-all py-1 cursor-pointer touch-manipulation"
            aria-label="Hesab"
          >
            <div className="relative">
              <User className="w-5 h-5 text-[#1E2B3A]" />
              {user && (
                <span className="absolute -top-0.5 -right-1 w-2.5 h-2.5 bg-[#1FA65D] rounded-full ring-2 ring-white" />
              )}
            </div>
            <span className="text-[10px] font-bold text-[#1E2B3A] truncate max-w-[65px]">
              {user
                ? (language === "az" ? "Profil" : language === "ru" ? "Профиль" : "Profile")
                : (language === "az" ? "Giriş" : language === "ru" ? "Войти" : "Account")}
            </span>
          </button>

          {/* 3. Wishlist (Heart with green badge matching screenshot) */}
          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-[#1E2B3A] hover:text-[#C93B2B] active:scale-95 transition-all py-1 relative cursor-pointer touch-manipulation"
            aria-label="Seçilmişlər"
          >
            <div className="relative">
              <Heart
                className={`w-5 h-5 ${
                  wishlist.length > 0 ? "fill-[#C93B2B] text-[#C93B2B]" : "text-[#1E2B3A]"
                }`}
              />
              <span className="absolute -top-1.5 -right-2 bg-[#1FA65D] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {wishlist.length}
              </span>
            </div>
            <span className="text-[10px] font-bold text-[#1E2B3A]">
              {language === "az" ? "İstək" : language === "ru" ? "Избранное" : "Wishlist"}
            </span>
          </button>

          {/* 4. Cart (ShoppingCart with green badge matching screenshot) */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsCartOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-1 text-[#1E2B3A] hover:text-[#C93B2B] active:scale-95 transition-all py-1 relative cursor-pointer touch-manipulation"
            aria-label="Səbət"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-[#1E2B3A]" />
              <span className="absolute -top-1.5 -right-2 bg-[#1FA65D] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {totalItems}
              </span>
            </div>
            <span className="text-[10px] font-bold text-[#1E2B3A]">
              {language === "az" ? "Səbət" : language === "ru" ? "Корзина" : "Cart"}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
