"use client";

import React, { useState } from "react";
import { ProductItem } from "@/data/products";
import { Language } from "@/i18n/translations";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Upload,
  Check,
  X,
  Image as ImageIcon,
  Sparkles,
  Layers,
} from "lucide-react";

interface ProductsTabProps {
  products: ProductItem[];
  editLang: Language;
  onUpdateProducts: (products: ProductItem[]) => void;
}

export function ProductsTab({
  products,
  editLang,
  onUpdateProducts,
}: ProductsTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const categories = [
    { id: "all", label: "Bütün məhsullar (Все)" },
    { id: "coffee-cups", label: "Kofe stəkanları" },
    { id: "pizza-boxes", label: "Pizza qutuları" },
    { id: "burger-boxes", label: "Fast Food və Burger" },
    { id: "kraft-bags", label: "Kraft paketlər" },
    { id: "cocktail-cups", label: "Kokteyl stəkanları" },
    { id: "straws", label: "Pipetlər" },
    { id: "accessories", label: "Qapaqlar və tutacaqlar" },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    const currentTitle = p.title[editLang] || p.title.az || "";
    const matchesSearch =
      currentTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleStartCreate = () => {
    const newId = `product-${Date.now()}`;
    const emptyProduct: ProductItem = {
      id: newId,
      code: "3749",
      price: 0.10,
      category: "coffee-cups",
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

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (isCreatingNew) {
      onUpdateProducts([editingProduct, ...products]);
    } else {
      onUpdateProducts(
        products.map((p) => (p.id === editingProduct.id ? editingProduct : p))
      );
    }

    setEditingProduct(null);
    setIsCreatingNew(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Bu məhsulu silmək istədiyinizdən əminsiniz?")) {
      onUpdateProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleDuplicateProduct = (product: ProductItem) => {
    const duplicated: ProductItem = {
      ...product,
      id: `${product.id}-copy-${Date.now().toString().slice(-4)}`,
      title: {
        az: `${product.title.az} (Kopya)`,
        ru: `${product.title.ru} (Копия)`,
        en: `${product.title.en} (Copy)`,
      },
    };
    onUpdateProducts([duplicated, ...products]);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setEditingProduct({
          ...editingProduct,
          imageUrl: data.url,
        });
      } else {
        alert(data.error || "Şəkil yüklənə bilmədi");
      }
    } catch {
      alert("Şəkil yüklənməsi zamanı xəta baş verdi");
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EAE2D5] shadow-xs">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Məhsul adı və ya kod ilə axtar..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleStartCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-extrabold text-xs shadow-md transition-all cursor-pointer active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Məhsul Əlavə Et</span>
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => {
          const title = product.title[editLang] || product.title.az;
          const badge = product.featuredBadge?.[editLang] || product.featuredBadge?.az;

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl border-2 border-[#EAE2D5] p-4 flex flex-col justify-between shadow-xs hover:border-[#E5A83B] transition-all group"
            >
              <div>
                {/* Image and badges */}
                <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#EAE2D5] mb-3">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <ImageIcon className="w-10 h-10" />
                    </div>
                  )}

                  {badge && (
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-[#2B3A4E] text-[#E5A83B] text-[10px] font-black uppercase tracking-wider shadow-xs">
                      {badge}
                    </span>
                  )}

                  {product.customLogo && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#FAF8F5]/90 border border-[#E5A83B]/40 text-[#C88D25] text-[10px] font-black">
                      Loqolu
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {product.category} · {product.id}
                  </div>
                  <h4 className="text-sm font-extrabold text-[#2B3A4E] line-clamp-1">
                    {title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {product.description[editLang] || product.description.az}
                  </p>
                </div>

                {/* Sizes Tags */}
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {product.sizes.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#EAE2D5] text-[10px] font-bold text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-4 pt-3 border-t border-[#EAE2D5] flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-semibold truncate max-w-[120px]">
                  {product.materialInfo?.[editLang] || "Material qeyd olunub"}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleDuplicateProduct(product)}
                    title="Kopyasını çıxar"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#2B3A4E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setEditingProduct(product);
                      setIsCreatingNew(false);
                    }}
                    title="Redaktə et"
                    className="p-1.5 rounded-lg text-slate-600 hover:text-[#E5A83B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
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

      {/* Edit / Create Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border-2 border-[#E5A83B]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] rounded-t-3xl">
              <div>
                <h3 className="text-base font-black text-[#2B3A4E]">
                  {isCreatingNew ? "Yeni Məhsul Əlavə Et" : "Məhsulu Redaktə Et"}
                </h3>
                <p className="text-[11px] text-slate-500">
                  ID: <code className="font-bold text-[#E5A83B]">{editingProduct.id}</code> (Dil: <span className="uppercase font-bold">{editLang}</span>)
                </p>
              </div>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Məhsul ID (Unikal Kod)
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isCreatingNew}
                    value={editingProduct.id}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Kateqoriya
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] cursor-pointer"
                  >
                    {categories.filter((c) => c.id !== "all").map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SKU Code & Price in AZN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Artikul / SKU Kod (məsələn: 3738)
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
                    Qiymət (AZN / ədəd və ya paket)
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    required
                    value={editingProduct.price ?? 0.065}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="0.065"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>
              </div>

              {/* Title per language */}
              <div className="space-y-2">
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
                  placeholder="Məsələn: 12 oz Kofe Stəkanı - Loqolu"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                />
              </div>

              {/* Description per language */}
              <div className="space-y-2">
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

              {/* Image URL & Direct Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#2B3A4E]">
                  Şəkil URL / Fayl Yüklə
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingProduct.imageUrl || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, imageUrl: e.target.value })
                    }
                    placeholder="/images/products/... və ya https://..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs text-[#2B3A4E]"
                  />
                  <label className="px-3 py-2 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#E5A83B]" />
                    <span>{uploadingImage ? "Yüklənir..." : "Fayl seç"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Sizes (comma separated) & Material Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Ölçülər (vergüllə ayırın)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.sizes.join(", ")}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        sizes: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="250ml, 300ml, 400ml"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Xüsusi Bevc / Nişan ({editLang.toUpperCase()})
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
                    placeholder="Məsələn: Хит продаж / Ən Çox Satılan"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                  Material Məlumatı ({editLang.toUpperCase()})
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
                  placeholder="100% Qida kartonu + PE örtük"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
                />
              </div>

              {/* Custom Logo Toggle */}
              <div className="pt-2 flex items-center gap-3">
                <input
                  type="checkbox"
                  id="customLogoCheck"
                  checked={editingProduct.customLogo}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      customLogo: e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded text-[#E5A83B] focus:ring-[#E5A83B] cursor-pointer"
                />
                <label
                  htmlFor="customLogoCheck"
                  className="text-xs font-bold text-[#2B3A4E] cursor-pointer select-none"
                >
                  Bu məhsul üçün fərdi loqo çapı dəstəklənir (Loqolu / Sadə seçimi)
                </label>
              </div>

              {/* Buttons */}
              <div className="pt-4 border-t border-[#EAE2D5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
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
    </div>
  );
}

