"use client";

import React from "react";
import { AboutSettings, VideoItem } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { parseVideoUrl } from "@/lib/videoUtils";
import {
  Building2,
  Video,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Play,
} from "lucide-react";

interface AboutTabProps {
  about: AboutSettings;
  editLang: Language;
  onUpdateAbout: (about: AboutSettings) => void;
}

export function AboutTab({ about, editLang, onUpdateAbout }: AboutTabProps) {
  const features = about.features || [];
  const paragraphs = about.paragraphs[editLang] || about.paragraphs.az || [];
  const videos = about.videos || [];

  const updateTitle = (val: string) => {
    onUpdateAbout({
      ...about,
      title: {
        ...about.title,
        [editLang]: val,
      },
    });
  };

  const updateParagraph = (index: number, val: string) => {
    const list = [...paragraphs];
    list[index] = val;
    onUpdateAbout({
      ...about,
      paragraphs: {
        ...about.paragraphs,
        [editLang]: list,
      },
    });
  };

  const updateFeature = (
    index: number,
    field: "title" | "desc",
    val: string
  ) => {
    const list = [...features];
    list[index] = {
      ...list[index],
      [field]: {
        ...list[index][field],
        [editLang]: val,
      },
    };
    onUpdateAbout({ ...about, features: list });
  };

  const handleAddVideo = () => {
    const newVideo: VideoItem = {
      id: `vid-${Date.now()}`,
      url: "",
      title: {
        az: "Yeni istehsalat videosu",
        ru: "Новое видео с производства",
        en: "New production video",
      },
      duration: "",
    };
    onUpdateAbout({
      ...about,
      videos: [...videos, newVideo],
    });
  };

  const handleUpdateVideo = (index: number, patch: Partial<VideoItem>) => {
    const next = [...videos];
    next[index] = { ...next[index], ...patch };
    onUpdateAbout({ ...about, videos: next });
  };

  const handleMoveVideo = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= videos.length) return;
    const next = [...videos];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onUpdateAbout({ ...about, videos: next });
  };

  const handleRemoveVideo = (index: number) => {
    if (!confirm("Bu videonu karuseldən silmək istədiyinizə əminsiniz?")) return;
    onUpdateAbout({
      ...about,
      videos: videos.filter((_, idx) => idx !== index),
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#E5A83B]" />
            <span>«Haqqımızda» və Üstünlüklər Bloku</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Fabrik haqqında məlumatlar, istehsal prinsipləri və əsas rəqabət üstünlükləri ({editLang.toUpperCase()}).
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
            Bölmə Başlığı ({editLang.toUpperCase()})
          </label>
          <input
            type="text"
            value={about.title[editLang] || ""}
            onChange={(e) => updateTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
          />
        </div>

        {/* Paragraphs */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-[#2B3A4E]">
            Mətn Paraqrafları ({editLang.toUpperCase()})
          </label>
          {paragraphs.map((p, idx) => (
            <textarea
              key={idx}
              rows={3}
              value={p}
              onChange={(e) => updateParagraph(idx, e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-slate-700"
            />
          ))}
        </div>

        {/* 4 Features */}
        <div className="pt-4 border-t border-[#EAE2D5] space-y-4">
          <h4 className="text-sm font-extrabold text-[#2B3A4E]">
            4 Əsas Üstünlük Kartı
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2"
              >
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Kart #{idx + 1}
                </label>
                <input
                  type="text"
                  value={feat.title[editLang] || ""}
                  onChange={(e) => updateFeature(idx, "title", e.target.value)}
                  placeholder="Üstünlük başlığı"
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                />
                <textarea
                  rows={2}
                  value={feat.desc[editLang] || ""}
                  onChange={(e) => updateFeature(idx, "desc", e.target.value)}
                  placeholder="Üstünlük təsviri"
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-slate-600"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Carousel Manager */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <Video className="w-5 h-5 text-[#E5A83B]" />
              <span>İstehsalat Video Karuseli («Haqqımızda» altında)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              YouTube, YouTube Shorts, Vimeo və ya birbaşa .mp4 video linkləri əlavə edin. Əlavə etdikdən sonra yuxarıdakı «Dəyişiklikləri saxla» düyməsini sıxın.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddVideo}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs shadow-sm cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Video Əlavə Et</span>
          </button>
        </div>

        {videos.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] text-center space-y-2">
            <Video className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs font-bold text-[#2B3A4E]">
              Hələ video əlavə edilməyib
            </p>
            <p className="text-[11px] text-slate-500">
              «Video Əlavə Et» düyməsini sıxaraq YouTube və ya digər video linkini yerləşdirin.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {videos.map((vid, idx) => {
              const parsed = parseVideoUrl(vid.url);
              return (
                <div
                  key={vid.id}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#2B3A4E] text-[#E5A83B] text-[10px] font-black">
                        Video #{idx + 1}
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-white border border-[#EAE2D5] text-slate-600">
                        {parsed.platform}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveVideo(idx, -1)}
                        className="p-1 rounded-lg bg-white border border-[#EAE2D5] text-slate-500 hover:text-[#2B3A4E] disabled:opacity-40 cursor-pointer"
                        title="Yuxarı"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === videos.length - 1}
                        onClick={() => handleMoveVideo(idx, 1)}
                        className="p-1 rounded-lg bg-white border border-[#EAE2D5] text-slate-500 hover:text-[#2B3A4E] disabled:opacity-40 cursor-pointer"
                        title="Aşağı"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveVideo(idx)}
                        className="p-1 rounded-lg bg-white border border-[#EAE2D5] text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 items-start">
                    {/* Live thumbnail preview */}
                    <div className="w-full sm:w-36 aspect-video rounded-xl bg-[#1E2B3A] overflow-hidden border border-[#EAE2D5] flex items-center justify-center shrink-0 relative">
                      {parsed.thumbnailUrl ? (
                        <img
                          src={parsed.thumbnailUrl}
                          alt="Thumbnail"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Play className="w-6 h-6 text-[#E5A83B]" />
                      )}
                    </div>

                    <div className="flex-1 w-full space-y-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                          Video Linki (YouTube / Shorts / Vimeo / MP4) *
                        </label>
                        <input
                          type="url"
                          value={vid.url}
                          onChange={(e) => handleUpdateVideo(idx, { url: e.target.value })}
                          placeholder="https://www.youtube.com/watch?v=... və ya https://youtu.be/..."
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <div className="sm:col-span-3">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                            Video Başlığı ({editLang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            value={vid.title[editLang] || ""}
                            onChange={(e) =>
                              handleUpdateVideo(idx, {
                                title: {
                                  az: vid.title.az || "",
                                  ru: vid.title.ru || "",
                                  en: vid.title.en || "",
                                  [editLang]: e.target.value,
                                },
                              })
                            }
                            placeholder="Kağız stəkanların istehsal prosesi"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                            Müddət (ixtiyari)
                          </label>
                          <input
                            type="text"
                            value={vid.duration || ""}
                            onChange={(e) => handleUpdateVideo(idx, { duration: e.target.value })}
                            placeholder="01:30"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
