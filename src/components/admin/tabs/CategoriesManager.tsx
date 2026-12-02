"use client";

import React, { useState, useEffect } from "react";
import {
  CategoryDefinition,
  CategoryIconName,
  SubcategoryDefinition,
  getLocalizedValue,
  slugifyCategory,
} from "@/data/categories";
import { ProductItem } from "@/data/products";
import { Language } from "@/i18n/translations";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  FolderTree,
  Tag,
  Upload,
  FolderOpen,
  X,
  Check,
  Image as ImageIcon,
  Info,
  Coffee,
  Box,
  ShoppingBag,
  CupSoda,
  Layers,
  Sparkles,
  Package,
  LayoutGrid,
} from "lucide-react";

interface CategoriesManagerProps {
  categories: CategoryDefinition[];
  products: ProductItem[];
  editLang: Language;
  onUpdateCategories: (categories: CategoryDefinition[]) => void;
}

interface MediaPickerAsset {
  url: string;
  name: string;
  source: "supabase" | "local";
}

const ICON_OPTIONS: {
  id: CategoryIconName;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "box", label: "Qutu", Icon: Box },
  { id: "coffee", label: "Stəkan", Icon: Coffee },
  { id: "shopping-bag", label: "Çanta", Icon: ShoppingBag },
  { id: "cup-soda", label: "Soyuq içki", Icon: CupSoda },
  { id: "sparkles", label: "Pipet / Xüsusi", Icon: Sparkles },
  { id: "layers", label: "Aksessuar", Icon: Layers },
  { id: "package", label: "Paket", Icon: Package },
  { id: "grid", label: "Ümumi", Icon: LayoutGrid },
];

export function CategoriesManager({
  categories,
  products,
  editLang,
  onUpdateCategories,
}: CategoriesManagerProps) {
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState<CategoryIconName>("box");
  const [newSubDrafts, setNewSubDrafts] = useState<Record<string, string>>({});
  const [uploadingCatId, setUploadingCatId] = useState<string | null>(null);
  const [galleryCatId, setGalleryCatId] = useState<string | null>(null);
  const [galleryAssets, setGalleryAssets] = useState<MediaPickerAsset[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  useEffect(() => {
    if (galleryCatId) {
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
  }, [galleryCatId]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (!trimmed) return;

    let baseSlug = slugifyCategory(trimmed, "cat");
    let uniqueSlug = baseSlug;
    let counter = 2;
    const existingIds = new Set(categories.map((c) => c.id));
    while (existingIds.has(uniqueSlug) || uniqueSlug === "all") {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newCat: CategoryDefinition = {
      id: uniqueSlug,
      canonicalCategory: uniqueSlug,
      iconName: newCatIcon,
      imageUrl: "/images/products/hero-pizza-white.jpg",
      name: {
        az: trimmed,
        ru: trimmed,
        en: trimmed,
      },
      description: {
        az: `${trimmed} kateqoriyası üzrə fabrik məhsulları.`,
        ru: `Продукция категории ${trimmed} от фабрики SUNPAK MMC.`,
        en: `Factory packaging solutions for ${trimmed}.`,
      },
      badge: {
        az: "Yeni bölmə",
        ru: "Новый раздел",
        en: "New Section",
      },
      subcategories: [],
    };

    onUpdateCategories([...categories, newCat]);
    setNewCatName("");
  };

  const handleUpdateCategory = (idx: number, patch: Partial<CategoryDefinition>) => {
    const next = [...categories];
    next[idx] = { ...next[idx], ...patch };
    onUpdateCategories(next);
  };

  const handleMoveCategory = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= categories.length) return;
    const next = [...categories];
    [next[idx], next[target]] = [next[target], next[idx]];
    onUpdateCategories(next);
  };

  const handleDeleteCategory = (cat: CategoryDefinition) => {
    const usedCount = products.filter((p) => p.category === cat.id).length;
    if (usedCount > 0) {
      alert(
        `Bu kateqoriyada ${usedCount} məhsul var. Silməzdən əvvəl həmin məhsulların kateqoriyasını dəyişin.`
      );
      return;
    }
    if (
      !confirm(
        `"${getLocalizedValue(cat.name, editLang)}" kateqoriyasını silmək istəyirsiniz?`
      )
    ) {
      return;
    }
    onUpdateCategories(categories.filter((c) => c.id !== cat.id));
  };

  const handleAddSubcategory = (catIdx: number) => {
    const cat = categories[catIdx];
    const draft = (newSubDrafts[cat.id] || "").trim();
    if (!draft) return;

    const existingSubs = cat.subcategories || [];
    let baseSlug = slugifyCategory(draft, "sub");
    let uniqueSlug = baseSlug;
    let counter = 2;
    const used = new Set(existingSubs.map((s) => s.id));
    while (used.has(uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newSub: SubcategoryDefinition = {
      id: uniqueSlug,
      name: {
        az: draft,
        ru: draft,
        en: draft,
      },
    };

    handleUpdateCategory(catIdx, {
      subcategories: [...existingSubs, newSub],
    });
    setNewSubDrafts((prev) => ({ ...prev, [cat.id]: "" }));
  };

  const handleUpdateSubcategoryName = (
    catIdx: number,
    subIdx: number,
    value: string
  ) => {
    const cat = categories[catIdx];
    const subs = [...(cat.subcategories || [])];
    const target = subs[subIdx];
    subs[subIdx] = {
      ...target,
      name: {
        az: target.name.az || value,
        ru: target.name.ru || value,
        en: target.name.en || value,
        [editLang]: value,
      },
    };
    handleUpdateCategory(catIdx, { subcategories: subs });
  };

  const handleDeleteSubcategory = (catIdx: number, subId: string) => {
    const cat = categories[catIdx];
    const subs = (cat.subcategories || []).filter((s) => s.id !== subId);
    handleUpdateCategory(catIdx, { subcategories: subs });
  };

  const handleUploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>,
    catIdx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const catId = categories[catIdx].id;
    setUploadingCatId(catId);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        handleUpdateCategory(catIdx, { imageUrl: data.url });
      } else {
        alert(data.error || "Şəkil yükləmək mümkün olmadı.");
      }
    } catch {
      alert("Şəkil yüklənərkən xəta baş verdi.");
    } finally {
      setUploadingCatId(null);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Add New Category Card */}
      <form
        onSubmit={handleAddCategory}
        className="bg-white rounded-3xl p-6 border-2 border-[#EAE2D5] shadow-xs space-y-4"
      >
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-base font-black text-[#2B3A4E] flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-[#E5A83B]" />
              <span>Yeni Məhsul Kateqoriyası Əlavə Et</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Buradan yaradılan kateqoriyalar və alt kateqoriyalar saytın menyusunda, əsas səhifədə və məhsul kartlarında avtomatik görünür ({editLang.toUpperCase()}).
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
            <Info className="w-3.5 h-3.5 text-[#C88D25] shrink-0" />
            <span>Dəyişikliklərdən sonra «Dəyişiklikləri saxla» düyməsini basın.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-6">
            <label className="block text-[11px] font-bold text-[#5A6E82] mb-1">
              Kateqoriya adı ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              required
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="Məs: Salat qutuları / Салатные контейнеры"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-[11px] font-bold text-[#5A6E82] mb-1">
              İkon seçimi
            </label>
            <select
              value={newCatIcon}
              onChange={(e) => setNewCatIcon(e.target.value as CategoryIconName)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] cursor-pointer"
            >
              {ICON_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-black text-xs shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Kateqoriya Əlavə Et</span>
            </button>
          </div>
        </div>
      </form>

      {/* Categories List */}
      <div className="space-y-4">
        {categories.map((cat, idx) => {
          const prodCount = products.filter((p) => p.category === cat.id).length;
          const subs = cat.subcategories || [];
          const IconComponent =
            ICON_OPTIONS.find((i) => i.id === cat.iconName)?.Icon || LayoutGrid;
          const isUploading = uploadingCatId === cat.id;

          return (
            <div
              key={cat.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#EAE2D5] shadow-xs space-y-4"
            >
              {/* Header bar */}
              <div className="flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-[#F0EAE1]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#1E2B3A] text-[#E5A83B] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-black text-[#2B3A4E]">
                        {getLocalizedValue(cat.name, editLang)}
                      </span>
                      <code className="px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#EAE2D5] text-[10px] font-bold text-[#C88D25]">
                        /{cat.id}
                      </code>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                        {prodCount} məhsul
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(idx, -1)}
                    disabled={idx === 0}
                    title="Yuxarı"
                    className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#EAE2D5] text-[#2B3A4E] hover:border-[#E5A83B] disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(idx, 1)}
                    disabled={idx === categories.length - 1}
                    title="Aşağı"
                    className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#EAE2D5] text-[#2B3A4E] hover:border-[#E5A83B] disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    title="Kateqoriyanı sil"
                    className="p-1.5 rounded-lg bg-white border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Category Editable Fields + Cover Image */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Image preview + upload */}
                <div className="lg:col-span-4 flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5]">
                  <div className="w-16 h-16 rounded-xl bg-white border border-[#EAE2D5] flex items-center justify-center overflow-hidden shrink-0">
                    {cat.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cat.imageUrl}
                        alt={cat.name[editLang] || cat.id}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap gap-1.5">
                      <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2B3A4E] text-white text-[10px] font-bold cursor-pointer">
                        <Upload className="w-3 h-3 text-[#E5A83B]" />
                        <span>{isUploading ? "..." : "Şəkil yüklə"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadImage(e, idx)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setGalleryCatId(cat.id)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#EAE2D5] text-[#2B3A4E] text-[10px] font-bold cursor-pointer"
                      >
                        <FolderOpen className="w-3 h-3 text-[#C88D25]" />
                        <span>Qalereya</span>
                      </button>
                    </div>
                    <select
                      value={cat.iconName}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          iconName: e.target.value as CategoryIconName,
                        })
                      }
                      className="w-full px-2 py-1 rounded-lg bg-white border border-[#EAE2D5] text-[11px] font-bold text-[#2B3A4E]"
                    >
                      {ICON_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          İkon: {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Localized Name, Badge, Description */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#5A6E82] mb-1">
                      Ad ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={cat.name[editLang] || ""}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          name: { ...cat.name, [editLang]: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#5A6E82] mb-1">
                      Rozet / Sayı etiketi ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={cat.badge?.[editLang] || ""}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          badge: {
                            ...(cat.badge || { az: "", ru: "", en: "" }),
                            [editLang]: e.target.value,
                          },
                        })
                      }
                      placeholder="Məs: 30+ Çeşid"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-[#5A6E82] mb-1">
                      Təsvir ({editLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={cat.description?.[editLang] || ""}
                      onChange={(e) =>
                        handleUpdateCategory(idx, {
                          description: {
                            ...(cat.description || { az: "", ru: "", en: "" }),
                            [editLang]: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#5A6E82]"
                    />
                  </div>
                </div>
              </div>

              {/* Subcategories Management Box */}
              <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-black text-[#2B3A4E] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#C88D25]" />
                    <span>Alt Kateqoriyalar / Подкатегории ({subs.length})</span>
                  </span>
                </div>

                {subs.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {subs.map((sub, subIdx) => {
                      const subProdCount = products.filter(
                        (p) => p.category === cat.id && p.subcategory === sub.id
                      ).length;
                      return (
                        <div
                          key={sub.id}
                          className="flex items-center gap-2 bg-white border border-[#EAE2D5] rounded-xl px-2.5 py-1.5"
                        >
                          <input
                            type="text"
                            value={sub.name[editLang] || ""}
                            onChange={(e) =>
                              handleUpdateSubcategoryName(idx, subIdx, e.target.value)
                            }
                            className="flex-1 min-w-0 text-xs font-bold text-[#2B3A4E] bg-transparent outline-none"
                          />
                          <span className="text-[10px] font-bold text-slate-400 shrink-0">
                            {subProdCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteSubcategory(idx, sub.id)}
                            title="Alt kateqoriyanı sil"
                            className="text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Inline Add Subcategory */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newSubDrafts[cat.id] || ""}
                    onChange={(e) =>
                      setNewSubDrafts((prev) => ({
                        ...prev,
                        [cat.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSubcategory(idx);
                      }
                    }}
                    placeholder={`Yeni alt kateqoriya əlavə et (${editLang.toUpperCase()})...`}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSubcategory(idx)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-[#E5A83B] text-xs font-black cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Alt kateqoriya əlavə et</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Media Gallery Picker Modal for Category Image */}
      {galleryCatId && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGalleryCatId(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[82vh] flex flex-col overflow-hidden border-2 border-[#EAE2D5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#EAE2D5] flex items-center justify-between">
              <div>
                <h4 className="text-base font-black text-[#2B3A4E]">
                  Kateqoriya Şəkli Seçin
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setGalleryCatId(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-[#2B3A4E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {loadingGallery ? (
                <div className="py-12 text-center text-xs font-bold text-slate-400">
                  Şəkillər yüklənir...
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {galleryAssets.map((asset) => {
                    const targetIdx = categories.findIndex((c) => c.id === galleryCatId);
                    const isCurrent =
                      targetIdx >= 0 && categories[targetIdx].imageUrl === asset.url;
                    return (
                      <button
                        key={asset.url}
                        type="button"
                        onClick={() => {
                          if (targetIdx >= 0) {
                            handleUpdateCategory(targetIdx, { imageUrl: asset.url });
                          }
                          setGalleryCatId(null);
                        }}
                        className={`relative aspect-square rounded-2xl border-2 p-2 bg-[#FAF8F5] hover:border-[#E5A83B] flex items-center justify-center overflow-hidden cursor-pointer ${
                          isCurrent ? "border-[#1FA65D]" : "border-[#EAE2D5]"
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
