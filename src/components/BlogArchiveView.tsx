"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPost } from "@/data/news";
import { Calendar, ArrowRight, Newspaper, ChevronRight } from "lucide-react";

interface BlogArchiveViewProps {
  posts: BlogPost[];
}

export function BlogArchiveView({ posts }: BlogArchiveViewProps) {
  const { language } = useLanguage();

  const labels = {
    az: {
      home: "Ana səhifə",
      blog: "Bloq və Xəbərlər",
      title: "SUNPAK MMC — Bloq və Məqalələr",
      subtitle: "Qablaşdırma texnologiyaları, brendinq və biznes üçün faydalı məsləhətlər.",
      readMore: "Məqaləni oxu",
      empty: "Hələ ki dərc edilmiş məqalə yoxdur.",
    },
    ru: {
      home: "Главная",
      blog: "Блог и новости",
      title: "SUNPAK MMC — Блог и статьи",
      subtitle: "Полезные материалы об упаковочных технологиях, брендинге и развитии бизнеса.",
      readMore: "Читать статью",
      empty: "Опубликованных статей пока нет.",
    },
    en: {
      home: "Home",
      blog: "Blog & News",
      title: "SUNPAK MMC — Blog & Articles",
      subtitle: "Insights on food packaging engineering, custom branding, and eco materials.",
      readMore: "Read article",
      empty: "No published articles yet.",
    },
  }[language];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <nav aria-label="Breadcrumb" className="bg-white border-b border-[#EAE2D5] px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5A6E82]">
          <Link href="/" className="hover:text-[#1E2B3A]">
            {labels.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A9BA8]" />
          <span className="font-extrabold text-[#1E2B3A]">{labels.blog}</span>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C93B2B]">
            <Newspaper className="w-4 h-4" />
            <span>{labels.blog}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#1E2B3A] tracking-tight">
            {labels.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">{labels.subtitle}</p>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EAE2D5] p-12 text-center text-sm font-bold text-slate-500">
            {labels.empty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => {
              const title = post.title[language] || post.title.az;
              const excerpt = post.excerpt[language] || post.excerpt.az;
              return (
                <article
                  key={post.id || post.slug}
                  className="bg-white rounded-3xl border border-[#EAE2D5] hover:border-[#E5A83B] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block relative w-full h-52 bg-[#FAF8F5] overflow-hidden"
                    >
                      <Image
                        src={post.imageUrl || "/images/products/hero-coffee-white.jpg"}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 bg-[#1E2B3A]/90 text-[#E5A83B] text-[11px] font-bold px-2.5 py-1 rounded-md">
                        {post.category}
                      </span>
                    </Link>

                    <div className="p-6 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#E5A83B]" />
                        <span>{post.publishedDate}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-lg font-extrabold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug">
                          {title}
                        </h2>
                      </Link>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C88D25] hover:text-[#1E2B3A] transition-colors"
                    >
                      <span>{labels.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
