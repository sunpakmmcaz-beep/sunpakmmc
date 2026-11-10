"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductItem } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { Check, Sparkles, Layers, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [imageError, setImageError] = useState<boolean>(false);

  const title = product.title[language];
  const description = product.description[language];
  const material = product.materialInfo[language];
  const badge = product.featuredBadge?.[language];

  const handleOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = `${t.catalog.whatsappOrderPrefix}\n• ${title}\n• ${t.catalog.sizeLabel} ${selectedSize}`;
    const url = `https://wa.me/994507951787?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="group bg-white rounded-2xl border border-[#EAE2D5] hover:border-[#E5A83B] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden relative">
      {/* Real Product Photography Container - Clickable Link */}
      <Link
        href={`/products/${product.id}`}
        className="block relative h-60 w-full overflow-hidden bg-[#FAF8F5] border-b border-[#EAE2D5] focus:outline-none shrink-0"
      >
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
          {badge ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#2B3A4E]/90 backdrop-blur-xs text-[#E5A83B] shadow-sm">
              {badge}
            </span>
          ) : (
            <span />
          )}

          {product.customLogo && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-xs text-[#C88D25] border border-[#E5A83B]/40 shadow-xs">
              <Sparkles className="w-3 h-3 text-[#E5A83B]" />
              {t.catalog.customLogoAvailable}
            </span>
          )}
        </div>

        {/* Product Photo */}
        <div className="relative w-full h-full group-hover:scale-106 transition-transform duration-500">
          {!imageError ? (
            <Image
              src={product.imageUrl}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#FAF8F5] p-6">
              <span className="text-xs font-bold text-[#C88D25]">{title}</span>
            </div>
          )}
          {/* Subtle gradient vignette at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
        </div>

        {/* View Details Hover Overlay Button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 text-[#2B3A4E] text-xs font-bold shadow-lg backdrop-blur-xs border border-[#EAE2D5] group-hover:scale-100 scale-90 transition-transform">
            <span>{t.productDetail.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5A83B]" />
          </span>
        </div>

        {/* Selected Size Floating Pill */}
        <div className="absolute bottom-2.5 right-3 z-10 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-[#EAE2D5] text-[11px] font-extrabold text-[#2B3A4E] shadow-xs pointer-events-none">
          {selectedSize}
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <Link href={`/products/${product.id}`} className="space-y-2 block focus:outline-none">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#C88D25] min-h-[1.25rem]">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{material}</span>
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-[#2B3A4E] group-hover:text-[#C88D25] transition-colors leading-snug line-clamp-2 min-h-[3rem]">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed min-h-[2.5rem]">
            {description}
          </p>
        </Link>

        {/* Size / Volume Selector & Bottom CTA */}
        <div className="space-y-3 pt-3 border-t border-slate-100 mt-4">
          <div>
            <span className="block text-xs font-bold text-slate-700 mb-2">
              {t.catalog.sizeLabel}
            </span>
            <div className="flex flex-wrap gap-1.5 min-h-[58px] items-start content-start">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSize(size);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-xs"
                        : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B] hover:bg-[#FAF3E3]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wholesale / Retail Availability Tag */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>{t.catalog.minOrderLabel}</span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              <Check className="w-3 h-3" />
              {t.catalog.inStockWholesaleRetail}
            </span>
          </div>

          {/* Order CTA Button */}
          <button
            type="button"
            onClick={handleOrder}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#2B3A4E] hover:bg-[#25D366] hover:text-white text-white font-bold text-sm py-3 px-4 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-[0.99] group/btn"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current text-[#25D366] group-hover/btn:text-white transition-colors" />
            <span>
              {t.catalog.orderBtn} ({selectedSize})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
