"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSiteData } from "@/context/SiteDataContext";
import { ProductItem, getProductCode, getProductPrice, getProductUnitLabel, formatPriceAZN, hasProductPrice, getPriceOnRequestLabel } from "@/data/products";
import { Heart, ShoppingCart, ChevronLeft, ChevronRight, Check, Sparkles } from "lucide-react";

export function BestsellersSection() {
  const router = useRouter();
  const { language } = useLanguage();
  const { addItem, isWishlisted, toggleWishlist } = useCart();
  const { products } = useSiteData();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedAnimation, setAddedAnimation] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const bestsellers = products.slice(0, 12);

  const getQty = (id: string) => quantities[id] || 1;

  const handleQtyChange = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleAddToCart = (item: ProductItem) => {
    const qty = getQty(item.id);
    const defaultSize = item.sizes[0] || "Standard";
    const activeCode = getProductCode(item, defaultSize);
    const activePrice = getProductPrice(item, defaultSize);
    addItem(
      {
        productId: item.id,
        code: activeCode,
        title: item.title[language],
        price: activePrice,
        quantity: qty,
        imageUrl: item.imageUrl,
        size: defaultSize,
        customLogo: item.customLogo,
      },
      qty
    );

    // Trigger visual button feedback
    setAddedAnimation((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedAnimation((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section id="bestsellers" className="section-phi bg-[#FAF8F5] border-b border-[#EAE2D5] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-[34px]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C93B2B] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === "az" ? "Populyar Seçimlər" : language === "ru" ? "Популярный выбор" : "Popular Choices"}
              </span>
            </div>
            <h2 className="section-title-phi font-extrabold text-[#1E2B3A] tracking-tight">
              {language === "az"
                ? "Ən çox satılan məhsullar"
                : language === "ru"
                ? "Лидеры продаж"
                : "Best Selling Products"}
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Əvvəlki"
              className="w-9 h-9 rounded-full bg-white border border-[#D5DCE4] hover:border-[#1E2B3A] text-[#1E2B3A] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Növbəti"
              className="w-9 h-9 rounded-full bg-white border border-[#D5DCE4] hover:border-[#1E2B3A] text-[#1E2B3A] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Cards Row (Scrollable Carousel with Fibonacci spacing) */}
        <div
          ref={scrollContainerRef}
          className="flex gap-[21px] overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {bestsellers.map((item) => {
            const isFav = isWishlisted(item.id);
            const isAdded = addedAnimation[item.id];
            const currentQty = getQty(item.id);

            return (
              <div
                key={item.id}
                onMouseEnter={() => router.prefetch(`/products/${item.id}`)}
                onTouchStart={() => router.prefetch(`/products/${item.id}`)}
                onClick={(e) => {
                  const target = e.target as HTMLElement | null;
                  if (target?.closest("button, a, input, [data-no-card-nav='true']")) return;
                  router.push(`/products/${item.id}`);
                }}
                className="w-[260px] sm:w-[280px] shrink-0 snap-start bg-white rounded-[21px] border border-[#EAE2D5] hover:border-[#C88D25]/60 hover:shadow-lg transition-all duration-300 p-[21px] flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Top Bar: SKU code badge & Wishlist Heart */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#C93B2B] text-white text-xs font-mono font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
                      {item.code}
                    </span>

                    <button
                      onClick={() => toggleWishlist(item.id)}
                      aria-label="İstək siyahısına əlavə et"
                      className="p-1.5 rounded-full hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isFav
                            ? "fill-[#C93B2B] text-[#C93B2B] scale-110"
                            : "text-[#8A9BA8] hover:text-[#C93B2B]"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Product Image */}
                  <Link
                    href={`/products/${item.id}`}
                    className="block relative w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-white mb-3"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.title[language]}
                      fill
                      unoptimized={item.imageUrl.startsWith("http")}
                      sizes="260px"
                      className="object-contain p-2 group-hover:scale-106 transition-transform duration-300"
                    />
                  </Link>

                  {/* Title */}
                  <Link href={`/products/${item.id}`}>
                    <h3 className="text-sm font-bold text-[#1E2B3A] group-hover:text-[#C93B2B] transition-colors line-clamp-2 min-h-[40px] leading-snug">
                      {item.title[language]}
                    </h3>
                  </Link>

                  {/* Subtitle / Packaging type tag */}
                  <p className="text-[11px] text-[#8A9BA8] mt-1 font-medium">
                    {item.sizes.join(", ")}
                  </p>
                </div>

                {/* Bottom Controls: Price, Stepper, and Add To Cart */}
                <div className="mt-4 pt-3 border-t border-[#F0EAE1] space-y-3">
                  {hasProductPrice(getProductPrice(item, item.sizes[0])) ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="text-lg font-black text-[#1E2B3A] tracking-tight">
                              {formatPriceAZN(getProductPrice(item, item.sizes[0]))}
                            </span>
                            {item.priceIncludesLogo && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40">
                                {language === "az" ? "loqo ilə" : language === "ru" ? "с лого" : "with logo"}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-[#8A9BA8] font-medium">
                            {getProductUnitLabel(item, item.sizes[0], language)}
                          </div>
                        </div>

                        {/* Quantity Stepper */}
                        <div
                          data-no-card-nav="true"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center border border-[#D5DCE4] rounded-lg bg-[#FAF8F5] overflow-hidden cursor-default"
                        >
                          <button
                            onClick={() => handleQtyChange(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#1E2B3A] select-none">
                            {currentQty}
                          </span>
                          <button
                            onClick={() => handleQtyChange(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Add to Cart Button (Monopak Style: Səbətə at) */}
                      <button
                        onClick={() => handleAddToCart(item)}
                        className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs ${
                          isAdded
                            ? "bg-[#1FA65D] text-white"
                            : "bg-white hover:bg-[#1E2B3A] text-[#1E2B3A] hover:text-white border border-[#1E2B3A]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>
                              {language === "az"
                                ? "Əlavə edildi!"
                                : language === "ru"
                                ? "Добавлено!"
                                : "Added!"}
                            </span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            <span>
                              {language === "az"
                                ? "Səbətə at"
                                : language === "ru"
                                ? "В корзину"
                                : "Add to cart"}
                            </span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-[#C88D25]">
                        {getPriceOnRequestLabel(language)}
                      </div>
                      <Link
                        href={`/products/${item.id}`}
                        className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#1E2B3A] text-[#1E2B3A] hover:text-white border border-[#EAE2D5] transition-all"
                      >
                        <span>{language === "az" ? "Ətraflı bax" : language === "ru" ? "Подробнее" : "View details"}</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="mt-6 flex justify-end">
          <a
            href="#products"
            className="text-xs sm:text-sm font-bold text-[#1FA65D] hover:text-[#18854A] transition-colors underline underline-offset-4 decoration-2"
          >
            {language === "az" ? "Hamısına bax →" : language === "ru" ? "Смотреть все →" : "View all →"}
          </a>
        </div>
      </div>
    </section>
  );
}

