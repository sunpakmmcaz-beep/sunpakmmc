"use client";

import React, { useState, useEffect } from "react";
import { PartnerItem, PartnersSettings } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import {
  Handshake,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  FolderOpen,
  X,
  Image as ImageIcon,
  Check,
  Info,
} from "lucide-react";

interface PartnersTabProps {
  partners: PartnersSettings;
  editLang: Language;
  onUpdatePartners: (partners: PartnersSettings) => void;
}

interface MediaPickerAsset {
  url: string;
  name: string;
  source: "supabase" | "local";
}

export function PartnersTab({
  partners,
  editLang,
  onUpdatePartners,
}: PartnersTabProps) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [galleryPartnerId, setGalleryPartnerId] = useState<string | null>(null);
  const [galleryAssets, setGalleryAssets] = useState<MediaPickerAsset[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  const items = partners?.items || [];

  useEffect(() => {
    if (galleryPartnerId) {
      setLoadingGallery(true);
      fetch("/api/admin/upload")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.assets)) {
            setGalleryAssets(data.assets);
          }
        })
        .catch(() => {})
        .finally(() => setLoadingGallery(false));
    }
  }, [galleryPartnerId]);

  const handleUpdatePartner = (idx: number, patch: Partial<PartnerItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onUpdatePartners({ ...partners, items: next });
  };

  const handleUpdateTag = (idx: number, value: string) => {
    const target = items[idx];
    const currentTag: Record<Language, string> =
      typeof target.tag === "string"
        ? { az: target.tag, ru: target.tag, en: target.tag }
        : {
            az: target.tag?.az || "",
            ru: target.tag?.ru || "",
            en: target.tag?.en || "",
          };
    handleUpdatePartner(idx, {
      tag: { ...currentTag, [editLang]: value },
    });
  };

  const handleAddPartner = () => {
    const newPartner: PartnerItem = {
      id: `partner-${Date.now()}`,
      name: "Yeni Tərəfdaş",
      tag: {
        az: "Brend / Restoran",
        ru: "Бренд / Ресторан",
        en: "Brand / Partner",
      },
      logoUrl: "",
    };
    onUpdatePartners({
      ...partners,
      items: [...items, newPartner],
    });
  };

  const handleRemovePartner = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onUpdatePartners({ ...partners, items: next });
  };

  const handleMovePartner = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onUpdatePartners({ ...partners, items: next });
  };

  const handleUploadLogo = async (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const partnerId = items[idx].id;
    setUploadingId(partnerId);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        handleUpdatePartner(idx, { logoUrl: data.url });
      } else {
        alert(data.error || "Loqotip yükləmək mümkün olmadı.");
      }
    } catch {
      alert("Şəkil yüklənərkən xəta baş verdi.");
    } finally {
      setUploadingId(null);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-6 max-w-5xl pb-16">
      {/* Section Heading Settings */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-5">
        <div className="flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-[#F0EAE1]">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <Handshake className="w-5 h-5 text-[#E5A83B]" />
              <span>Etibarlı Tərəfdaşlar və Brendlər Bloku</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Ana səhifədə görünən tərəfdaş şirkətlərin adlarını, sahələrini və loqotiplərini idarə edin (
              {editLang.toUpperCase()}).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddPartner}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-[#E5A83B] text-xs font-black transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Tərəfdaş Əlavə Et</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-black uppercase text-[#5A6E82] mb-1">
              Kiçik Başlıq / Rozet ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={partners?.badge?.[editLang] || ""}
              onChange={(e) =>
                onUpdatePartners({
                  ...partners,
                  badge: { ...(partners.badge || { az: "", ru: "", en: "" }), [editLang]: e.target.value },
                })
              }
              placeholder="Etibarlı Tərəfdaşlar"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase text-[#5A6E82] mb-1">
              Əsas Bölmə Başlığı ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={partners?.title?.[editLang] || ""}
              onChange={(e) =>
                onUpdatePartners({
                  ...partners,
                  title: { ...(partners.title || { az: "", ru: "", en: "" }), [editLang]: e.target.value },
                })
              }
              placeholder="Bizi seçən aparıcı brendlər və şirkətlər"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>
        </div>
      </div>

      {/* Partners Cards List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h4 className="text-sm font-black text-[#2B3A4E]">
            Tərəfdaş Siyahısı ({items.length})
          </h4>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
            <Info className="w-3.5 h-3.5 text-[#C88D25] shrink-0" />
            <span>Dəyişikliklərdən sonra yuxarı sağda «Dəyişiklikləri saxla» düyməsini basın.</span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#EAE2D5] bg-[#FAF8F5] p-8 text-center space-y-3">
            <Handshake className="w-10 h-10 text-[#C88D25]/60 mx-auto" />
            <div className="text-sm font-bold text-[#2B3A4E]">
              Hazırda heç bir tərəfdaş əlavə edilməyib
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              «Yeni Tərəfdaş Əlavə Et» düyməsi ilə şirkət adını və loqotipini yükləyin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((partner, idx) => {
              const tagValue =
                typeof partner.tag === "string"
                  ? partner.tag
                  : partner.tag?.[editLang] || "";
              const isUploading = uploadingId === partner.id;

              return (
                <div
                  key={partner.id || idx}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#EAE2D5] space-y-3.5"
                >
                  {/* Top controls */}
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EAE2D5]">
                    <span className="text-[11px] font-black text-[#C88D25] uppercase tracking-wider">
                      TƏRƏFDAŞ #{idx + 1}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMovePartner(idx, -1)}
                        disabled={idx === 0}
                        title="Yuxarı / Sola çək"
                        className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] text-[#2B3A4E] hover:border-[#E5A83B] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMovePartner(idx, 1)}
                        disabled={idx === items.length - 1}
                        title="Aşağı / Sağa çək"
                        className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] text-[#2B3A4E] hover:border-[#E5A83B] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemovePartner(idx)}
                        title="Sil"
                        className="p-1.5 rounded-lg bg-white border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Logo Preview & Upload Row */}
                  <div className="flex items-center gap-3">
                    <div className="w-20 h-16 rounded-xl bg-white border border-[#EAE2D5] flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                      {partner.logoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-[10px] font-bold text-slate-400 leading-tight">
                          <ImageIcon className="w-4 h-4 mx-auto mb-0.5 text-slate-300" />
                          Loqo yoxdur
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-[11px] font-bold cursor-pointer transition-colors">
                          <Upload className="w-3 h-3 text-[#E5A83B]" />
                          <span>{isUploading ? "Yüklənir..." : "Loqo yüklə"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleUploadLogo(e, idx)}
                            disabled={isUploading}
                            className="hidden"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => setGalleryPartnerId(partner.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#FAF3E3] border border-[#EAE2D5] text-[#2B3A4E] text-[11px] font-bold cursor-pointer transition-colors"
                        >
                          <FolderOpen className="w-3 h-3 text-[#C88D25]" />
                          <span>Qalereyadan seç</span>
                        </button>

                        {partner.logoUrl && (
                          <button
                            type="button"
                            onClick={() => handleUpdatePartner(idx, { logoUrl: "" })}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white border border-red-200 text-red-500 hover:bg-red-50 text-[11px] font-bold cursor-pointer"
                            title="Loqonu sil"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        value={partner.logoUrl || ""}
                        onChange={(e) => handleUpdatePartner(idx, { logoUrl: e.target.value })}
                        placeholder="və ya şəkil linkini yapışdırın..."
                        className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-[11px] text-[#2B3A4E] focus:outline-none focus:ring-1 focus:ring-[#E5A83B]"
                      />
                    </div>
                  </div>

                  {/* Name & Tag Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#5A6E82] mb-1">
                        Şirkət / Brend adı
                      </label>
                      <input
                        type="text"
                        value={partner.name}
                        onChange={(e) => handleUpdatePartner(idx, { name: e.target.value })}
                        placeholder="Məs: Azersun Holding"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#5A6E82] mb-1">
                        Sahə / Alt yazı ({editLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={tagValue}
                        onChange={(e) => handleUpdateTag(idx, e.target.value)}
                        placeholder="Məs: Qida sənayesi"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-[#5A6E82] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Media Gallery Picker Modal */}
      {galleryPartnerId && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGalleryPartnerId(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[82vh] flex flex-col overflow-hidden border-2 border-[#EAE2D5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#EAE2D5] flex items-center justify-between">
              <div>
                <h4 className="text-base font-black text-[#2B3A4E]">
                  Media Qalereyasından Loqotip Seçin
                </h4>
                <p className="text-xs text-slate-500">
                  Supabase Storage və saytda yüklənmiş şəkillər
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryPartnerId(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {loadingGallery ? (
                <div className="py-12 text-center text-xs font-bold text-slate-400">
                  Şəkillər yüklənir...
                </div>
              ) : galleryAssets.length === 0 ? (
                <div className="py-12 text-center text-xs font-bold text-slate-400">
                  Qalereyada şəkil tapılmadı. «Loqo yüklə» ilə yeni şəkil əlavə edin.
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {galleryAssets.map((asset) => {
                    const targetIdx = items.findIndex((p) => p.id === galleryPartnerId);
                    const isCurrent =
                      targetIdx >= 0 && items[targetIdx].logoUrl === asset.url;
                    return (
                      <button
                        key={asset.url}
                        type="button"
                        onClick={() => {
                          if (targetIdx >= 0) {
                            handleUpdatePartner(targetIdx, { logoUrl: asset.url });
                          }
                          setGalleryPartnerId(null);
                        }}
                        className={`group relative aspect-square rounded-2xl border-2 p-2 bg-[#FAF8F5] hover:border-[#E5A83B] transition-all flex items-center justify-center overflow-hidden cursor-pointer ${
                          isCurrent ? "border-[#1FA65D] ring-2 ring-[#1FA65D]/30" : "border-[#EAE2D5]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset.url}
                          alt={asset.name}
                          className="max-w-full max-h-full object-contain"
                        />
                        {isCurrent && (
                          <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#1FA65D] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
