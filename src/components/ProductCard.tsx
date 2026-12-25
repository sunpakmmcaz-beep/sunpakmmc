"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ProductItem,
  getProductCode,
  getProductPrice,
  getProductUnitLabel,
  getProductImage,
  getProductDescription,
  getProductMaterial,
  formatPriceAZN,
  hasProductPrice,
  getPriceOnRequestLabel,
} from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { Check, Sparkles, Layers, ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { language, t } = useLanguage();
  const { addItem, isWishlisted, toggleWishlist } = useCart();
  const { content } = useSiteData();
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const title = product.title[language];
  const badge = product.featuredBadge?.[language];
  const isFav = isWishlisted(product.id);
  const activeCode = getProductCode(product, selectedSize);
  const activePrice = getProductPrice(product, selectedSize);
  const showPrice = hasProductPrice(activePrice);
  const priceOnRequest = getPriceOnRequestLabel(language);
  const activeImage = getProductImage(product, selectedSize);
  const description = getProductDescription(product, selectedSize, language);
  const material = getProductMaterial(product, selectedSize, language);
  const unitText = getProductUnitLabel(product, selectedSize, language);
  const logoPriceLabel =
    language === "az" ? "loqo ilə" : language === "ru" ? "с логотипом" : "with logo";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        productId: product.id,
        code: activeCode,
        title,
        price: activePrice,
        quantity,
        imageUrl: activeImage,
        size: selectedSize,
        customLogo: product.customLogo,
      },
      quantity
    );

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const logoNote = product.priceIncludesLogo ? ` (${logoPriceLabel})` : "";
    const priceLine = showPrice ? `\n• Qiymət: ${formatPriceAZN(activePrice)}${logoNote}` : "";
    const qtyLine = showPrice ? `\n• Miqdar: ${quantity}` : "";
    const message = `${t.catalog.whatsappOrderPrefix}\n• Kod: #${activeCode}\n• Məhsul: ${title}\n• Ölçü: ${selectedSize}${priceLine}${qtyLine}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, [data-no-card-nav='true']")) return;
    const selection = typeof window !== "undefined" ? window.getSelection()?.toString() : "";
    if (selection) return;
    router.push(`/products/${product.id}`);
  };

  return (
    <div
      onMouseEnter={() => router.prefetch(`/products/${product.id}`)}
      onTouchStart={() => router.prefetch(`/products/${product.id}`)}
      onClick={handleCardClick}
      className="group bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#1E2B3A] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden relative cursor-pointer"
    >
      {/* Product Photography Container - Clickable Link */}
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-white border-b border-[#EAE2D5] shrink-0">
        {/* Top Badges & Wishlist Overlay */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {/* SKU Code (Monopak Red Pill) */}
            <span className="bg-[#C93B2B] text-white text-xs font-mono font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
              {activeCode}
            </span>
            {badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#1E2B3A] text-[#E5A83B]">
                {badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="İstək siyahısına əlavə et"
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs border border-[#EAE2D5] flex items-center justify-center hover:bg-white transition-all shadow-xs cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                isFav ? "fill-[#C93B2B] text-[#C93B2B] scale-110" : "text-[#8A9BA8] hover:text-[#C93B2B]"
              }`}
            />
          </button>
        </div>

        {/* Product Photo */}
        <Link href={`/products/${product.id}`} className="block relative w-full h-full">
          {!imageError ? (
            <Image
              src={activeImage}
              alt={title}
              fill
              unoptimized={activeImage.startsWith("http")}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-4 group-hover:scale-106 transition-transform duration-500"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-white p-6">
              <span className="text-xs font-bold text-[#C88D25]">{title}</span>
            </div>
          )}
        </Link>
      </div>

      {/* Card Body (Fibonacci padding) */}
      <div className="p-[21px] flex-1 flex flex-col justify-between">
        <div>
          {/* Material Info */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8A9BA8] mb-1.5">
            <Layers className="w-3.5 h-3.5 text-[#C88D25] shrink-0" />
            <span className="truncate">{material}</span>
          </div>

          {/* Title */}
          <Link href={`/products/${product.id}`}>
            <h3 className="text-base font-bold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
              {title}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-1">
            {description}
          </p>

          {/* Size Pills */}
          <div className="mt-3">
            <span className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
              {t.catalog.sizeLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#1E2B3A] text-white border-[#1E2B3A] shadow-2xs"
                        : "bg-[#FAF8F5] text-[#1E2B3A] border-[#EAE2D5] hover:border-[#1E2B3A]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom E-commerce Controls: Price, Stepper, Səbətə at, WhatsApp */}
        <div className="mt-4 pt-3 border-t border-[#F0EAE1] space-y-3">
          {showPrice ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-lg font-black text-[#1E2B3A] tracking-tight">
                      {formatPriceAZN(activePrice)}
                    </span>
                    {product.priceIncludesLogo && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40">
                        {logoPriceLabel}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-[#8A9BA8] font-medium">
                    {unitText}
                  </div>
                </div>

                {/* Stepper */}
                <div
                  data-no-card-nav="true"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center border border-[#D5DCE4] rounded-lg bg-[#FAF8F5] overflow-hidden cursor-default"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#1E2B3A] select-none">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons: Səbətə at + WhatsApp */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`py-2.5 px-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    isAdded
                      ? "bg-[#1FA65D] text-white"
                      : "bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{language === "az" ? "Səbətdə!" : language === "ru" ? "В корзине!" : "In Cart!"}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>{language === "az" ? "Səbətə at" : language === "ru" ? "В корзину" : "Add to cart"}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="py-2.5 px-2 rounded-xl font-bold text-xs bg-[#E8F7EE] hover:bg-[#D5F2E1] text-[#1FA65D] flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-[#1FA65D]/20"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-[#1FA65D]" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-bold text-[#C88D25]">
                {priceOnRequest}
              </div>
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="w-full py-2.5 px-3 rounded-xl font-bold text-xs bg-[#E8F7EE] hover:bg-[#D5F2E1] text-[#1FA65D] flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-[#1FA65D]/25"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-[#1FA65D]" />
                <span>
                  {language === "az" ? "WhatsApp ilə qiymət soruş" : language === "ru" ? "Уточнить в WhatsApp" : "Inquire via WhatsApp"}
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
