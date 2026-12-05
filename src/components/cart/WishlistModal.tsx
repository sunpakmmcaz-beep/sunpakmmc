"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";

export function WishlistModal() {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addItem } =
    useCart();
  const { products } = useSiteData();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border-2 border-[#E5A83B] overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EAE2D5] bg-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 border border-rose-200 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#2B3A4E]">
                Seçilmişlər (İstək siyahısı)
              </h3>
              <p className="text-[11px] text-slate-500">
                {wishlistedProducts.length} məhsul saxlanılıb
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsWishlistOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-[#2B3A4E] hover:bg-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
          {wishlistedProducts.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-300 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-[#2B3A4E]">
                İstək siyahınız hələ boşdur
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Bəyəndiyiniz məhsulların üzərindəki ürək ikonuna klikləyərək buraya əlavə edə bilərsiniz.
              </p>
            </div>
          ) : (
            wishlistedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-[#EAE2D5] shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.title.az}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Kod: {product.code || "3738"}
                    </div>
                    <h5 className="text-xs font-black text-[#2B3A4E] truncate">
                      {product.title.az}
                    </h5>
                    <div className="text-xs font-black text-[#E5A83B] mt-0.5">
                      {product.price > 0 ? `${product.price.toFixed(3)} ₼ / ədəd` : "Qiymət sorğu əsasında"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {product.price > 0 && (
                    <button
                      onClick={() => {
                        addItem({
                          productId: product.id,
                          code: product.code || "3738",
                          title: product.title.az,
                          price: product.price,
                          quantity: 500,
                          imageUrl: product.imageUrl,
                          size: product.sizes[0] || "Standart",
                          customLogo: product.customLogo,
                        });
                        toggleWishlist(product.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#E5A83B]" />
                      <span>Səbətə at</span>
                    </button>
                  )}

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

