"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPost, DEFAULT_BLOG_POSTS } from "@/data/news";
import { Newspaper, Calendar, ArrowRight } from "lucide-react";

export function NewsSection() {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(DEFAULT_BLOG_POSTS);

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {});
  }, []);

  const visiblePosts = posts.slice(0, 3);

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

        {/* 3 News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[21px] lg:gap-[34px]">
          {visiblePosts.map((item) => {
            const title = item.title[language] || item.title.az;
            const excerpt = item.excerpt[language] || item.excerpt.az;
            return (
              <article
                key={item.id || item.slug}
                className="bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#1E2B3A] overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
              >
                <div>
                  {/* Photo */}
                  <Link href={`/blog/${item.slug}`} className="block relative w-full h-48 bg-[#FAF8F5] overflow-hidden">
                    <Image
                      src={item.imageUrl || "/images/products/hero-coffee-white.jpg"}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-contain p-4 group-hover:scale-106 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-[#1E2B3A]/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-[#E5A83B]" />
                      <span>{item.publishedDate}</span>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-5">
                    <Link href={`/blog/${item.slug}`}>
                      <h3 className="text-base font-bold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug">
                        {title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                      {excerpt}
                    </p>
                  </div>
                </div>

                {/* Action Link */}
                <div className="px-5 pb-5 pt-0">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C88D25] hover:text-[#1E2B3A] transition-colors"
                  >
                    <span>
                      {language === "az" ? "Daha ətraflı" : language === "ru" ? "Читать далее" : "Read more"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="mt-6 flex justify-end">
          <Link
            href="/blog"
            className="text-xs sm:text-sm font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors underline underline-offset-4 decoration-2"
          >
            {language === "az" ? "Hamısına bax →" : language === "ru" ? "Все статьи →" : "All articles →"}
          </Link>
        </div>
      </div>
    </section>
  );
}
