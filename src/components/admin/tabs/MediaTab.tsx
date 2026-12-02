"use client";

import React, { useState, useEffect } from "react";
import { Upload, Copy, Check, Image as ImageIcon, ExternalLink } from "lucide-react";

const DEFAULT_MEDIA_URLS = [
  "/images/products/hero-coffee-white.jpg",
  "/images/products/hero-pizza-box.jpg",
  "/images/products/hero-kraft-bag.jpg",
  "/images/products/hero-cocktail-cup.jpg",
  "/images/products/hero-burger-box.jpg",
  "/images/products/hero-fries-box.jpg",
];

export function MediaTab() {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedList, setUploadedList] = useState<string[]>(DEFAULT_MEDIA_URLS);

  useEffect(() => {
    fetch("/api/admin/upload")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.urls) && data.urls.length > 0) {
          setUploadedList(Array.from(new Set([...data.urls, ...DEFAULT_MEDIA_URLS])));
        }
      })
      .catch(() => {});
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setUploadedList([data.url, ...uploadedList]);
      } else {
        alert(data.error || "Şəkil yüklənə bilmədi");
      }
    } catch {
      alert("Şəkil yüklənərkən xəta baş verdi");
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[#E5A83B]" />
              <span>Media və Şəkillər Qalereyası</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Saytın məhsulları üçün şəkillər yükləyin və linkini bir kliklə kopyalayın.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-extrabold text-xs shadow-md transition-all cursor-pointer">
            <Upload className="w-4 h-4 text-[#E5A83B]" />
            <span>{uploading ? "Yüklənir..." : "Yeni Şəkil Yüklə"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {uploadedList.map((url, idx) => (
            <div
              key={idx}
              className="bg-[#FAF8F5] rounded-2xl border border-[#EAE2D5] overflow-hidden flex flex-col justify-between group hover:border-[#E5A83B] transition-all"
            >
              <div className="relative aspect-square overflow-hidden bg-white">
                <img
                  src={url}
                  alt={`Media ${idx}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-3 space-y-2">
                <div className="text-[10px] font-mono text-slate-500 truncate" title={url}>
                  {url}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-slate-700 hover:text-[#2B3A4E] text-[11px] font-bold transition-all cursor-pointer"
                  >
                    {copiedUrl === url ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600">Kopyalandı!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#E5A83B]" />
                        <span>URL kopyala</span>
                      </>
                    )}
                  </button>

                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-slate-600 hover:text-[#2B3A4E] transition-all"
                    title="Şəklə bax"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

