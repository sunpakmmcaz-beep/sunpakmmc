"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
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
  ChevronRight,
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
import { FlagIcon } from "@/components/icons/FlagIcons";
import { useSiteData } from "@/context/SiteDataContext";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { ProductItem } from "@/data/products";
import {
  CategoryIconName,
  getAllCategoryEntry,
  getLocalizedValue,
} from "@/data/categories";
import { Box } from "lucide-react";

const LANGUAGES: { code: Language; label: string; full: string; flag: string }[] = [
  { code: "az", label: "AZ", full: "Azərbaycan", flag: "🇦🇿" },
  { code: "ru", label: "RU", full: "Русский", flag: "🇷🇺" },
  { code: "en", label: "EN", full: "English", flag: "🇬🇧" },
];

const HEADER_ICON_MAP: Record<CategoryIconName, React.ComponentType<{ className?: string }>> = {
  grid: LayoutGrid,
  package: Package,
  coffee: Coffee,
  box: Box,
  "shopping-bag": ShoppingBag,
  "cup-soda": CupSoda,
  sparkles: Sparkles,
  layers: Layers,
};

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { content, products, categories } = useSiteData();
  const dynamicCategoriesMenu = [getAllCategoryEntry(), ...categories];
  const { totalItems, totalAmount, setIsCartOpen, wishlist, setIsWishlistOpen } = useCart();
  const { user, openAuthModal } = useUser();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [hoveredCatId, setHoveredCatId] = useState<string>("coffee-cups");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<ProductItem[]>([]);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);
  const catCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openCategoriesMenu = () => {
    if (catCloseTimerRef.current) {
      clearTimeout(catCloseTimerRef.current);
      catCloseTimerRef.current = null;
    }
    setCategoriesOpen(true);
  };

  const scheduleCloseCategoriesMenu = () => {
    if (catCloseTimerRef.current) {
      clearTimeout(catCloseTimerRef.current);
    }
    catCloseTimerRef.current = setTimeout(() => {
      setCategoriesOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (catCloseTimerRef.current) clearTimeout(catCloseTimerRef.current);
    };
  }, []);

  const whatsappNum = content.contacts?.whatsappNumber || "994507951787";

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
        (p.sizeCodes
          ? Object.values(p.sizeCodes).some((c) => c.toLowerCase().includes(q))
          : false) ||
        p.title[language].toLowerCase().includes(q) ||
        p.description[language].toLowerCase().includes(q)
    );
    setSearchResults(matches.slice(0, 5));
  }, [searchQuery, language, products]);

  // Click outside to close search, language, and category dropdowns
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(e.target as Node)) {
        setMobileSearchOpen(false);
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
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* MAIN HEADER (Logo, Search Bar, Controls) */}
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
                  href={`/products/${item.id}`}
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
                    {item.price > 0 && (
                      <p className="text-[11px] text-[#C88D25] font-semibold">{item.price.toFixed(3)} ₼ / ədəd</p>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A9BA8]" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Right side controls: Search button (mobile), Language dropdown, Account, Wishlist, Cart */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Mobile Search Button (Fibonacci: 34px) */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`w-[34px] h-[34px] rounded-[10px] border flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-xs md:hidden ${
              mobileSearchOpen
                ? "bg-[#1E2B3A] border-[#1E2B3A] text-white"
                : "bg-[#FAF8F5] hover:bg-[#F2EDE4] border-[#EAE2D5] text-[#1E2B3A]"
            }`}
            aria-label="Axtarış"
            title={language === "az" ? "Axtarış" : language === "ru" ? "Поиск" : "Search"}
          >
            {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          {/* Language Switcher Dropdown (Initially closed, opens on click) */}
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="h-[34px] px-[10px] rounded-[10px] bg-[#FAF8F5] hover:bg-[#F2EDE4] border border-[#EAE2D5] flex items-center gap-2 text-xs font-black text-[#1E2B3A] transition-all cursor-pointer active:scale-95 shadow-xs"
              aria-expanded={langDropdownOpen}
              aria-label="Dili dəyiş"
            >
              <FlagIcon lang={language} className="w-[18px] h-[12px]" />
              <span className="uppercase tracking-wider font-extrabold">{language}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#8A9BA8] transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180 text-[#C93B2B]" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu (initially closed) */}
            {langDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-[140px] bg-white rounded-[13px] shadow-xl border border-[#EAE2D5] py-1.5 z-[80] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                {LANGUAGES.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#FAF8F5] text-[#C93B2B] font-black"
                          : "text-[#1E2B3A] hover:bg-[#FAF8F5] hover:text-[#C93B2B]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <FlagIcon lang={lang.code} className="w-[18px] h-[12px]" />
                        <span>{lang.full}</span>
                      </span>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#C93B2B]" />}
                    </button>
                  );
                })}
              </div>
            )}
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

      {/* Mobile Expandable Search Bar */}
      {mobileSearchOpen && (
        <div
          ref={mobileSearchRef}
          className="md:hidden border-t border-[#EAE2D5] bg-[#FAF8F5] px-4 py-2.5 animate-in slide-in-from-top-2 duration-150 shadow-inner"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/#catalog?q=${encodeURIComponent(searchQuery)}`;
                setMobileSearchOpen(false);
              }
            }}
            className="flex items-center gap-2 bg-white rounded-[13px] border border-[#D5DCE4] p-1.5 focus-within:border-[#1E2B3A] focus-within:ring-2 focus-within:ring-[#1E2B3A]/10 shadow-xs"
          >
            <Search className="w-4 h-4 text-[#8A9BA8] ml-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === "az"
                  ? "Məhsul üzrə axtarış (ad və ya kod)..."
                  : language === "ru"
                  ? "Поиск по названию или коду..."
                  : "Search products..."
              }
              className="flex-1 px-2 py-1 text-sm bg-transparent outline-none text-[#1E2B3A] placeholder-[#8A9BA8]"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-1 text-[#8A9BA8] hover:text-[#1E2B3A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white text-xs font-bold px-3 py-1.5 rounded-[8px] transition-colors shrink-0"
            >
              {language === "az" ? "Axtar" : language === "ru" ? "Искать" : "Search"}
            </button>
          </form>

          {/* Live Mobile Search Autocomplete */}
          {searchResults.length > 0 && (
            <div className="mt-2 bg-white rounded-xl shadow-xl border border-[#EAE2D5] py-1.5 max-h-64 overflow-y-auto divide-y divide-[#F7F4EE]">
              {searchResults.map((item) => (
                <a
                  key={item.id}
                  href={`/products/${item.id}`}
                  onClick={() => setMobileSearchOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-[#FAF8F5] transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-[#F4EFE6] relative overflow-hidden shrink-0">
                    <Image src={item.imageUrl} alt={item.title[language]} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-mono font-bold bg-[#EAE2D5] text-[#1E2B3A] px-1 py-0.5 rounded">
                        #{item.code}
                      </span>
                      <p className="text-xs font-bold text-[#1E2B3A] truncate">{item.title[language]}</p>
                    </div>
                    {item.price > 0 && (
                      <p className="text-[11px] text-[#C88D25] font-semibold">{item.price.toFixed(3)} ₼ / ədəd</p>
                    )}
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8A9BA8]" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. NAVIGATION ROW WITH "BÜTÜN KATEQORİYALAR" (Red Dropdown + Menu Links) */}
      <div className="border-t border-[#EAE2D5] bg-[#FAF8F5] hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Red "Bütün kateqoriyalar" Dropdown Button (opens on hover & click) */}
            <div
              ref={catMenuRef}
              onMouseEnter={openCategoriesMenu}
              onMouseLeave={scheduleCloseCategoriesMenu}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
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

              {/* Category Dropdown Mega-Menu (Left categories rail + Right executive subcategories flyout) */}
              {categoriesOpen && (() => {
                const activeHoverCat =
                  dynamicCategoriesMenu.find((c) => c.id === hoveredCatId) ||
                  dynamicCategoriesMenu.find((c) => (c.subcategories?.length || 0) > 0) ||
                  dynamicCategoriesMenu[0];
                const activeHoverSubs = activeHoverCat?.subcategories || [];

                return (
                  <div className="absolute top-full left-0 bg-white rounded-b-2xl shadow-2xl border border-[#EAE2D5] border-t-0 z-50 flex overflow-hidden">
                    {/* Left Column: Primary Categories */}
                    <div className="w-[330px] py-2 bg-white border-r border-[#F0EAE1]">
                      {dynamicCategoriesMenu.map((cat) => {
                        const Icon = HEADER_ICON_MAP[cat.iconName] || Package;
                        const hasSubs = (cat.subcategories?.length || 0) > 0;
                        const isHovered = activeHoverCat?.id === cat.id;

                        return (
                          <Link
                            key={cat.id}
                            href={cat.id === "all" ? "/categories/all" : `/categories/${cat.id}`}
                            onMouseEnter={() => setHoveredCatId(cat.id)}
                            onFocus={() => setHoveredCatId(cat.id)}
                            onClick={() => setCategoriesOpen(false)}
                            className={`flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold transition-colors ${
                              isHovered
                                ? "bg-[#FAF8F5] text-[#C93B2B]"
                                : "text-[#1E2B3A] hover:bg-[#FAF8F5] hover:text-[#C93B2B]"
                            }`}
                          >
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors border ${
                                isHovered
                                  ? "bg-white border-[#E5A83B]/50 text-[#C93B2B]"
                                  : "bg-[#FAF8F5] border-[#EAE2D5]/70 text-[#C88D25]"
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                            <span className="flex-1 truncate">
                              {getLocalizedValue(cat.name, language)}
                            </span>
                            {hasSubs && (
                              <ChevronRight
                                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                  isHovered ? "text-[#C93B2B] translate-x-0.5" : "text-[#8A9BA8]"
                                }`}
                              />
                            )}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Right Column: Clean Executive Subcategories Panel */}
                    {activeHoverCat && activeHoverSubs.length > 0 && (
                      <div className="w-[290px] bg-[#FAF8F5]/70 p-4 flex flex-col justify-between">
                        <div>
                          <div className="pb-2.5 mb-2.5 border-b border-[#EAE2D5] flex items-center justify-between gap-2">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#C88D25] truncate">
                              {getLocalizedValue(activeHoverCat.name, language)}
                            </span>
                          </div>

                          <ul className="space-y-0.5">
                            {activeHoverSubs.map((sub) => {
                              const subCount = products.filter(
                                (p) =>
                                  p.category === activeHoverCat.id &&
                                  p.subcategory === sub.id
                              ).length;

                              return (
                                <li key={sub.id}>
                                  <Link
                                    href={`/categories/${activeHoverCat.id}?sub=${sub.id}`}
                                    onClick={() => setCategoriesOpen(false)}
                                    className="group/sub flex items-center justify-between gap-2 pl-3 pr-2 py-2 rounded-lg text-[13px] font-semibold text-[#2B3A4E] hover:text-[#C93B2B] hover:bg-white border-l-2 border-transparent hover:border-[#C93B2B] transition-all"
                                  >
                                    <span className="leading-snug">
                                      {getLocalizedValue(sub.name, language)}
                                    </span>
                                    {subCount > 0 && (
                                      <span className="text-[11px] font-bold text-[#8A9BA8] group-hover/sub:text-[#C93B2B] tabular-nums shrink-0">
                                        {subCount}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <Link
                          href={`/categories/${activeHoverCat.id}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="mt-4 pt-2.5 border-t border-[#EAE2D5] inline-flex items-center justify-between text-xs font-extrabold text-[#1E2B3A] hover:text-[#C93B2B] transition-colors"
                        >
                          <span>
                            {language === "az"
                              ? "Bütün bölməyə bax"
                              : language === "ru"
                              ? "Весь раздел"
                              : "View all in section"}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })()}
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
      </header>

      {/* MOBILE MENU BOTTOM SHEET (Slides up from the bottom with Golden Ratio & Fibonacci proportions) */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[70] transition-opacity duration-300 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Bottom Sheet Container */}
          <div
            className="fixed inset-x-0 bottom-0 z-[71] w-full max-h-[89vh] bg-white rounded-t-[34px] shadow-2xl border-t border-[#EAE2D5] flex flex-col overflow-hidden cart-bottom-sheet lg:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle bar (Fibonacci: 55px width, 5px height, 8px margin) */}
            <div className="w-[55px] h-[5px] bg-[#D5DCE4] rounded-full mx-auto my-[8px] shrink-0" />

            {/* Header (Fibonacci: px-[21px] sm:px-[34px], py-[13px] sm:py-[21px]) */}
            <div className="px-[21px] sm:px-[34px] py-[13px] sm:py-[21px] border-b border-[#EAE2D5] bg-[#FAF8F5] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-[13px] min-w-0">
                <div className="w-[42px] h-[42px] rounded-[13px] bg-[#C93B2B] text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[18px] sm:text-[21px] font-black text-[#2B3A4E] leading-tight truncate">
                    {language === "az" ? "Kateqoriyalar" : language === "ru" ? "Категории" : "Categories"}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#5A6E82] truncate mt-0.5">
                    {language === "az"
                      ? "Məhsul kataloqu və axtarış"
                      : language === "ru"
                      ? "Каталог товаров и поиск"
                      : "Product catalog & search"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-[8px] rounded-[8px] text-[#8A9BA8] hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer shrink-0"
                aria-label="Bağla"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content (Fibonacci rhythm) */}
            <div className="flex-1 overflow-y-auto px-[21px] sm:px-[34px] py-[21px] space-y-[21px] pb-[42px]">
              {/* User profile card or login / register buttons */}
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal("profile");
                  }}
                  className="flex items-center gap-[13px] p-[13px] bg-[#FAF8F5] rounded-[13px] border border-[#EAE2D5] text-left w-full cursor-pointer hover:border-[#C93B2B] transition-colors"
                >
                  <div className="w-[42px] h-[42px] rounded-[13px] bg-[#1E2B3A] text-white flex items-center justify-center font-bold text-[14px] uppercase shadow-xs shrink-0">
                    {user.name.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-bold text-[#1E2B3A] truncate">{user.name}</p>
                    <p className="text-[11px] text-[#5A6E82] truncate">{user.phone}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A9BA8]" />
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("login");
                    }}
                    className="h-[46px] px-[16px] text-[13px] font-bold text-center bg-[#FAF8F5] border border-[#EAE2D5] text-[#1E2B3A] rounded-[13px] hover:border-[#C93B2B] transition-colors cursor-pointer flex items-center justify-center"
                  >
                    {language === "az" ? "Daxil ol" : language === "ru" ? "Войти" : "Sign in"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("register");
                    }}
                    className="h-[46px] px-[16px] text-[13px] font-bold text-center bg-[#C93B2B] hover:bg-[#B02E20] text-white rounded-[13px] shadow-xs transition-colors cursor-pointer flex items-center justify-center"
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
                className="h-[50px] flex items-center rounded-[13px] border border-[#D5DCE4] bg-[#FAF8F5] overflow-hidden focus-within:ring-2 focus-within:ring-[#E5A83B] focus-within:border-transparent transition-all shadow-xs"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === "az"
                      ? "Məhsul axtar..."
                      : language === "ru"
                      ? "Поиск товара..."
                      : "Search products..."
                  }
                  className="flex-1 px-[16px] text-[14px] bg-transparent outline-none text-[#1E2B3A] placeholder:text-[#8A9BA8] font-medium"
                />
                <button
                  type="submit"
                  className="h-full px-[16px] bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Axtar"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Categories section */}
              <div className="space-y-[8px]">
                <div className="h-[46px] bg-[#C93B2B] text-white px-[16px] rounded-[13px] font-black text-[14px] flex items-center justify-between shadow-xs">
                  <span className="flex items-center gap-[8px]">
                    <LayoutGrid className="w-4 h-4" />
                    <span>
                      {language === "az"
                        ? "Kateqoriyalar"
                        : language === "ru"
                        ? "Категории"
                        : "Categories"}
                    </span>
                  </span>
                  <span className="text-[11px] font-semibold text-white/80">
                    {dynamicCategoriesMenu.length} bölmə
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-[8px] pt-[5px]">
                  {dynamicCategoriesMenu.map((cat) => {
                    const Icon = HEADER_ICON_MAP[cat.iconName] || Package;
                    const subs = cat.subcategories || [];
                    return (
                      <div key={cat.id} className="space-y-1.5">
                        <Link
                          href={cat.id === "all" ? "/categories/all" : `/categories/${cat.id}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-[13px] p-[13px] rounded-[13px] bg-[#FAF8F5] hover:bg-[#FAF3E3] border border-[#EAE2D5] hover:border-[#E5A83B] text-[#2B3A4E] transition-all cursor-pointer group"
                        >
                          <div className="w-[34px] h-[34px] rounded-[8px] bg-white group-hover:bg-[#E5A83B] text-[#C88D25] group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[13px] font-bold flex-1 text-[#2B3A4E] group-hover:text-[#C93B2B] transition-colors">
                            {getLocalizedValue(cat.name, language)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#8A9BA8] group-hover:text-[#C93B2B] group-hover:translate-x-0.5 transition-all" />
                        </Link>

                        {subs.length > 0 && (
                          <div className="ml-6 pl-4 border-l border-[#EAE2D5] space-y-0.5 py-1">
                            {subs.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/categories/${cat.id}?sub=${sub.id}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 py-1.5 px-2 text-[12.5px] font-semibold text-[#5A6E82] hover:text-[#C93B2B] transition-colors"
                              >
                                <span className="w-1 h-1 rounded-full bg-[#C88D25] shrink-0" />
                                <span className="truncate">
                                  {getLocalizedValue(sub.name, language)}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 4. MOBILE BOTTOM NAVIGATION BAR (Matches user screenshot: Menu, Account, Wishlist, Cart) */}
      <nav className="fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-[#EAE2D5] shadow-[0_-4px_20px_rgba(30,43,58,0.08)] transform-gpu pb-[env(safe-area-inset-bottom)] md:hidden">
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
    </>
  );
}
