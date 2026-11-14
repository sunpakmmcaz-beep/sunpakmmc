"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Calculator,
  Sparkles,
  CheckCircle2,
  Check,
} from "lucide-react";

interface HeroSlide {
  id: string;
  sku: string;
  productId: string;
  price: number;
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
  mainImage: string;
  secondaryImage?: string;
  features: {
    az: string[];
    en: string[];
    ru: string[];
  };
  targetAnchor: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "all-packaging",
    sku: "3738",
    productId: "12oz-coffee-cup-logo",
    price: 0.065,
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
      az: "Qəhvəxanalar, restoranlar və fast-food brendləri üçün birbaşa fabrikdən kağız stəkanlar, pizza və burger qutuları, kraft çantalar. Fərdi loqo çapı və Bakı daxili operativ çatdırılma.",
      en: "Paper cups, pizza & burger boxes, kraft bags directly from the factory for cafes and restaurants. Custom logo printing and fast Baku delivery.",
      ru: "Бумажные стаканы, коробки для пиццы и бургеров, крафт-пакеты напрямую от производителя для кофеен и ресторанов. Фирменная печать логотипа и быстрая доставка по Баку.",
    },
    mainImage: "/images/products/hero-coffee-white.jpg",
    secondaryImage: "/images/products/hero-pizza-white.jpg",
    features: {
      az: ["Fabrik Qiymətləri", "Qida Sertifikatı", "Fərdi Loqo Çapı"],
      en: ["Factory Direct", "Food-Grade Certified", "Custom Logo Print"],
      ru: ["Фабричные цены", "Пищевой сертификат", "Печать логотипа"],
    },
    targetAnchor: "#bestsellers",
  },
  {
    id: "coffee-cups-custom",
    sku: "3737",
    productId: "double-wall-kraft-cup",
    price: 0.11,
    badge: {
      az: "Fərdi Brendinq • Qəhvəxana Həlləri",
      en: "Custom Branding • Coffee Solutions",
      ru: "Фирменный Брендинг • Для Кофеен",
    },
    headline: {
      az: "FƏRDİ LOQOLU VƏ İKİQATLI KOFE STƏKANLARI",
      en: "CUSTOM PRINTED & DOUBLE WALL COFFEE CUPS",
      ru: "КОФЕЙНЫЕ СТАКАНЫ С ЛОГОТИПОМ И DOUBLE-WALL",
    },
    description: {
      az: "Əli yandırmayan termo ikiqat stəkanlar (Double Wall) və parlaq rəngli fleksopənah çap. 100% sızdırmazlıq və Avropa keyfiyyətli qida kartonu.",
      en: "Heat-insulated Double Wall paper cups and vivid full-color printing. 100% leak-proof and European-grade virgin paperboard.",
      ru: "Термостойкие двухслойные стаканы (Double Wall), не обжигающие руки, и яркая полноцветная печать. 100% герметичность и сертифицированный пищевой картон.",
    },
    mainImage: "/images/products/double-wall-white.jpg",
    secondaryImage: "/images/products/ripple-wall-white.jpg",
    features: {
      az: ["Əli Yandırmayan Termo", "Sızdırmaz PE Qat", "500 ədəddən loqo"],
      en: ["Heat-Insulated Wall", "Leakproof PE Lining", "Custom print from 500 pcs"],
      ru: ["Не обжигает руки", "Надежная ламинация", "Печать от 500 шт."],
    },
    targetAnchor: "#products",
  },
  {
    id: "fast-food-pizza",
    sku: "3742",
    productId: "custom-pizza-box",
    price: 0.19,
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
      az: "Ventilyasiyalı xüsusi quruluşu ilə pizzanın və yeməklərin xırçıltısını və istiliyini qoruyur. Ağır yüklərə davamlı möhkəm karton və fərdi dizayn.",
      en: "Engineered ventilation flaps that keep pizzas crisp and fresh during delivery across the city. Sturdy corrugated board and full custom graphics.",
      ru: "Специальные вентиляционные клапаны сохраняют температуру и хрустящую корочку пиццы при доставке. Плотный микрогофрокартон и индивидуальный дизайн.",
    },
    mainImage: "/images/products/hero-pizza-white.jpg",
    secondaryImage: "/images/products/burger-box-white.jpg",
    features: {
      az: ["Ventilyasiyalı Klapanlar", "Yağa Davamlı Qat", "İstiliyi Qoruyur"],
      en: ["Ventilation Flaps", "Grease-Resistant", "Retains Heat"],
      ru: ["Клапаны вентиляции", "Жиростойкий слой", "Держит тепло"],
    },
    targetAnchor: "#products",
  },
  {
    id: "kraft-bags-collection",
    sku: "3745",
    productId: "kraft-bag-twisted",
    price: 0.18,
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
      az: "Ağır çəkilərə davamlı gücləndirilmiş burulmuş saplar, geniş həcmli altlıq və butiklər, kafelər və supermarketlər üçün premium görünüş.",
      en: "Reinforced twisted paper handles engineered to carry heavy loads, wide stable flat bottom, and premium aesthetic for boutiques and takeaway cafes.",
      ru: "Усиленные крученые ручки, выдерживающие значительный вес, широкое устойчивое дно и презентабельный вид для бутиков, кафе и ресторанов.",
    },
    mainImage: "/images/products/hero-bag-white.jpg",
    secondaryImage: "/images/products/kraft-bag-flat-white.jpg",
    features: {
      az: ["15 kq-a qədər davamlı", "Təbii Kraft Rəngi", "İki tərəfli loqo"],
      en: ["Supports up to 15kg", "Natural Kraft Fiber", "Two-sided logo print"],
      ru: ["Выдерживает до 15 кг", "Натуральный крафт", "Двусторонняя печать"],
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
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay timer
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const active = HERO_SLIDES[currentSlide];

  const handleQuickAdd = (slide: HeroSlide) => {
    addItem(
      {
        productId: slide.productId,
        code: slide.sku,
        title: slide.headline[language],
        price: slide.price,
        quantity: 1,
        imageUrl: slide.mainImage,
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
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#FAF8F5] py-8 sm:py-12 lg:py-14 border-b border-[#EAE2D5] select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Slide Card Container */}
        <div className="relative min-h-[540px] sm:min-h-[500px] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Description, Tags, CTAs */}
            <div className="lg:col-span-6 space-y-5 text-left z-10">
              {/* Category / Badge Pill */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E2B3A] text-[#E5A83B] text-xs font-bold tracking-wider uppercase shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{active.badge[language]}</span>
                </span>
                <span className="text-xs font-mono font-bold text-[#8A9BA8] bg-white px-2.5 py-1 rounded-full border border-[#EAE2D5]">
                  #{active.sku}
                </span>
              </div>

              {/* Dynamic Headline with Transition */}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E2B3A] tracking-tight leading-[1.12] min-h-[80px] sm:min-h-[110px] transition-all duration-300">
                {active.headline[language]}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl font-normal min-h-[60px] sm:min-h-[70px]">
                {active.description[language]}
              </p>

              {/* Key Features Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {active.features[language].map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#1E2B3A] bg-white/90 px-3 py-1.5 rounded-xl border border-[#EAE2D5] shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA65D] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons: "Daha ətraflı", "Səbətə at", "Kalkulyator" */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={active.targetAnchor}
                  className="inline-flex items-center justify-center gap-2 bg-[#1FA65D] hover:bg-[#18854A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md transition-all group"
                >
                  <span>
                    {language === "az" ? "Daha ətraflı" : language === "ru" ? "Подробнее" : "Learn More"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  type="button"
                  onClick={() => handleQuickAdd(active)}
                  className={`inline-flex items-center justify-center gap-2 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer shadow-xs ${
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
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#1E2B3A] border border-[#1E2B3A]/30 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-all shadow-2xs"
                >
                  <Calculator className="w-4 h-4 text-[#C88D25]" />
                  <span>{language === "az" ? "Kalkulyator" : language === "ru" ? "Калькулятор" : "Calculator"}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Showcase Visual with Dual Image Floating Stage */}
            <div className="lg:col-span-6 w-full relative">
              <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[430px] rounded-3xl bg-white border-2 border-[#EAE2D5] shadow-xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden group">
                {/* Floating Badges */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#C93B2B] text-white text-xs font-mono font-bold px-3 py-1 rounded-lg shadow-sm">
                      #{active.sku}
                    </span>
                    <span className="bg-[#E8F7EE] text-[#1FA65D] text-xs font-bold px-3 py-1 rounded-lg border border-[#1FA65D]/30">
                      {language === "az" ? "Anbarda mövcuddur" : language === "ru" ? "В наличии на складе" : "In Stock"}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-[#8A9BA8] block font-bold uppercase tracking-wider">
                      {language === "az" ? "Qiymət" : language === "ru" ? "Цена" : "Price"}
                    </span>
                    <span className="text-base sm:text-lg font-black text-[#1E2B3A]">
                      ~ {active.price.toFixed(3)} ₼
                    </span>
                  </div>
                </div>

                {/* Central High-Res Product Visual Stage */}
                <div className="relative w-full flex-1 flex items-center justify-center my-2">
                  <div className="relative w-full h-full max-h-[280px] transition-transform duration-500 group-hover:scale-104">
                    <Image
                      key={active.mainImage}
                      src={active.mainImage}
                      alt={active.headline[language]}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-contain p-2"
                    />
                  </div>
                </div>

                {/* Bottom Thumbnail Strip for the 4 Slides */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#F0EAE1] z-10">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isSelected = idx === currentSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        className={`p-1 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#FAF8F5] border-[#1E2B3A] shadow-xs ring-2 ring-[#1E2B3A]/10 scale-102"
                            : "bg-white border-[#EAE2D5] hover:border-slate-400 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden">
                          <Image
                            src={slide.mainImage}
                            alt={slide.headline.az}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                          />
                        </div>
                        <span className="text-[9px] font-bold text-[#1E2B3A] truncate max-w-full px-1">
                          #{slide.sku}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows (< and > on left & right) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Əvvəlki slayd"
          className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-[#1E2B3A] border border-[#EAE2D5] shadow-lg flex items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer backdrop-blur-xs"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Növbəti slayd"
          className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-[#1E2B3A] border border-[#EAE2D5] shadow-lg flex items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer backdrop-blur-xs"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Bottom Pagination Dots & Counter */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="flex items-center gap-1.5">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slayd ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentSlide
                    ? "w-8 h-2.5 bg-[#1E2B3A]"
                    : "w-2.5 h-2.5 bg-[#D5DCE4] hover:bg-[#8A9BA8]"
                }`}
              />
            ))}
          </div>

          <span className="text-xs font-mono font-bold text-[#8A9BA8]">
            0{currentSlide + 1} / 0{totalSlides}
          </span>
        </div>
      </div>
    </section>
  );
}
