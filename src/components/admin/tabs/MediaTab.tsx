"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Upload,
  Copy,
  Check,
  Image as ImageIcon,
  ExternalLink,
  Trash2,
  Search,
  Cloud,
  HardDrive,
} from "lucide-react";

interface MediaAsset {
  url: string;
  name: string;
  source: "supabase" | "local";
  storagePath?: string;
}

export function MediaTab() {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deletingPath, setDeletingPath] = useState<string | null>(null);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [filter, setFilter] = useState<"all" | "supabase" | "local">("all");
  const [search, setSearch] = useState("");
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const loadAssets = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/upload");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.assets)) {
          setAssets(data.assets);
        }
      }
    } catch {
      // ignore fetch error
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatusMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        const created: MediaAsset = data.asset || {
          url: data.url,
          name: file.name,
          source: "supabase",
        };
        setAssets((prev) => [created, ...prev]);
        setStatusMsg({ ok: true, text: "Şəkil Supabase Storage-ə yükləndi!" });
      } else {
        setStatusMsg({ ok: false, text: data.error || "Şəkil yüklənə bilmədi" });
      }
    } catch {
      setStatusMsg({ ok: false, text: "Şəkil yüklənərkən xəta baş verdi" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!asset.storagePath) return;
    if (!confirm(`"${asset.name}" faylını Supabase Storage-dən silmək istədiyinizə əminsiniz?`)) {
      return;
    }

    setDeletingPath(asset.storagePath);
    try {
      const res = await fetch(
        `/api/admin/upload?path=${encodeURIComponent(asset.storagePath)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setAssets((prev) => prev.filter((a) => a.storagePath !== asset.storagePath));
        setStatusMsg({ ok: true, text: "Şəkil Storage-dən silindi." });
      } else {
        const data = await res.json();
        setStatusMsg({ ok: false, text: data.error || "Silmək mümkün olmadı" });
      }
    } finally {
      setDeletingPath(null);
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const filtered = assets.filter((a) => {
    if (filter !== "all" && a.source !== filter) return false;
    if (search.trim() && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const supabaseCount = assets.filter((a) => a.source === "supabase").length;

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[#E5A83B]" />
              <span>Media və Şəkillər Qalereyası</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Cəmi {assets.length} fayl ({supabaseCount} Supabase Storage · {assets.length - supabaseCount} lokal kataloq)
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

        {statusMsg && (
          <div
            className={`px-4 py-3 rounded-xl border text-xs font-bold ${
              statusMsg.ok
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Fayl adına görə axtar..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-[#FAF8F5] p-1 rounded-xl border border-[#EAE2D5]">
            {(
              [
                { id: "all", label: "Hamısı" },
                { id: "supabase", label: "Supabase Bulud" },
                { id: "local", label: "Sayt Şəkilləri" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#2B3A4E] text-[#E5A83B] shadow-2xs"
                    : "text-slate-600 hover:text-[#2B3A4E]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((asset) => (
            <div
              key={asset.url}
              className="bg-[#FAF8F5] rounded-2xl border border-[#EAE2D5] overflow-hidden flex flex-col justify-between group hover:border-[#E5A83B] transition-all"
            >
              <div className="relative aspect-square overflow-hidden bg-white p-2">
                <img
                  src={asset.url}
                  alt={asset.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                    asset.source === "supabase"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {asset.source === "supabase" ? (
                    <>
                      <Cloud className="w-3 h-3" />
                      <span>Cloud</span>
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3 h-3" />
                      <span>Static</span>
                    </>
                  )}
                </span>
              </div>

              <div className="p-3 space-y-2 border-t border-[#EAE2D5]">
                <div className="text-[11px] font-bold text-[#2B3A4E] truncate" title={asset.name}>
                  {asset.name}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(asset.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-slate-700 hover:text-[#2B3A4E] text-[11px] font-bold transition-all cursor-pointer"
                  >
                    {copiedUrl === asset.url ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600">Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#E5A83B]" />
                        <span>URL</span>
                      </>
                    )}
                  </button>

                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-slate-600 hover:text-[#2B3A4E] transition-all"
                    title="Şəklə bax"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {asset.source === "supabase" && asset.storagePath && (
                    <button
                      type="button"
                      disabled={deletingPath === asset.storagePath}
                      onClick={() => handleDelete(asset)}
                      className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-red-300 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer disabled:opacity-50"
                      title="Storage-dən sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
