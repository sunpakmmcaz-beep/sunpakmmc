"use client";

import React, { useState, useEffect } from "react";
import { ProductItem, formatPriceAZN } from "@/data/products";
import {
  CategoryDefinition,
  DEFAULT_ASSIGNABLE_CATEGORIES,
  getLocalizedValue,
} from "@/data/categories";
import { CategoriesManager } from "./CategoriesManager";
import { Language } from "@/i18n/translations";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Upload,
  X,
  Image as ImageIcon,
  Layers,
  FolderOpen,
  Check,
  FolderTree,
  Package,
} from "lucide-react";

interface ProductsTabProps {
  products: ProductItem[];
  categories?: CategoryDefinition[];
  editLang: Language;
  onUpdateProducts: (products: ProductItem[]) => void;
  onUpdateCategories?: (categories: CategoryDefinition[]) => void;
}

interface MediaPickerAsset {
  url: string;
  name: string;
  source: "supabase" | "local";
}

export function ProductsTab({
  products,
  categories: propCategories,
  editLang,
  onUpdateProducts,
  onUpdateCategories,
}: ProductsTabProps) {
  const categories =
    propCategories && propCategories.length > 0
      ? propCategories
      : DEFAULT_ASSIGNABLE_CATEGORIES;
  const [viewMode, setViewMode] = useState<"products" | "categories">("products");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);

  // Gallery picker target: "main" | sizeName | null
  const [galleryTarget, setGalleryTarget] = useState<string | null>(null);
  const [galleryAssets, setGalleryAssets] = useState<MediaPickerAsset[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  useEffect(() => {
    if (galleryTarget) {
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
  }, [galleryTarget]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    const q = searchTerm.toLowerCase().trim();
    if (!q) return matchesCategory;

    const matchesText =
      (p.title.az || "").toLowerCase().includes(q) ||
      (p.title.ru || "").toLowerCase().includes(q) ||
      (p.title.en || "").toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      (p.code || "").toLowerCase().includes(q) ||
      (p.sizeCodes
        ? Object.values(p.sizeCodes).some((c) => c.toLowerCase().includes(q))
        : false);

    return matchesCategory && matchesText;
  });

  const handleStartCreate = () => {
    const newId = `product-${Date.now()}`;
    const emptyProduct: ProductItem = {
      id: newId,
      code: String(Math.floor(1000 + Math.random() * 8999)),
      price: 0.1,
      minOrder: 100,
      inStock: true,
      priceIncludesLogo: false,
      category: "cardboard-boxes",
      imageUrl: "/images/products/hero-coffee-white.jpg",
      illustration: "coffee-cup-logo",
      accentTone: "kraft",
      customLogo: true,
      featuredBadge: {
        az: "Yeni",
        ru: "Новинка",
        en: "New",
      },
      title: {
        az: "Yeni Məhsul",
        ru: "Новый товар",
        en: "New Product",
      },
      description: {
        az: "Məhsul haqqında ətraflı məlumat.",
        ru: "Подробное описание товара.",
        en: "Detailed product description.",
      },
      sizes: ["Standart"],
      materialInfo: {
        az: "100% Qida kartonu",
        ru: "100% Пищевой картон",
        en: "100% Food-grade paperboard",
      },
    };
    setEditingProduct(emptyProduct);
    setIsCreatingNew(true);
  };

  const handleStartEdit = (product: ProductItem) => {
    setEditingProduct(JSON.parse(JSON.stringify(product)));
    setIsCreatingNew(false);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const cleanSizes = editingProduct.sizes.map((s) => s.trim()).filter(Boolean);
    const normalized: ProductItem = {
      ...editingProduct,
      sizes: cleanSizes.length > 0 ? cleanSizes : ["Standart"],
    };

    if (isCreatingNew) {
      onUpdateProducts([normalized, ...products]);
    } else {
      onUpdateProducts(
        products.map((p) => (p.id === normalized.id ? normalized : p))
      );
    }

    setEditingProduct(null);
    setIsCreatingNew(false);
    setGalleryTarget(null);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Bu məhsulu silmək istədiyinizdən əminsiniz?")) {
      onUpdateProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleDuplicateProduct = (product: ProductItem) => {
    const duplicated: ProductItem = {
      ...JSON.parse(JSON.stringify(product)),
      id: `${product.id}-copy-${Date.now().toString().slice(-4)}`,
      title: {
        az: `${product.title.az} (Kopya)`,
        ru: `${product.title.ru} (Копия)`,
        en: `${product.title.en} (Copy)`,
      },
    };
    onUpdateProducts([duplicated, ...products]);
  };

  const handleToggleStock = (product: ProductItem) => {
    const nextInStock = product.inStock === false;
    onUpdateProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, inStock: nextInStock } : p
      )
    );
  };

  const uploadFileToTarget = async (file: File, target: "main" | string) => {
    if (!editingProduct) return;
    setUploadingTarget(target);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        if (target === "main") {
          setEditingProduct((prev) => (prev ? { ...prev, imageUrl: data.url } : prev));
        } else {
          setEditingProduct((prev) =>
            prev
              ? {
                  ...prev,
                  sizeImages: { ...(prev.sizeImages || {}), [target]: data.url },
                }
              : prev
          );
        }
        setGalleryAssets((prev) =>
          prev.length > 0
            ? [{ url: data.url, name: file.name, source: "supabase" }, ...prev]
            : prev
        );
      } else {
        alert(data.error || "Şəkil yüklənə bilmədi");
      }
    } catch {
      alert("Şəkil yüklənməsi zamanı xəta baş verdi");
    } finally {
      setUploadingTarget(null);
    }
  };

  const applyGalleryUrl = (url: string) => {
    if (!editingProduct || !galleryTarget) return;
    if (galleryTarget === "main") {
      setEditingProduct({ ...editingProduct, imageUrl: url });
    } else {
      setEditingProduct({
        ...editingProduct,
        sizeImages: {
          ...(editingProduct.sizeImages || {}),
          [galleryTarget]: url,
        },
      });
    }
    setGalleryTarget(null);
  };

  const handleRenameSize = (index: number, nextName: string) => {
    if (!editingProduct) return;
    const oldName = editingProduct.sizes[index];
    const updatedSizes = [...editingProduct.sizes];
    updatedSizes[index] = nextName;

    const migrateMap = <T,>(map?: Record<string, T>) => {
      if (!map || oldName === nextName || !(oldName in map)) return map;
      const copy = { ...map };
      copy[nextName] = copy[oldName];
      delete copy[oldName];
      return copy;
    };

    setEditingProduct({
      ...editingProduct,
      sizes: updatedSizes,
      sizePrices: migrateMap(editingProduct.sizePrices),
      sizeCodes: migrateMap(editingProduct.sizeCodes),
      sizeImages: migrateMap(editingProduct.sizeImages),
      sizeUnits: migrateMap(editingProduct.sizeUnits),
      sizeDescriptions: migrateMap(editingProduct.sizeDescriptions),
      sizeMaterials: migrateMap(editingProduct.sizeMaterials),
      sizeSpecs: migrateMap(editingProduct.sizeSpecs),
    });
  };

  const handleAddSize = () => {
    if (!editingProduct) return;
    const newName = `Ölçü ${editingProduct.sizes.length + 1}`;
    setEditingProduct({
      ...editingProduct,
      sizes: [...editingProduct.sizes, newName],
    });
  };

  const handleRemoveSize = (index: number) => {
    if (!editingProduct || editingProduct.sizes.length <= 1) return;
    const targetName = editingProduct.sizes[index];
    const cleanMap = <T,>(map?: Record<string, T>) => {
      if (!map || !(targetName in map)) return map;
      const copy = { ...map };
      delete copy[targetName];
      return copy;
    };

    setEditingProduct({
      ...editingProduct,
      sizes: editingProduct.sizes.filter((_, idx) => idx !== index),
      sizePrices: cleanMap(editingProduct.sizePrices),
      sizeCodes: cleanMap(editingProduct.sizeCodes),
      sizeImages: cleanMap(editingProduct.sizeImages),
      sizeUnits: cleanMap(editingProduct.sizeUnits),
      sizeDescriptions: cleanMap(editingProduct.sizeDescriptions),
      sizeMaterials: cleanMap(editingProduct.sizeMaterials),
      sizeSpecs: cleanMap(editingProduct.sizeSpecs),
    });
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Sub-navigation: Products vs Categories & Subcategories */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("products")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer ${
            viewMode === "products"
              ? "bg-[#1E2B3A] text-[#E5A83B] border-[#1E2B3A] shadow-sm"
              : "bg-white text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B]"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Məhsullar ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode("categories")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer ${
            viewMode === "categories"
              ? "bg-[#1E2B3A] text-[#E5A83B] border-[#1E2B3A] shadow-sm"
              : "bg-white text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B]"
          }`}
        >
          <FolderTree className="w-4 h-4" />
          <span>Kateqoriyalar və Alt kateqoriyalar ({categories.length})</span>
        </button>
      </div>

      {viewMode === "categories" ? (
        <CategoriesManager
          categories={categories}
          products={products}
          editLang={editLang}
          onUpdateCategories={(updated) => onUpdateCategories?.(updated)}
        />
      ) : (
        <>
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EAE2D5] shadow-xs">
        <div className="flex flex-col sm:flex-row flex-1 items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ad, ID və ya artikul (#kod) ilə axtar..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] cursor-pointer"
          >
            <option value="all">Bütün məhsullar (Все)</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {getLocalizedValue(c.name, editLang)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleStartCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs shadow-md transition-all cursor-pointer active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Məhsul Əlavə Et</span>
        </button>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-[#EAE2D5] p-12 text-center space-y-2">
          <p className="text-sm font-black text-[#2B3A4E]">Məhsul tapılmadı</p>
          <p className="text-xs text-slate-500">
            Axtarış sözünü və ya kateqoriya filtrini dəyişin.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const title = product.title[editLang] || product.title.az;
            const badge = product.featuredBadge?.[editLang] || product.featuredBadge?.az;
            const isOutOfStock = product.inStock === false;

            return (
              <div
                key={product.id}
                className={`bg-white rounded-2xl border-2 p-4 flex flex-col justify-between shadow-xs hover:border-[#E5A83B] transition-all group ${
                  isOutOfStock ? "border-red-200 opacity-85" : "border-[#EAE2D5]"
                }`}
              >
                <div>
                  {/* Image and badges */}
                  <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-white border border-[#EAE2D5] mb-3 p-2">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <ImageIcon className="w-10 h-10" />
                      </div>
                    )}

                    <div className="absolute top-2 left-2 flex flex-wrap items-center gap-1">
                      <span className="px-2 py-0.5 rounded-md bg-[#C93B2B] text-white text-[10px] font-mono font-bold shadow-xs">
                        #{product.code}
                      </span>
                      {badge && (
                        <span className="px-2 py-0.5 rounded-md bg-[#2B3A4E] text-[#E5A83B] text-[10px] font-black uppercase tracking-wider shadow-xs">
                          {badge}
                        </span>
                      )}
                    </div>

                    <span className="absolute top-2 right-2 px-2.5 py-0.5 rounded-md bg-[#FAF3E3] border border-[#E5A83B]/40 text-[#1E2B3A] text-xs font-black shadow-2xs">
                      {product.price > 0 ? formatPriceAZN(product.price) : "Sorğu ilə"}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span className="truncate">
                        {(() => {
                          const matchedCat = categories.find((c) => c.id === product.category);
                          const catTitle = matchedCat
                            ? getLocalizedValue(matchedCat.name, editLang)
                            : product.category;
                          const matchedSub =
                            product.subcategory && matchedCat?.subcategories
                              ? matchedCat.subcategories.find((s) => s.id === product.subcategory)
                              : undefined;
                          return matchedSub
                            ? `${catTitle} · ${getLocalizedValue(matchedSub.name, editLang)}`
                            : catTitle;
                        })()}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleStock(product)}
                        className={`px-2 py-0.5 rounded-full border text-[9px] font-extrabold cursor-pointer transition-colors ${
                          isOutOfStock
                            ? "bg-red-50 text-red-700 border-red-200"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        {isOutOfStock ? "Bitib" : "Anbarda"}
                      </button>
                    </div>
                    <h4 className="text-sm font-extrabold text-[#2B3A4E] line-clamp-1">
                      {title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {product.description[editLang] || product.description.az}
                    </p>
                  </div>

                  {/* Sizes Tags with per-size prices */}
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {product.sizes.map((s, idx) => {
                      const sp = product.sizePrices?.[s];
                      return (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#EAE2D5] text-[10px] font-bold text-slate-600"
                        >
                          {s}
                          {sp !== undefined ? ` · ${formatPriceAZN(sp)}` : ""}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-4 pt-3 border-t border-[#EAE2D5] flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold truncate max-w-[140px]">
                    {product.materialInfo?.[editLang] || "Material qeyd olunub"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDuplicateProduct(product)}
                      title="Kopyasını çıxar"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#2B3A4E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStartEdit(product)}
                      title="Redaktə et"
                      className="p-1.5 rounded-lg text-slate-600 hover:text-[#E5A83B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product.id)}
                      title="Sil"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit / Create Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border-2 border-[#E5A83B]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] rounded-t-3xl shrink-0">
              <div>
                <h3 className="text-base font-black text-[#2B3A4E]">
                  {isCreatingNew ? "Yeni Məhsul Əlavə Et" : "Məhsulu Redaktə Et"}
                </h3>
                <p className="text-[11px] text-slate-500">
                  ID: <code className="font-bold text-[#E5A83B]">{editingProduct.id}</code> (Dil:{" "}
                  <span className="uppercase font-bold">{editLang}</span>)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setGalleryTarget(null);
                }}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Məhsul ID (Unikal Slug)
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isCreatingNew}
                    value={editingProduct.id}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        id: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] disabled:opacity-60"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#2B3A4E]">
                      Kateqoriya
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setViewMode("categories");
                      }}
                      className="text-[10px] font-bold text-[#C88D25] hover:underline cursor-pointer"
                    >
                      + İdarə et
                    </button>
                  </div>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value,
                        subcategory: "",
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {getLocalizedValue(c.name, editLang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Alt Kateqoriya
                  </label>
                  {(() => {
                    const activeCat = categories.find(
                      (c) => c.id === editingProduct.category
                    );
                    const subs = activeCat?.subcategories || [];
                    return (
                      <select
                        value={editingProduct.subcategory || ""}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            subcategory: e.target.value || undefined,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] cursor-pointer"
                      >
                        <option value="">
                          {subs.length > 0
                            ? "Seçilməyib (Ümumi)"
                            : "Alt kateqoriya yoxdur"}
                        </option>
                        {subs.map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            {getLocalizedValue(sub.name, editLang)}
                          </option>
                        ))}
                      </select>
                    );
                  })()}
                </div>
              </div>

              {/* SKU Code, Price & MinOrder */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Əsas Artikul / SKU (#kod)
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.code || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, code: e.target.value })
                    }
                    placeholder="3738"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-mono font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Baza Qiymət (AZN)
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    required
                    value={editingProduct.price ?? 0}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Min. Sifariş (Min. tiraj)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editingProduct.minOrder ?? 100}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        minOrder: parseInt(e.target.value, 10) || 1,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>
              </div>

              {/* Title per language */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#2B3A4E]">
                  Məhsul Başlığı ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.title[editLang] || ""}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      title: {
                        ...editingProduct.title,
                        [editLang]: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                />
              </div>

              {/* Description per language */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#2B3A4E]">
                  Təsvir ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.description[editLang] || ""}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      description: {
                        ...editingProduct.description,
                        [editLang]: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
                />
              </div>

              {/* Main Image URL, Preview, Upload & Gallery Picker */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#2B3A4E]">
                  Əsas Şəkil URL / Yüklə / Qalereyadan Seç
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="w-14 h-14 rounded-xl border border-[#EAE2D5] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
                    {editingProduct.imageUrl ? (
                      <img
                        src={editingProduct.imageUrl}
                        alt={editingProduct.title[editLang] || "Preview"}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                  <input
                    type="text"
                    value={editingProduct.imageUrl || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, imageUrl: e.target.value })
                    }
                    placeholder="/images/products/... və ya https://..."
                    className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs text-[#2B3A4E]"
                  />
                  <button
                    type="button"
                    onClick={() => setGalleryTarget("main")}
                    className="px-3 py-2 rounded-xl bg-[#FAF3E3] hover:bg-[#E5A83B]/20 border border-[#E5A83B]/40 text-[#2B3A4E] text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-[#C88D25]" />
                    <span>Qalereyadan seç</span>
                  </button>
                  <label className="px-3 py-2 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#E5A83B]" />
                    <span>{uploadingTarget === "main" ? "Yüklənir..." : "Fayl yüklə"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadFileToTarget(f, "main");
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Badge, UnitLabel & Material */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Nişan / Bevc ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={editingProduct.featuredBadge?.[editLang] || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        featuredBadge: {
                          az: editingProduct.featuredBadge?.az || "",
                          ru: editingProduct.featuredBadge?.ru || "",
                          en: editingProduct.featuredBadge?.en || "",
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    placeholder="Loqo Daxil / Yeni"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Ölçü vahidi ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={editingProduct.unitLabel?.[editLang] || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        unitLabel: {
                          az: editingProduct.unitLabel?.az || "",
                          ru: editingProduct.unitLabel?.ru || "",
                          en: editingProduct.unitLabel?.en || "",
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    placeholder="ədəd üçün / 1 kq / paket"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Material ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={editingProduct.materialInfo?.[editLang] || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        materialInfo: {
                          az: editingProduct.materialInfo?.az || "",
                          ru: editingProduct.materialInfo?.ru || "",
                          en: editingProduct.materialInfo?.en || "",
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
                  />
                </div>
              </div>

              {/* Feature Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.inStock !== false}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, inStock: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-[#1FA65D]"
                  />
                  <span className="text-xs font-bold text-[#2B3A4E]">Anbarda mövcuddur</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingProduct.customLogo}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, customLogo: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-[#E5A83B]"
                  />
                  <span className="text-xs font-bold text-[#2B3A4E]">Loqo çapı mümkündür</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProduct.priceIncludesLogo)}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        priceIncludesLogo: e.target.checked,
                      })
                    }
                    className="w-4 h-4 rounded accent-[#E5A83B]"
                  />
                  <span className="text-xs font-bold text-[#2B3A4E]">Qiymətə loqo daxildir</span>
                </label>
              </div>

              {/* Per-Size Variants Editor */}
              <div className="pt-3 border-t border-[#EAE2D5] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#2B3A4E] flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-[#E5A83B]" />
                      <span>Ölçülər və Variantlar üzrə Qiymət / Kod / Şəkil</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Hər ölçü üçün fərqli qiymət, SKU kodu və şəkil təyin edə bilərsiniz.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSize}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#E5A83B]/20 border border-[#E5A83B]/40 text-xs font-extrabold text-[#2B3A4E] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ölçü əlavə et</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {editingProduct.sizes.map((sizeName, idx) => {
                    const sizePrice = editingProduct.sizePrices?.[sizeName] ?? "";
                    const sizeCode = editingProduct.sizeCodes?.[sizeName] ?? "";
                    const sizeImg = editingProduct.sizeImages?.[sizeName] ?? "";
                    const sizeUnit = editingProduct.sizeUnits?.[sizeName]?.[editLang] ?? "";

                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] space-y-2"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                          <div className="sm:col-span-4">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                              Ölçü / Variant
                            </label>
                            <input
                              type="text"
                              value={sizeName}
                              onChange={(e) => handleRenameSize(idx, e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                              Qiymət (AZN)
                            </label>
                            <input
                              type="number"
                              step="0.001"
                              min="0"
                              value={sizePrice}
                              placeholder={String(editingProduct.price)}
                              onChange={(e) => {
                                const nextMap = { ...(editingProduct.sizePrices || {}) };
                                if (e.target.value === "") {
                                  delete nextMap[sizeName];
                                } else {
                                  nextMap[sizeName] = parseFloat(e.target.value) || 0;
                                }
                                setEditingProduct({ ...editingProduct, sizePrices: nextMap });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                              SKU Kod
                            </label>
                            <input
                              type="text"
                              value={sizeCode}
                              placeholder={editingProduct.code}
                              onChange={(e) => {
                                const nextMap = { ...(editingProduct.sizeCodes || {}) };
                                if (!e.target.value.trim()) {
                                  delete nextMap[sizeName];
                                } else {
                                  nextMap[sizeName] = e.target.value.trim();
                                }
                                setEditingProduct({ ...editingProduct, sizeCodes: nextMap });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-mono font-bold text-[#2B3A4E]"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                              Vahid ({editLang.toUpperCase()})
                            </label>
                            <input
                              type="text"
                              value={sizeUnit}
                              placeholder="ədəd"
                              onChange={(e) => {
                                const nextUnits = { ...(editingProduct.sizeUnits || {}) };
                                const existing = nextUnits[sizeName] || { az: "", ru: "", en: "" };
                                nextUnits[sizeName] = {
                                  ...existing,
                                  [editLang]: e.target.value,
                                };
                                setEditingProduct({ ...editingProduct, sizeUnits: nextUnits });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs text-[#2B3A4E]"
                            />
                          </div>

                          <div className="sm:col-span-1 flex justify-end pt-4">
                            {editingProduct.sizes.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveSize(idx)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                                title="Ölçünü sil"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Per-size image row with live preview */}
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="w-10 h-10 rounded-lg border border-[#EAE2D5] bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                            {sizeImg || editingProduct.imageUrl ? (
                              <img
                                src={sizeImg || editingProduct.imageUrl}
                                alt={sizeName}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <ImageIcon className="w-4 h-4 text-slate-300" />
                            )}
                          </div>
                          <input
                            type="text"
                            value={sizeImg}
                            placeholder="Bu ölçü üçün xüsusi şəkil URL (ixtiyari)"
                            onChange={(e) => {
                              const nextImgs = { ...(editingProduct.sizeImages || {}) };
                              if (!e.target.value.trim()) {
                                delete nextImgs[sizeName];
                              } else {
                                nextImgs[sizeName] = e.target.value.trim();
                              }
                              setEditingProduct({ ...editingProduct, sizeImages: nextImgs });
                            }}
                            className="flex-1 min-w-[180px] px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-[11px] text-[#2B3A4E]"
                          />
                          <button
                            type="button"
                            onClick={() => setGalleryTarget(sizeName)}
                            className="px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-[11px] font-bold text-[#2B3A4E] cursor-pointer"
                          >
                            Qalereya
                          </button>
                          <label className="px-2.5 py-1.5 rounded-lg bg-[#2B3A4E] text-white text-[11px] font-bold cursor-pointer">
                            {uploadingTarget === sizeName ? "..." : "Yüklə"}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) uploadFileToTarget(f, sizeName);
                                e.target.value = "";
                              }}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specs / Characteristics Editor */}
              <div className="pt-3 border-t border-[#EAE2D5] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#2B3A4E]">
                      Texniki Xüsusiyyətlər (Характеристики)
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Məsələn: Diametr — 6 mm, Uzunluq — 260 mm, Qutuda — 500 ədəd ({editLang.toUpperCase()}).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        specs: [
                          ...(editingProduct.specs || []),
                          {
                            label: { az: "", ru: "", en: "" },
                            value: { az: "", ru: "", en: "" },
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#E5A83B]/20 border border-[#E5A83B]/40 text-xs font-extrabold text-[#2B3A4E] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Xüsusiyyət əlavə et</span>
                  </button>
                </div>

                {(editingProduct.specs || []).length > 0 && (
                  <div className="space-y-2">
                    {(editingProduct.specs || []).map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center p-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5]"
                      >
                        <input
                          type="text"
                          value={spec.label?.[editLang] || ""}
                          placeholder={`Parametr (${editLang.toUpperCase()})`}
                          onChange={(e) => {
                            const nextSpecs = [...(editingProduct.specs || [])];
                            nextSpecs[sIdx] = {
                              ...nextSpecs[sIdx],
                              label: {
                                az: nextSpecs[sIdx]?.label?.az || "",
                                ru: nextSpecs[sIdx]?.label?.ru || "",
                                en: nextSpecs[sIdx]?.label?.en || "",
                                [editLang]: e.target.value,
                              },
                            };
                            setEditingProduct({ ...editingProduct, specs: nextSpecs });
                          }}
                          className="sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                        />
                        <input
                          type="text"
                          value={spec.value?.[editLang] || ""}
                          placeholder={`Dəyər (${editLang.toUpperCase()})`}
                          onChange={(e) => {
                            const nextSpecs = [...(editingProduct.specs || [])];
                            nextSpecs[sIdx] = {
                              ...nextSpecs[sIdx],
                              value: {
                                az: nextSpecs[sIdx]?.value?.az || "",
                                ru: nextSpecs[sIdx]?.value?.ru || "",
                                en: nextSpecs[sIdx]?.value?.en || "",
                                [editLang]: e.target.value,
                              },
                            };
                            setEditingProduct({ ...editingProduct, specs: nextSpecs });
                          }}
                          className="sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAE2D5] text-xs text-[#2B3A4E]"
                        />
                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                specs: (editingProduct.specs || []).filter((_, i) => i !== sIdx),
                              })
                            }
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="pt-4 border-t border-[#EAE2D5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setGalleryTarget(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Ləğv et
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#1FA65D] hover:bg-[#178C4D] text-white text-xs font-extrabold shadow-md cursor-pointer"
                >
                  Təsdiq et
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gallery Picker Sub-Modal */}
      {galleryTarget && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGalleryTarget(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[82vh] flex flex-col shadow-2xl border-2 border-[#E5A83B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] rounded-t-3xl">
              <h4 className="text-sm font-black text-[#2B3A4E]">
                Media Qalereyasından Şəkil Seç ({galleryTarget === "main" ? "Əsas şəkil" : galleryTarget})
              </h4>
              <button
                type="button"
                onClick={() => setGalleryTarget(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              {loadingGallery && galleryAssets.length === 0 ? (
                <div className="py-12 text-center text-xs font-bold text-slate-400">
                  Şəkillər yüklənir...
                </div>
              ) : galleryAssets.length === 0 ? (
                <div className="py-12 text-center text-xs font-bold text-slate-400">
                  Qalereyada şəkil tapılmadı. «Fayl yüklə» düyməsi ilə yeni şəkil əlavə edə bilərsiniz.
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {galleryAssets.map((asset) => {
                    const currentUrl =
                      galleryTarget === "main"
                        ? editingProduct?.imageUrl
                        : editingProduct?.sizeImages?.[galleryTarget];
                    const isSelected = currentUrl === asset.url;
                    return (
                      <button
                        key={asset.url}
                        type="button"
                        onClick={() => applyGalleryUrl(asset.url)}
                        className={`relative rounded-xl border-2 p-2 bg-white flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#1FA65D] ring-2 ring-[#1FA65D]/30"
                            : "border-[#EAE2D5] hover:border-[#E5A83B]"
                        }`}
                      >
                        <div className="w-full aspect-square overflow-hidden flex items-center justify-center">
                          <img
                            src={asset.url}
                            alt={asset.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#2B3A4E] truncate w-full text-center">
                          {asset.name}
                        </span>
                        {isSelected && (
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
        </>
      )}
    </div>
  );
}
