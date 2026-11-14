"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Newspaper, Calendar, ArrowRight } from "lucide-react";

interface NewsItem {
  id: string;
  date: string;
  image: string;
  title: {
    az: string;
    en: string;
    ru: string;
  };
  excerpt: {
    az: string;
    en: string;
    ru: string;
  };
}

const NEWS: NewsItem[] = [
  {
    id: "news-1",
    date: "12 Noyabr 2026",
    image: "/images/products/hero-coffee-white.jpg",
    title: {
      az: "Fərdi loqolu kofe stəkanları brendinizi necə böyüdür?",
      en: "How Custom Logo Coffee Cups Elevate Your Brand Presence",
      ru: "Как кофейные стаканы с логотипом продвигают ваш бизнес?",
    },
    excerpt: {
      az: "Hər bir müştərinin əlində daşıdığı qəhvə stəkanı küçədə sizin canlı reklam lövhənizə çevrilir. Dizaynın və düzgün rəng seçiminin əhəmiyyəti.",
      en: "Every cup carried by a customer acts as a moving billboard for your brand. Why proper print density and food-grade lamination matter.",
      ru: "Каждый стакан в руках клиента превращается в мобильную рекламу вашего заведения. Важность правильной цветопередачи и плотности картона.",
    },
  },
  {
    id: "news-2",
    date: "28 Oktyabr 2026",
    image: "/images/products/hero-pizza-white.jpg",
    title: {
      az: "Fast-food qablaşdırmasında ventilyasiya və istiliyin saxlanması",
      en: "Thermal Insulation & Ventilation in Modern Fast-Food Boxes",
      ru: "Вентиляция и сохранение тепла в современной упаковке для фаст-фуда",
    },
    excerpt: {
      az: "Pizzanın xırçıltısını və qızardılmış yeməklərin keyfiyyətini çatdırılma boyu qoruyan xüsusi mikro-dalğalı karton texnologiyaları.",
      en: "Special micro-corrugated cardboard engineering that preserves pizza crispness and heat during delivery across Baku.",
      ru: "Специальные технологии микрогофрокартона, сохраняющие хрустящую корочку пиццы и свежесть блюд при доставке по Баку.",
    },
  },
  {
    id: "news-3",
    date: "15 Oktyabr 2026",
    image: "/images/products/hero-bag-white.jpg",
    title: {
      az: "100% Ekoloji təmiz kraft paketlər: Plastikə ən güclü alternativ",
      en: "100% Eco Kraft Bags: The Most Durable Alternative to Plastic",
      ru: "100% Эко-крафт пакеты: надежная и стильная замена пластику",
    },
    excerpt: {
      az: "Bərk burulmuş saplı və möhkəm dibli kraft paketlərin çəki davamlılığı və qida təhlükəsizliyi sertifikatları barədə məlumatlar.",
      en: "Load capacity tests and food safety standards for our reinforced twisted handle kraft shopping and delivery bags.",
      ru: "Информация о прочности крученых ручек, грузоподъемности и сертификатах безопасности пищевых крафт пакетов SUNPAK.",
    },
  },
];

export function NewsSection() {
  const { language } = useLanguage();

  return (
    <section id="news" className="section-phi bg-[#FAF8F5] border-b border-[#EAE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-[34px]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C93B2B] mb-1">
              <Newspaper className="w-3.5 h-3.5" />
              <span>
                {language === "az" ? "Bloq və Məqalələr" : language === "ru" ? "Блог и Статьи" : "Blog & Articles"}
              </span>
            </div>
            <h2 className="section-title-phi font-extrabold text-[#1E2B3A] tracking-tight">
              {language === "az" ? "Son xəbərlər" : language === "ru" ? "Последние новости" : "Latest News"}
            </h2>
          </div>
        </div>

        {/* 3 News Cards Grid (Fibonacci spacing & Divine Proportion) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[21px] lg:gap-[34px]">
          {NEWS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#1E2B3A] overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              <div>
                {/* Photo */}
                <div className="relative w-full h-48 bg-[#FAF8F5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title[language]}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-contain p-4 group-hover:scale-106 transition-transform duration-300"
                  />
                  {/* Date badge */}
                  <div className="absolute top-3 left-3 bg-[#1E2B3A]/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-[#E5A83B]" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug">
                    {item.title[language]}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {item.excerpt[language]}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="px-5 pb-5 pt-0">
                <a
                  href="#contacts"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C88D25] hover:text-[#1E2B3A] transition-colors"
                >
                  <span>
                    {language === "az" ? "Daha ətraflı" : language === "ru" ? "Читать далее" : "Read more"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-6 flex justify-end">
          <a
            href="#contacts"
            className="text-xs sm:text-sm font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors underline underline-offset-4 decoration-2"
          >
            {language === "az" ? "Hamısına bax →" : language === "ru" ? "Все статьи →" : "All articles →"}
          </a>
        </div>
      </div>
    </section>
  );
}

