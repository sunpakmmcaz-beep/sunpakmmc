"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Calculator,
  Sparkles,
  Check,
} from "lucide-react";

interface HeroBannerSlide {
  id: string;
  sku: string;
  productId: string;
  price: number;
  bannerImage: string;
  badge: {
    az: string;
    en: string;
    ru: string;
  };
  headline: {
    az: string;
    en: string;
    ru: string;
  };
  description: {
    az: string;
    en: string;
    ru: string;
  };
  tagline: {
    az: string;
    en: string;
    ru: string;
  };
  targetAnchor: string;
}

const HERO_SLIDES: HeroBannerSlide[] = [
  {
    id: "banner-assortment",
    sku: "1189",
    productId: "stekan-kofe-2-qat-8-oz-ag",
    price: 0.16,
    bannerImage: "/images/hero-banner-assortment.jpg",
    badge: {
      az: "İstehsalat və Topdan Satış • Bakı",
      en: "Manufacturing & Wholesale • Baku",
      ru: "Производство и Оптовые Продажи • Баку",
    },
    headline: {
      az: "BİZNESLƏR ÜÇÜN TAM QABLAŞDIRILMA HƏLLƏRİ",
      en: "COMPLETE PACKAGING SOLUTIONS FOR BUSINESS",
      ru: "ПОЛНЫЕ РЕШЕНИЯ УПАКОВКИ ДЛЯ ВАШЕГО БИЗНЕСА",
    },
    description: {
      az: "Restoranlar, kafelər və çatdırılma xidmətləri üçün kağız stəkanlar, pizza və burger qutuları, kraft paketlər birbaşa fabrikdən.",
      en: "Disposable paper cups, pizza and burger boxes, kraft bags directly from the manufacturer for restaurants, cafes and delivery.",
      ru: "Бумажные стаканы, коробки для пиццы и бургеров, крафт-пакеты напрямую от производителя для ресторанов, кофеен и доставки.",
    },
    tagline: {
      az: "Fabrik Qiymətləri • Qida Sertifikatı • Fərdi Loqo Çapı",
      en: "Factory Prices • Food-Grade • Custom Logo Print",
      ru: "Фабричные цены • Пищевой сертификат • Своя печать",
    },
    targetAnchor: "#bestsellers",
  },
  {
    id: "banner-coffee",
    sku: "1156",
    productId: "stekan-12-oz-double-kraft",
    price: 0.25,
    bannerImage: "/images/hero-banner-coffee.jpg",
    badge: {
      az: "Qəhvəxanalar Üçün • Fərdi Loqo Çapı",
      en: "For Artisan Cafes • Custom Logo Printing",
      ru: "Для Кофеен • Фирменная Печать Логотипа",
    },
    headline: {
      az: "FƏRDİ LOQOLU VƏ İKİQATLI KOFE STƏKANLARI",
      en: "CUSTOM PRINTED & DOUBLE WALL COFFEE CUPS",
      ru: "КОФЕЙНЫЕ СТАКАНЫ С ЛОГОТИПОМ И DOUBLE-WALL",
    },
    description: {
      az: "Əli yandırmayan termo ikiqat stəkanlar (Double Wall) və parlaq rəngli fleksopənah çap. 100% sızdırmazlıq və yüksək sıxlıqlı karton.",
      en: "Heat-insulated Double Wall paper cups with vivid branding. 100% leak-proof European food-grade paperboard.",
      ru: "Термостойкие двухслойные стаканы, не обжигающие руки, и яркая полноцветная печать логотипа. 100% герметичность.",
    },
    tagline: {
      az: "Termo İkiqat • Sızdırmaz PE Qat • 500 ədəddən",
      en: "Thermo Insulated • Leakproof • From 500 pcs",
      ru: "Термозащита • Надежная ламинация • От 500 шт.",
    },
    targetAnchor: "#products",
  },
  {
    id: "banner-fastfood",
    sku: "1027",
    productId: "pizza-italyan-30",
    price: 0.36,
    bannerImage: "/images/hero-banner-fastfood.jpg",
    badge: {
      az: "Restoran və Çatdırılma Qablaşdırması",
      en: "Restaurant & Delivery Packaging",
      ru: "Упаковка для Ресторанов и Доставки",
    },
    headline: {
      az: "MİKRO-QOFRA FAST-FOOD VƏ PİZZA QUTULARI",
      en: "VENTILATED PIZZA & FAST-FOOD BOXES",
      ru: "ВЕНТИЛИРУЕМЫЕ КОРОБКИ ДЛЯ ПИЦЦЫ И ФАСТ-ФУДА",
    },
    description: {
      az: "Ventilyasiyalı xüsusi quruluşu ilə pizzanın və yeməklərin xırçıltısını və istiliyini şəhər boyu çatdırılmada qoruyan möhkəm qutular.",
      en: "Engineered ventilation flaps that keep pizzas and burgers hot and crisp during city-wide delivery.",
      ru: "Вентиляционные клапаны сохраняют температуру и хрустящую корочку пиццы и бургеров при доставке по Баку.",
    },
    tagline: {
      az: "Ventilyasiyalı • Yağa Davamlı • İstiliyi Qoruyur",
      en: "Ventilated • Grease-Proof • Retains Heat",
      ru: "Клапаны вентиляции • Жиростойкость • Держит тепло",
    },
    targetAnchor: "#products",
  },
  {
    id: "banner-bags",
    sku: "1115",
    productId: "canta-kraft-15-28-30",
    price: 0.25,
    bannerImage: "/images/hero-banner-bags.jpg",
    badge: {
      az: "100% Ekoloji Təmiz • Kraft Çantalar",
      en: "100% Eco-Friendly • Kraft Bags",
      ru: "100% Эко-Упаковка • Крафт Пакеты",
    },
    headline: {
      az: "MÖHKƏM SAPLI VƏ DÜZ DİBLİ KRAFT PAKETLƏR",
      en: "REINFORCED TWISTED HANDLE KRAFT BAGS",
      ru: "КРАФТ-ПАКЕТЫ С КРУЧЕНЫМИ РУЧКАМИ",
    },
    description: {
      az: "Ağır çəkilərə davamlı burulmuş möhkəm saplar, geniş həcmli altlıq və butiklər, restoranlar üçün premium ekoloji görünüş.",
      en: "Heavy-duty twisted paper handles, wide stable base, and premium eco-friendly aesthetic for boutiques and takeaways.",
      ru: "Усиленные крученые ручки, выдерживающие большой вес, устойчивое дно и презентабельный вид для бутиков и ресторанов.",
    },
    tagline: {
      az: "15 kq-a qədər davamlı • 100% Təbii Kraft • İki tərəfli loqo",
      en: "Up to 15kg capacity • 100% Natural Kraft • 2-sided print",
      ru: "До 15 кг нагрузки • Натуральный крафт • Двусторонняя печать",
    },
    targetAnchor: "#products",
  },
];

export function Hero() {
  const { language } = useLanguage();
  const { addItem } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Touch swipe handling for mobile
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 45;
    const isRightSwipe = distance < -45;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // Autoplay timer
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const active = HERO_SLIDES[currentSlide];

  const handleQuickAdd = (slide: HeroBannerSlide) => {
    addItem(
      {
        productId: slide.productId,
        code: slide.sku,
        title: slide.headline[language],
        price: slide.price,
        quantity: 1,
        imageUrl: slide.bannerImage,
        size: "Standard",
        customLogo: true,
      },
      1
    );

    setAddedItem(slide.id);
    setTimeout(() => setAddedItem(null), 1500);
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#FAF8F5] border-b border-[#EAE2D5] select-none"
    >
      {/* FULL-WIDTH WIDESCREEN BANNER STAGE (Golden Height: 618px on desktop) */}
      <div
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="relative w-full h-[480px] sm:h-[530px] md:h-[570px] lg:h-[618px] overflow-hidden"
      >
        {/* Banner Images Layer with Crossfade */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Widescreen Photography spanning full container */}
            <Image
              src={slide.bannerImage}
              alt={slide.headline[language]}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center lg:object-right-center"
            />

            {/* Gradient Overlay for Text Readability on Left Side (Golden Split: 61.8%) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/98 via-[#FAF8F5]/90 sm:via-[#FAF8F5]/75 to-transparent w-full lg:w-[61.8%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/50 via-transparent to-transparent" />
          </div>
        ))}

        {/* Floating Content Overlay Container (Golden Section Major) */}
        <div className="relative z-20 max-w-7xl w-full mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full min-w-0 max-w-2xl lg:max-w-[61.8%] space-y-[21px] text-left py-6">
            {/* Category Pill & SKU Badge */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-[13px]">
              <span className="inline-flex items-center gap-1.5 px-[13px] py-[5px] rounded-full bg-[#1E2B3A] text-[#E5A83B] text-xs font-bold tracking-wider uppercase shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{active.badge[language]}</span>
              </span>

              <span className="bg-[#C93B2B] text-white text-xs font-mono font-bold px-[13px] py-[5px] rounded-md shadow-2xs">
                #{active.sku}
              </span>
            </div>

            {/* Headline with Golden Ratio Typography Scale */}
            <h1 className="hero-title-phi font-black text-[#1E2B3A] tracking-tight">
              {active.headline[language]}
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
              {active.description[language]}
            </p>

            {/* Tagline / Badges */}
            <div className="text-xs sm:text-sm font-bold text-[#C88D25] flex items-center gap-2">
              <span>{active.tagline[language]}</span>
            </div>

            {/* Action Buttons (Fibonacci padding 21px / 13px) */}
            <div className="flex flex-wrap items-center gap-[13px] pt-1">
              <a
                href={active.targetAnchor}
                className="inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#18854A] text-white font-bold text-xs sm:text-base px-[21px] sm:px-[34px] py-[13px] sm:py-[15px] rounded-[13px] shadow-md transition-all group cursor-pointer"
              >
                <span>
                  {language === "az" ? "Daha ətraflı" : language === "ru" ? "Подробнее" : "Learn More"}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => handleQuickAdd(active)}
                className={`inline-flex items-center justify-center gap-2 font-bold text-xs sm:text-sm px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl transition-all cursor-pointer shadow-xs ${
                  addedItem === active.id
                    ? "bg-[#1FA65D] text-white"
                    : "bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white"
                }`}
              >
                {addedItem === active.id ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{language === "az" ? "Səbətdə!" : language === "ru" ? "В корзине!" : "In Cart!"}</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>{language === "az" ? "Səbətə at" : language === "ru" ? "В корзину" : "Add to Cart"}</span>
                  </>
                )}
              </button>

              <a
                href="#calculator"
                className="hidden sm:inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#1E2B3A] border-2 border-[#1E2B3A] font-bold text-xs sm:text-sm px-5 py-3.5 sm:py-4 rounded-xl transition-all shadow-xs"
              >
                <Calculator className="w-4 h-4 text-[#C88D25]" />
                <span>{language === "az" ? "Kalkulyator" : language === "ru" ? "Калькулятор" : "Calculator"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Circular Navigation Arrows at the screen edges (< and > Monopak Style) - Desktop / Tablet only */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Əvvəlki slayd"
          className="hidden md:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/85 hover:bg-white text-[#1E2B3A] border border-[#EAE2D5] shadow-xl items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer backdrop-blur-md"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Növbəti slayd"
          className="hidden md:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/85 hover:bg-white text-[#1E2B3A] border border-[#EAE2D5] shadow-xl items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer backdrop-blur-md"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        {/* Bottom Pagination Dots & Live Pill Indicators */}
        <div className="absolute bottom-5 left-0 right-0 z-30 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slayd ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentSlide
                  ? "w-8 h-2.5 bg-[#1E2B3A] shadow-xs"
                  : "w-2.5 h-2.5 bg-slate-400/60 hover:bg-[#1E2B3A]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
