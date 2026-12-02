"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { BlogPost } from "@/data/news";
import { Calendar, ArrowLeft, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface BlogPostViewProps {
  post: BlogPost;
}

export function BlogPostView({ post }: BlogPostViewProps) {
  const { language } = useLanguage();
  const { content } = useSiteData();
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const title = post.title[language] || post.title.az;
  const excerpt = post.excerpt[language] || post.excerpt.az;
  const body = post.content[language] || post.content.az || excerpt;
  const paragraphs = body.split(/\n\s*\n/).filter(Boolean);

  const labels = {
    az: {
      home: "Ana səhifə",
      blog: "Bloq",
      back: "Bütün məqalələr",
      ctaTitle: "Məhsul və ya loqo çapı barədə sualınız var?",
      ctaBtn: "WhatsApp ilə əlaqə",
    },
    ru: {
      home: "Главная",
      blog: "Блог",
      back: "Все статьи",
      ctaTitle: "Есть вопросы по продукции или печати логотипа?",
      ctaBtn: "Написать в WhatsApp",
    },
    en: {
      home: "Home",
      blog: "Blog",
      back: "All articles",
      ctaTitle: "Have questions about packaging or custom printing?",
      ctaBtn: "Chat on WhatsApp",
    },
  }[language];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <nav aria-label="Breadcrumb" className="bg-white border-b border-[#EAE2D5] px-4 sm:px-8 py-3">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#5A6E82]">
          <Link href="/" className="hover:text-[#1E2B3A]">
            {labels.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A9BA8]" />
          <Link href="/blog" className="hover:text-[#1E2B3A]">
            {labels.blog}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A9BA8]" />
          <span className="font-extrabold text-[#1E2B3A] truncate max-w-[260px] sm:max-w-md">
            {title}
          </span>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B3A4E] hover:text-[#C93B2B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{labels.back}</span>
        </Link>

        <div className="bg-white rounded-3xl border-2 border-[#EAE2D5] shadow-sm overflow-hidden">
          <div className="relative w-full h-64 sm:h-80 bg-[#FAF8F5] border-b border-[#EAE2D5]">
            <Image
              src={post.imageUrl || "/images/products/hero-coffee-white.jpg"}
              alt={title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-contain p-6"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 font-extrabold uppercase tracking-wider">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-500 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#E5A83B]" />
                {post.publishedDate}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-[#1E2B3A] leading-tight">
              {title}
            </h1>

            {excerpt && (
              <p className="text-sm sm:text-base font-semibold text-slate-600 bg-[#FAF8F5] p-4 rounded-2xl border border-[#EAE2D5] leading-relaxed">
                {excerpt}
              </p>
            )}

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
              {paragraphs.map((p, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#1E2B3A] text-white rounded-3xl p-6 sm:p-8 border-2 border-[#E5A83B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-extrabold text-center sm:text-left">
            {labels.ctaTitle}
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Salam SUNPAK MMC! "${title}" məqaləsi barədə məlumat almaq istəyirəm.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>{labels.ctaBtn}</span>
          </a>
        </div>
      </article>
    </div>
  );
}
