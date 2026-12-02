"use client";

import React, { useState, useEffect, useCallback } from "react";
import { BlogPost } from "@/data/news";
import { Language } from "@/i18n/translations";
import {
  Newspaper,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  RefreshCw,
  Upload,
  FolderOpen,
  X,
  Check,
  Image as ImageIcon,
  ExternalLink,
  Database,
  Sparkles,
} from "lucide-react";

interface BlogTabProps {
  editLang: Language;
  onToast?: (type: "success" | "error", text: string) => void;
}

interface MediaAsset {
  url: string;
  name: string;
}

export function BlogTab({ editLang, onToast }: BlogTabProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryAssets, setGalleryAssets] = useState<MediaAsset[]>([]);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blog");
      const data = await res.json();
      setPosts(Array.isArray(data.posts) ? data.posts : []);
      setDbReady(Boolean(data.dbReady));
      setDbError(data.error || null);
    } catch {
      setDbError("Bloq yazılarını yükləmək mümkün olmadı");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    if (galleryOpen && galleryAssets.length === 0) {
      fetch("/api/admin/upload")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.assets)) {
            setGalleryAssets(data.assets);
          }
        })
        .catch(() => {});
    }
  }, [galleryOpen, galleryAssets.length]);

  const handleSeedDefaults = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "seed" }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPosts(data.posts || []);
        setDbReady(true);
        setDbError(null);
        onToast?.("success", "İlkin 3 bloq məqaləsi Supabase bazasına əlavə olundu!");
      } else {
        onToast?.("error", data.error || "Bazaya yazmaq mümkün olmadı");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleStartCreate = () => {
    const today = new Date().toLocaleDateString("az-AZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const newPost: BlogPost = {
      id: "",
      slug: `yeni-meqale-${Date.now().toString().slice(-5)}`,
      title: { az: "", ru: "", en: "" },
      excerpt: { az: "", ru: "", en: "" },
      content: { az: "", ru: "", en: "" },
      imageUrl: "/images/products/hero-coffee-white.jpg",
      category: "Xəbərlər",
      publishedDate: today,
      isPublished: true,
      sortOrder: posts.length + 1,
    };
    setEditingPost(newPost);
    setIsCreating(true);
  };

  const handleStartEdit = (post: BlogPost) => {
    setEditingPost(JSON.parse(JSON.stringify(post)));
    setIsCreating(false);
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    setSaving(true);
    try {
      const url = isCreating ? "/api/admin/blog" : `/api/admin/blog/${editingPost.id}`;
      const method = isCreating ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPost),
      });
      const data = await res.json();

      if (res.ok && data.post) {
        if (isCreating) {
          setPosts((prev) => [data.post, ...prev]);
        } else {
          setPosts((prev) => prev.map((p) => (p.id === data.post.id ? data.post : p)));
        }
        setEditingPost(null);
        setIsCreating(false);
        onToast?.("success", "Bloq məqaləsi Supabase bazasında saxlanıldı!");
      } else {
        onToast?.("error", data.error || "Məqaləni saxlamaq mümkün olmadı");
      }
    } catch {
      onToast?.("error", "Bağlantı xətası baş verdi");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (post: BlogPost) => {
    const nextVal = !post.isPublished;
    const res = await fetch(`/api/admin/blog/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: nextVal }),
    });
    if (res.ok) {
      setPosts((prev) =>
        prev.map((p) => (p.id === post.id ? { ...p, isPublished: nextVal } : p))
      );
      onToast?.(
        "success",
        nextVal ? "Məqalə saytda dərc edildi." : "Məqalə qaralamaya (gizli) keçirildi."
      );
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!confirm(`"${post.title[editLang] || post.title.az}" məqaləsini silmək istədiyinizə əminsiniz?`)) {
      return;
    }
    const res = await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      onToast?.("success", "Məqalə bazadan silindi.");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPost) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setEditingPost({ ...editingPost, imageUrl: data.url });
      } else {
        onToast?.("error", data.error || "Şəkil yüklənə bilmədi");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-[#E5A83B]" />
              <span>Bloq və Xəbərlər (Supabase)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Buradakı məqalələr ana səhifənin «Son xəbərlər» bölməsində və /blog səhifəsində görünür ({editLang.toUpperCase()}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadPosts}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] hover:border-[#E5A83B] text-xs font-bold text-[#2B3A4E] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Yenilə</span>
            </button>

            <button
              type="button"
              onClick={handleStartCreate}
              disabled={!dbReady}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] hover:bg-[#C88D25] disabled:opacity-50 text-[#1E2B3A] font-extrabold text-xs shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni Məqalə Əlavə Et</span>
            </button>
          </div>
        </div>

        {/* DB Status / Error Hint */}
        {dbError && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
            <div className="font-extrabold flex items-center gap-2">
              <Database className="w-4 h-4 text-amber-700" />
              <span>Supabase DB bağlantısı və ya icazələr gözlənilir</span>
            </div>
            <p>{dbError}</p>
          </div>
        )}

        {loading ? (
          <div className="py-12 text-center text-xs font-bold text-slate-400">
            Məqalələr yüklənir...
          </div>
        ) : posts.length === 0 ? (
          <div className="py-12 text-center space-y-4 bg-[#FAF8F5] rounded-2xl border border-[#EAE2D5] px-4">
            <Newspaper className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <p className="text-sm font-black text-[#2B3A4E]">
                Verilənlər bazasında hələ bloq yazısı yoxdur
              </p>
              <p className="text-xs text-slate-500">
                Hazırkı 3 standart məqaləni bazaya köçürə və ya sıfırdan yeni məqalə yarada bilərsiniz.
              </p>
            </div>
            {dbReady && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSeedDefaults}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-xs font-extrabold cursor-pointer shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#E5A83B]" />
                  <span>İlkin 3 məqaləni bazaya yüklə</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartCreate}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5A83B] text-[#1E2B3A] text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni məqalə yaz</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => {
              const title = post.title[editLang] || post.title.az;
              const excerpt = post.excerpt[editLang] || post.excerpt.az;

              return (
                <div
                  key={post.id}
                  className={`bg-[#FAF8F5] rounded-2xl border-2 p-4 flex flex-col justify-between transition-all ${
                    post.isPublished
                      ? "border-[#EAE2D5] hover:border-[#E5A83B]"
                      : "border-slate-200 opacity-75"
                  }`}
                >
                  <div>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-white border border-[#EAE2D5] mb-3 p-2">
                      <img
                        src={post.imageUrl}
                        alt={title}
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#1E2B3A] text-[#E5A83B] text-[10px] font-bold">
                        {post.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(post)}
                        className={`absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border cursor-pointer ${
                          post.isPublished
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-300"
                        }`}
                      >
                        {post.isPublished ? (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>Aktiv</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>Gizli</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-[10px] font-bold text-slate-400 mb-1">
                      {post.publishedDate} · /{post.slug}
                    </div>
                    <h4 className="text-sm font-extrabold text-[#2B3A4E] line-clamp-2">
                      {title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                      {excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EAE2D5] flex items-center justify-between">
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1FA65D] hover:underline"
                    >
                      <span>Saytda aç</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(post)}
                        title="Redaktə et"
                        className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] text-slate-600 hover:text-[#E5A83B] cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(post)}
                        title="Sil"
                        className="p-1.5 rounded-lg bg-white border border-[#EAE2D5] text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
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
      </div>

      {/* Create / Edit Modal */}
      {editingPost && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border-2 border-[#E5A83B]">
            <div className="px-6 py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] rounded-t-3xl shrink-0">
              <div>
                <h3 className="text-base font-black text-[#2B3A4E]">
                  {isCreating ? "Yeni Bloq Məqaləsi" : "Məqaləni Redaktə Et"}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Redaktə dili: <span className="uppercase font-bold text-[#E5A83B]">{editLang}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    URL Slug (unikal)
                  </label>
                  <input
                    type="text"
                    required
                    value={editingPost.slug}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        slug: e.target.value
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/[^a-z0-9-]/g, ""),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-mono font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Kateqoriya
                  </label>
                  <input
                    type="text"
                    value={editingPost.category}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, category: e.target.value })
                    }
                    placeholder="Brendinq / Xəbərlər"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Tarix
                  </label>
                  <input
                    type="text"
                    value={editingPost.publishedDate}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, publishedDate: e.target.value })
                    }
                    placeholder="12 Noyabr 2026"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                    Sıra nömrəsi
                  </label>
                  <input
                    type="number"
                    value={editingPost.sortOrder}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        sortOrder: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E]"
                  />
                </div>

                <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingPost.isPublished}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-[#1FA65D]"
                  />
                  <span className="text-xs font-bold text-[#2B3A4E]">Saytda dərc edilsin</span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                  Başlıq ({editLang.toUpperCase()}) *
                </label>
                <input
                  type="text"
                  required
                  value={editingPost.title[editLang] || ""}
                  onChange={(e) =>
                    setEditingPost({
                      ...editingPost,
                      title: { ...editingPost.title, [editLang]: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-extrabold text-[#2B3A4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                  Qısa təsvir / Anons ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt[editLang] || ""}
                  onChange={(e) =>
                    setEditingPost({
                      ...editingPost,
                      excerpt: { ...editingPost.excerpt, [editLang]: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2B3A4E] mb-1">
                  Tam məqalə mətni ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={6}
                  value={editingPost.content[editLang] || ""}
                  onChange={(e) =>
                    setEditingPost({
                      ...editingPost,
                      content: { ...editingPost.content, [editLang]: e.target.value },
                    })
                  }
                  placeholder="Məqalənin tam mətni..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-medium text-[#2B3A4E] leading-relaxed"
                />
              </div>

              {/* Image URL with Preview + Upload + Gallery */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#2B3A4E]">
                  Məqalə Şəkli
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="w-14 h-14 rounded-xl border border-[#EAE2D5] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    {editingPost.imageUrl ? (
                      <img
                        src={editingPost.imageUrl}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                  <input
                    type="text"
                    value={editingPost.imageUrl}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, imageUrl: e.target.value })
                    }
                    className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs text-[#2B3A4E]"
                  />
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="px-3 py-2 rounded-xl bg-[#FAF3E3] hover:bg-[#E5A83B]/20 border border-[#E5A83B]/40 text-xs font-bold text-[#2B3A4E] flex items-center gap-1.5 cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-[#C88D25]" />
                    <span>Qalereya</span>
                  </button>
                  <label className="px-3 py-2 rounded-xl bg-[#2B3A4E] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#E5A83B]" />
                    <span>{uploading ? "..." : "Yüklə"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE2D5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Ləğv et
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-xl bg-[#1FA65D] hover:bg-[#178C4D] disabled:opacity-60 text-white text-xs font-extrabold shadow-md cursor-pointer"
                >
                  {saving ? "Saxlanılır..." : "Bazaya yaz"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gallery Picker */}
      {galleryOpen && editingPost && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[82vh] flex flex-col shadow-2xl border-2 border-[#E5A83B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#EAE2D5] flex items-center justify-between bg-[#FAF8F5] rounded-t-3xl">
              <h4 className="text-sm font-black text-[#2B3A4E]">
                Şəkil seç (Bloq)
              </h4>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {galleryAssets.map((asset) => {
                const isSelected = editingPost.imageUrl === asset.url;
                return (
                  <button
                    key={asset.url}
                    type="button"
                    onClick={() => {
                      setEditingPost({ ...editingPost, imageUrl: asset.url });
                      setGalleryOpen(false);
                    }}
                    className={`relative rounded-xl border-2 p-2 bg-white flex flex-col items-center gap-1.5 cursor-pointer ${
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
          </div>
        </div>
      )}
    </div>
  );
}
