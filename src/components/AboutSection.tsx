"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Factory,
  Award,
  Recycle,
  ArrowUpRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Video,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { parseVideoUrl } from "@/lib/videoUtils";

export function AboutSection() {
  const { language, t } = useLanguage();
  const { content } = useSiteData();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const phonePrimary = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const phoneSecondary = content.contacts?.phoneSecondary || "+994 55 395 17 87";

  const aboutTitle = content.about?.title?.[language] || t.about.title;
  const aboutBadge = content.about?.badge?.[language] || t.about.sectionBadge;
  const paragraphs =
    content.about?.paragraphs?.[language]?.filter(Boolean) ||
    [t.about.description, t.about.secondaryDescription];
  const features =
    content.about?.features && content.about.features.length > 0
      ? content.about.features.map((f) => f.title?.[language] || f.desc?.[language] || "")
      : t.about.features;

  const videos = (content.about?.videos || []).filter((v) => v.url && v.url.trim().length > 0);

  const scrollVideos = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  const videoSectionLabels = {
    az: {
      badge: "İSTEHSALAT VƏ MƏHSUL VİDEOLARI",
      title: "Fabrikimizdən və Məhsullardan Videolar",
      watchExternal: "Videonu aç",
    },
    ru: {
      badge: "ВИДЕО С ПРОИЗВОДСТВА",
      title: "Видеообзоры фабрики и продукции",
      watchExternal: "Смотреть видео",
    },
    en: {
      badge: "PRODUCTION & PRODUCT VIDEOS",
      title: "Videos From Our Factory & Catalog",
      watchExternal: "Watch video",
    },
  }[language];

  return (
    <section id="about" className="section-phi bg-white border-b border-[#EAE2D5] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-[34px] lg:space-y-[55px]">
        <div className="golden-grid-reverse gap-[21px] lg:gap-[34px] items-center">
          {/* Left Visual Column (Golden Minor: 38.2%) */}
          <div className="min-w-0">
            <ScrollReveal direction="up" distance={21}>
              <div className="bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] rounded-[21px] p-[21px] sm:p-[34px] text-white shadow-xl relative overflow-hidden border-2 border-[#E5A83B]">
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between">
                    <Image
                      src="/sunpak-logo-white.png"
                      alt="SUNPAK MMC"
                      width={150}
                      height={46}
                      className="h-10 w-auto object-contain"
                    />
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#E5A83B] text-xs font-bold">
                      <Factory className="w-3.5 h-3.5 text-[#E5A83B]" />
                      <span>BAKU • 2026</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold leading-snug text-white">
                    {t.header.companyName} — {t.header.companyTagline}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                      <Award className="w-6 h-6 text-[#E5A83B] mb-2" />
                      <div className="text-lg font-extrabold text-white">Food-Safe</div>
                      <div className="text-xs text-slate-300">PE & Eco-Kraft</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
                      <Recycle className="w-6 h-6 text-emerald-400 mb-2" />
                      <div className="text-lg font-extrabold text-white">100% Eco</div>
                      <div className="text-xs text-slate-300">Recyclable Paper</div>
                    </div>
                  </div>

                  <div className="bg-white text-[#2B3A4E] rounded-2xl p-4 flex items-center justify-between border border-[#EAE2D5] shadow-xs">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#C88D25] uppercase tracking-wide">
                        Bakı İstehsalat Mərkəzi
                      </div>
                      <div className="text-sm font-extrabold text-[#2B3A4E] truncate">
                        {phonePrimary} • {phoneSecondary}
                      </div>
                    </div>
                    <a
                      href="#contacts"
                      className="w-9 h-9 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center hover:bg-[#E5A83B] hover:text-[#1E2B3A] transition-colors shrink-0 ml-2"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content Column (Golden Major: 61.8%) */}
          <div className="space-y-[21px] min-w-0">
            <ScrollReveal delay={120} direction="up" distance={21}>
              <span className="inline-block px-[13px] py-[5px] rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-xs font-extrabold tracking-wider uppercase">
                {aboutBadge}
              </span>

              <h2 className="section-title-phi font-extrabold text-[#2B3A4E] tracking-tight leading-tight mt-3">
                {aboutTitle}
              </h2>

              {paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`${idx === 0 ? "text-base text-slate-700 mt-4" : "text-sm sm:text-base text-slate-600 mt-3"} leading-relaxed`}
                >
                  {p}
                </p>
              ))}

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-5">
                {features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EAE2D5]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#E5A83B] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-[#2B3A4E]">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>

        {/* Video Carousel Block below About Us (driven by Admin -> Haqqımızda -> Video Karuseli) */}
        {videos.length > 0 && (
          <div className="pt-[21px] sm:pt-[34px] border-t border-[#EAE2D5]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C93B2B] mb-1">
                  <Video className="w-3.5 h-3.5" />
                  <span>{videoSectionLabels.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#1E2B3A] tracking-tight">
                  {videoSectionLabels.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollVideos("left")}
                  aria-label="Əvvəlki video"
                  className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#D5DCE4] hover:border-[#1E2B3A] text-[#1E2B3A] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollVideos("right")}
                  aria-label="Növbəti video"
                  className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#D5DCE4] hover:border-[#1E2B3A] text-[#1E2B3A] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {videos.map((video) => {
                const parsed = parseVideoUrl(video.url);
                const isPlaying = playingId === video.id;
                const videoTitle = video.title?.[language] || video.title?.az || "SUNPAK MMC Video";

                return (
                  <div
                    key={video.id}
                    className="w-[285px] sm:w-[350px] shrink-0 snap-start bg-[#FAF8F5] rounded-[21px] border-2 border-[#EAE2D5] hover:border-[#E5A83B] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    {/* Video Stage (16:9) */}
                    <div className="relative aspect-video w-full bg-[#1E2B3A] overflow-hidden">
                      {parsed.platform === "mp4" && parsed.embedUrl ? (
                        <video
                          src={parsed.embedUrl}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : isPlaying && (parsed.platform === "youtube" || parsed.platform === "vimeo") && parsed.embedUrl ? (
                        <iframe
                          src={parsed.embedUrl}
                          title={videoTitle}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : parsed.platform === "youtube" || parsed.platform === "vimeo" ? (
                        <button
                          type="button"
                          onClick={() => setPlayingId(video.id)}
                          aria-label={videoTitle}
                          className="relative w-full h-full flex items-center justify-center group cursor-pointer"
                        >
                          {parsed.thumbnailUrl ? (
                            <img
                              src={parsed.thumbnailUrl}
                              alt={videoTitle}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A]" />
                          )}
                          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-[#E5A83B] group-hover:scale-110 text-[#1E2B3A] flex items-center justify-center shadow-xl transition-transform">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </div>
                          </div>
                          {video.duration && (
                            <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold">
                              {video.duration}
                            </span>
                          )}
                        </button>
                      ) : (
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-full bg-gradient-to-br from-[#2B3A4E] to-[#1E2B3A] flex flex-col items-center justify-center gap-2 text-white p-4 hover:opacity-95 transition-opacity"
                        >
                          <div className="w-12 h-12 rounded-full bg-[#E5A83B] text-[#1E2B3A] flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E5A83B]">
                            <span>{videoSectionLabels.watchExternal}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </a>
                      )}
                    </div>

                    {/* Title & Meta */}
                    <div className="p-4 flex items-center justify-between gap-2 bg-white flex-1">
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#1E2B3A] line-clamp-2 leading-snug">
                        {videoTitle}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/30 shrink-0">
                        {parsed.platform === "youtube"
                          ? "YouTube"
                          : parsed.platform === "vimeo"
                          ? "Vimeo"
                          : parsed.platform === "mp4"
                          ? "Video"
                          : "Link"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
