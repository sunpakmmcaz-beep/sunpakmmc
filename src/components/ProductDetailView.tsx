"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ProductItem,
  getProductCode,
  getProductPrice,
  getProductUnitLabel,
  getProductImage,
  getProductDescription,
  getProductMaterial,
  getProductSpecs,
  formatPriceAZN,
  hasProductPrice,
  getPriceOnRequestLabel,
} from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { useCart } from "@/context/CartContext";
import { getLocalizedValue } from "@/data/categories";
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Layers,
  ShieldCheck,
  Truck,
  Factory,
  Recycle,
  Phone,
  ChevronRight,
  PackageCheck,
  ShoppingCart,
  Check,
  Heart,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ProductDetailViewProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

export function ProductDetailView({
  product: initialProduct,
  relatedProducts,
}: ProductDetailViewProps) {
  const { language, t } = useLanguage();
  const { content, products, categories } = useSiteData();
  const product = products.find((p) => p.id === initialProduct.id) || initialProduct;
  const { addItem, isWishlisted, toggleWishlist } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "");
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const isFav = isWishlisted(product.id);

  const primaryPhone = content.contacts?.phonePrimary || "+994 50 795 17 87";
  const secondaryPhone = content.contacts?.phoneSecondary || "+994 55 395 17 87";
  const cleanPrimaryPhone = primaryPhone.replace(/[^0-9+]/g, "");
  const cleanSecondaryPhone = secondaryPhone.replace(/[^0-9+]/g, "");
  const whatsappNumber = content.contacts?.whatsappNumber || "994507951787";

  const title = product.title[language] || product.title.az;
  const badge = product.featuredBadge?.[language] || product.featuredBadge?.az;
  const matchedCategory = categories.find((c) => c.id === product.category);
  const categoryName = matchedCategory
    ? getLocalizedValue(matchedCategory.name, language)
    : t.catalog.categories[product.category] || product.category;
  const matchedSubcategory =
    product.subcategory && matchedCategory?.subcategories
      ? matchedCategory.subcategories.find((s) => s.id === product.subcategory)
      : undefined;
  const subcategoryName = matchedSubcategory
    ? getLocalizedValue(matchedSubcategory.name, language)
    : null;
  const activeCode = getProductCode(product, selectedSize);
  const activePrice = getProductPrice(product, selectedSize);
  const activeImage = getProductImage(product, selectedSize);
  const description = getProductDescription(product, selectedSize, language);
  const material = getProductMaterial(product, selectedSize, language);
  const activeSpecs = getProductSpecs(product, selectedSize);
  const unitText = getProductUnitLabel(product, selectedSize, language);

  const variantThumbnails = React.useMemo(() => {
    const seen = new Set<string>();
    const list: { size: string; imageUrl: string }[] = [];
    for (const size of product.sizes) {
      const img = getProductImage(product, size);
      if (!seen.has(img)) {
        seen.add(img);
        list.push({ size, imageUrl: img });
      }
    }
    return list;
  }, [product]);
  const logoPriceNote =
    language === "az"
      ? "Qiymətə loqo çapı daxildir"
      : language === "ru"
      ? "В цену включена печать логотипа"
      : "Price includes logo printing";

  const handleAddToCart = () => {
    addItem(
      {
        productId: product.id,
        code: activeCode,
        title,
        price: activePrice,
        quantity,
        imageUrl: activeImage,
        size: selectedSize || "Standard",
        customLogo: product.customLogo,
      },
      quantity
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const whatsappMessage = `${t.catalog.whatsappOrderPrefix}\n• Kod: #${activeCode}\n• ${title}\n• ${t.productDetail.selectedSizePrefix}: ${selectedSize}${hasProductPrice(activePrice) ? `\n• Qiymət: ${formatPriceAZN(activePrice)}${product.priceIncludesLogo ? ` (${logoPriceNote})` : ""}` : ""}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const logoInquiryMessage = `Salam SUNPAK MMC! Mən "${title}" məhsulunun üzərinə öz şirkətimin loqosunun çap edilməsi barədə məlumat və qiymət təklifi almaq istəyirəm.`;
  const logoInquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    logoInquiryMessage
  )}`;

  const directActionButtons = (
    <div className="space-y-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-3 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-extrabold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-[0.99]"
      >
        <WhatsAppIcon className="w-6 h-6 fill-current" />
        <span>
          {t.productDetail.orderWhatsapp} ({selectedSize})
        </span>
      </a>

      {/* Direct Phone Call Buttons */}
      <div className="flex flex-col gap-2 pt-1">
        <a
          href={`tel:${cleanPrimaryPhone}`}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FAF8F5] hover:bg-[#FAF3E3] border-2 border-[#EAE2D5] hover:border-[#E5A83B] text-[#2B3A4E] hover:text-[#C88D25] font-black text-base sm:text-base py-3.5 sm:py-3.5 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
        >
          <Phone className="w-5 h-5 text-[#C88D25] shrink-0" />
          <span>{primaryPhone}</span>
        </a>
        <a
          href={`tel:${cleanSecondaryPhone}`}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FAF8F5] hover:bg-[#FAF3E3] border-2 border-[#EAE2D5] hover:border-[#E5A83B] text-[#2B3A4E] hover:text-[#C88D25] font-black text-base sm:text-base py-3.5 sm:py-3.5 px-4 rounded-xl shadow-xs transition-all active:scale-[0.99]"
        >
          <Phone className="w-5 h-5 text-[#C88D25] shrink-0" />
          <span>{secondaryPhone}</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation & Back Link */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#EAE2D5]">
            <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <Link
                href="/#home"
                className="hover:text-[#C88D25] transition-colors shrink-0"
              >
                {t.header.nav.home}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <Link
                href="/#products"
                className="hover:text-[#C88D25] transition-colors shrink-0"
              >
                {t.header.nav.products}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <Link
                href={`/categories/${product.category}`}
                className="text-[#C88D25] hover:underline font-semibold shrink-0"
              >
                {categoryName}
              </Link>
              {subcategoryName && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <Link
                    href={`/categories/${product.category}?sub=${product.subcategory}`}
                    className="text-[#5A6E82] hover:text-[#C88D25] font-semibold shrink-0"
                  >
                    {subcategoryName}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="text-[#2B3A4E] font-bold truncate max-w-xs sm:max-w-md">
                {title}
              </span>
            </nav>

            <Link
              href="/#products"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2B3A4E] hover:text-[#C88D25] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-[#E5A83B]" />
              <span>{t.productDetail.backToCatalog}</span>
            </Link>
          </div>

        {/* Main Product Presentation (2 Columns on Desktop, Streamlined Flow on Mobile) */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column (Desktop) / Photo Container (Mobile) */}
          <div className="w-full lg:col-span-6 space-y-6">
              <div className="relative aspect-square sm:aspect-4/3 w-full rounded-3xl overflow-hidden bg-white border-2 border-[#EAE2D5] shadow-lg group">
                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
                  {badge ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-[#2B3A4E] text-[#E5A83B] shadow-md">
                      {badge}
                    </span>
                  ) : (
                    <span />
                  )}

                  {product.customLogo && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-white/95 text-[#C88D25] border border-[#E5A83B]/40 shadow-sm backdrop-blur-xs whitespace-nowrap shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                      {t.catalog.customLogoAvailable}
                    </span>
                  )}
                </div>

                {/* Main Product Image on Pure White Background (Fully Contained) */}
                {!imageError ? (
                  <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-500">
                    <Image
                      src={activeImage}
                      alt={title}
                      fill
                      priority
                      unoptimized={activeImage.startsWith("http")}
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-contain p-6 sm:p-7"
                      onError={() => setImageError(true)}
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#FAF8F5] p-8 text-center">
                    <span className="text-sm font-bold text-[#C88D25]">{title}</span>
                  </div>
                )}

                {/* In Stock Badge */}
                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-xs border border-[#EAE2D5] text-xs font-bold text-emerald-700 shadow-sm">
                  <PackageCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t.productDetail.inStockBadge}</span>
                </div>
              </div>

              {/* Mobile Only: Thumbnail Switcher when product has multiple images */}
              {variantThumbnails.length > 1 && (
                <div className="flex lg:hidden items-center gap-2.5 mt-3 overflow-x-auto pb-1 scrollbar-none">
                  {variantThumbnails.map((thumb) => {
                    const isActive = activeImage === thumb.imageUrl;
                    return (
                      <button
                        key={thumb.imageUrl}
                        type="button"
                        onClick={() => {
                          setSelectedSize(thumb.size);
                          setImageError(false);
                        }}
                        aria-label={thumb.size}
                        className={`relative w-16 h-16 rounded-xl bg-white border-2 shrink-0 overflow-hidden transition-all cursor-pointer ${
                          isActive
                            ? "border-[#2B3A4E] ring-2 ring-[#E5A83B]/60 shadow-sm scale-[1.03]"
                            : "border-[#EAE2D5] opacity-80 hover:opacity-100 hover:border-[#E5A83B]"
                        }`}
                      >
                        <Image
                          src={thumb.imageUrl}
                          alt={thumb.size}
                          fill
                          sizes="64px"
                          className="object-contain p-1.5"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

            {/* Desktop Only: Factory Trust & Guarantee Highlights (4 Full Cards) */}
            <div className="hidden lg:block pt-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white p-5 sm:p-5.5 rounded-2xl border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all flex items-center gap-4">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF3E3] border border-[#E5A83B]/30 text-[#C88D25] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6.5 h-6.5 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-[#2B3A4E]">
                        {t.productDetail.highlights.foodGradeTitle}
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-500 font-medium leading-snug mt-0.5">
                        {t.productDetail.highlights.foodGradeDesc}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 sm:p-5.5 rounded-2xl border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all flex items-center gap-4">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                      <Recycle className="w-6.5 h-6.5 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-[#2B3A4E]">
                        {t.productDetail.highlights.ecoTitle}
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-500 font-medium leading-snug mt-0.5">
                        {t.productDetail.highlights.ecoDesc}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 sm:p-5.5 rounded-2xl border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all flex items-center gap-4">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shrink-0 shadow-sm">
                      <Factory className="w-6.5 h-6.5 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-[#2B3A4E]">
                        {t.productDetail.highlights.factoryTitle}
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-500 font-medium leading-snug mt-0.5">
                        {t.productDetail.highlights.factoryDesc}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 sm:p-5.5 rounded-2xl border-2 border-[#EAE2D5] shadow-xs hover:border-[#E5A83B] transition-all flex items-center gap-4">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF3E3] border border-[#E5A83B]/30 text-[#C88D25] flex items-center justify-center shrink-0">
                      <Truck className="w-6.5 h-6.5 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-extrabold text-[#2B3A4E]">
                        {t.productDetail.highlights.deliveryTitle}
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-500 font-medium leading-snug mt-0.5">
                        {t.productDetail.highlights.deliveryDesc}
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            {/* Desktop Only: WhatsApp & Phone Direct Action Buttons (Moved Left) */}
            <div className="hidden lg:block">
              {directActionButtons}
            </div>
          </div>

          {/* Right Column (Desktop) / Lifted to Top on Mobile (Immediately Following Photo) */}
          <div className="lg:col-span-6 space-y-7">
              <div className="flex flex-col gap-3.5 sm:gap-4">
                {/* Yellow Category & Material Badges: 2nd on mobile, 1st on desktop */}
                <div className="order-2 lg:order-1 flex flex-wrap items-center gap-2">
                  <span className="bg-[#C93B2B] text-white text-xs font-mono font-bold px-2.5 py-1 rounded-md shadow-2xs">
                    #{activeCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40 text-xs font-extrabold uppercase tracking-wide">
                    {categoryName}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#C88D25]">
                    <Layers className="w-4 h-4" />
                    <span>{material}</span>
                  </div>
                </div>

                {/* Product Title: 1st on mobile, 2nd on desktop */}
                <h1 className="order-1 lg:order-2 text-2xl sm:text-4xl font-black text-[#2B3A4E] tracking-tight leading-tight">
                  {title}
                </h1>

                {/* Description: 3rd on both */}
                <p className="order-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {description}
                </p>
              </div>

            {/* Interactive Size / Volume Selector & Price */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-[#EAE2D5] shadow-xs space-y-4">
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F0EAE1]">
                  <div className="space-y-2 min-w-0">
                    {hasProductPrice(activePrice) ? (
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-3xl font-black text-[#1E2B3A] tracking-tight">
                          {formatPriceAZN(activePrice)}
                        </span>
                        <span className="text-xs font-bold text-[#8A9BA8]">
                          / {unitText}
                        </span>
                      </div>
                    ) : (
                      <div className="text-lg sm:text-xl font-extrabold text-[#C88D25]">
                        {getPriceOnRequestLabel(language)}
                      </div>
                    )}
                    {product.priceIncludesLogo && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#FAF3E3] text-[#C88D25] border border-[#E5A83B]/40">
                        <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                        {logoPriceNote}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="İstək siyahısına əlavə et"
                    title={language === "az" ? "İstək siyahısına əlavə et" : language === "ru" ? "В избранное" : "Add to wishlist"}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border-2 flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95 ${
                      isFav
                        ? "border-[#C93B2B]/40 bg-red-50/70"
                        : "border-[#EAE2D5] bg-[#FAF8F5] hover:border-[#C93B2B]"
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 transition-transform ${
                        isFav ? "fill-[#C93B2B] text-[#C93B2B] scale-110" : "text-[#8A9BA8] hover:text-[#C93B2B]"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#2B3A4E] uppercase tracking-wider">
                    {t.catalog.sizeLabel}
                  </span>
                  <span className="text-xs font-black text-[#C88D25] px-2 py-0.5 rounded-md bg-[#FAF3E3] border border-[#E5A83B]/30">
                    {selectedSize}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer border ${
                          isSelected
                            ? "bg-[#2B3A4E] text-[#E5A83B] border-[#2B3A4E] shadow-md ring-2 ring-[#E5A83B]/40 scale-[1.02]"
                            : "bg-[#FAF8F5] text-[#2B3A4E] border-[#EAE2D5] hover:border-[#E5A83B] hover:bg-[#FAF3E3]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Quantity Stepper + Add to Cart or WhatsApp Quote */}
                {hasProductPrice(activePrice) ? (
                  <div className="pt-3 border-t border-[#F0EAE1] flex items-center gap-2.5 sm:gap-3">
                    <div className="flex items-center border-2 border-[#EAE2D5] rounded-xl bg-[#FAF8F5] overflow-hidden shrink-0">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Azalt"
                        className="w-10 h-11 flex items-center justify-center text-base font-black text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setQuantity(Number.isNaN(val) || val < 1 ? 1 : val);
                        }}
                        className="w-12 sm:w-14 h-11 text-center text-sm font-black text-[#1E2B3A] bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Artır"
                        className="w-10 h-11 flex items-center justify-center text-base font-black text-[#1E2B3A] hover:bg-[#EAE2D5] transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`flex-1 min-w-0 h-12 px-4 sm:px-5 rounded-xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.99] ${
                        isAdded
                          ? "bg-[#1FA65D] text-white"
                          : "bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span>
                            {language === "az" ? "Səbətə əlavə edildi!" : language === "ru" ? "Добавлено в корзину!" : "Added to Cart!"}
                          </span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5 text-[#E5A83B]" />
                          <span>
                            {language === "az" ? "Səbətə at" : language === "ru" ? "Добавить в корзину" : "Add to Cart"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-[#F0EAE1]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-12 px-5 rounded-xl font-extrabold text-sm sm:text-base bg-[#1FA65D] hover:bg-[#178C4D] text-white flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <WhatsAppIcon className="w-5 h-5 fill-current" />
                      <span>
                        {language === "az" ? "WhatsApp ilə qiymət soruş" : language === "ru" ? "Уточнить цену в WhatsApp" : "Request Price on WhatsApp"}
                      </span>
                    </a>
                  </div>
                )}
              </div>

            {/* Specifications Card (Enlarged readable text on mobile, compact on desktop) */}
            <ScrollReveal delay={80} direction="up" distance={16}>
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#EAE2D5] shadow-xs space-y-4">
                <h3 className="text-base sm:text-sm font-black text-[#2B3A4E] uppercase tracking-wider border-b border-[#EAE2D5] pb-2.5">
                  {t.productDetail.specsTitle}
                </h3>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3.5">
                  <div>
                    <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                      {t.productDetail.materialLabel}
                    </dt>
                    <dd className="font-extrabold text-[#2B3A4E] text-base sm:text-sm mt-0.5">{material}</dd>
                  </div>

                  <div>
                    <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                      {t.productDetail.minOrderLabel}
                    </dt>
                    <dd className="font-extrabold text-[#2B3A4E] text-base sm:text-sm mt-0.5">
                      {product.minOrder ? `${product.minOrder.toLocaleString()} (${unitText})` : t.productDetail.minOrderValue}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                      {t.productDetail.customLogoLabel}
                    </dt>
                    <dd className="font-extrabold text-[#C88D25] text-base sm:text-sm mt-0.5">
                      {product.customLogo
                        ? t.productDetail.customLogoAvailable
                        : t.productDetail.customLogoNotAvailable}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                      {t.productDetail.producerLabel}
                    </dt>
                    <dd className="font-extrabold text-[#2B3A4E] text-base sm:text-sm mt-0.5">
                      {t.productDetail.producerValue}
                    </dd>
                  </div>

                  <div className="sm:col-span-2 pt-1 border-t border-slate-100">
                    <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                      {t.productDetail.deliveryLabel}
                    </dt>
                    <dd className="font-extrabold text-emerald-700 text-base sm:text-sm mt-0.5">
                      {t.productDetail.deliveryValue}
                    </dd>
                  </div>

                  {activeSpecs.map((spec, idx) => (
                    <div key={idx} className="pt-1 border-t border-slate-100">
                      <dt className="text-sm sm:text-xs text-slate-500 font-semibold">
                        {spec.label[language] || spec.label.az}
                      </dt>
                      <dd className="font-extrabold text-[#2B3A4E] text-base sm:text-sm mt-0.5">
                        {spec.value[language] || spec.value.az}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </ScrollReveal>

            {/* Mobile Only: Direct Action Buttons */}
            <div className="block lg:hidden">
              <ScrollReveal delay={280} direction="up" distance={25}>
                {directActionButtons}
              </ScrollReveal>
            </div>

            {/* Mobile Only: 4 Trust Highlights in 1 Single Row (Icons Only) */}
            <div className="block lg:hidden pt-1">
              <ScrollReveal delay={100} direction="up" distance={15}>
                <div className="grid grid-cols-4 gap-2.5">
                  <div
                    className="bg-white py-3 rounded-2xl border-2 border-[#EAE2D5] shadow-xs flex items-center justify-center hover:border-[#E5A83B] transition-all"
                    title={`${t.productDetail.highlights.foodGradeTitle}: ${t.productDetail.highlights.foodGradeDesc}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FAF3E3] border border-[#E5A83B]/30 text-[#C88D25] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                  <div
                    className="bg-white py-3 rounded-2xl border-2 border-[#EAE2D5] shadow-xs flex items-center justify-center hover:border-[#E5A83B] transition-all"
                    title={`${t.productDetail.highlights.ecoTitle}: ${t.productDetail.highlights.ecoDesc}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                      <Recycle className="w-5 h-5" />
                    </div>
                  </div>

                  <div
                    className="bg-white py-3 rounded-2xl border-2 border-[#EAE2D5] shadow-xs flex items-center justify-center hover:border-[#E5A83B] transition-all"
                    title={`${t.productDetail.highlights.factoryTitle}: ${t.productDetail.highlights.factoryDesc}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2B3A4E] text-[#E5A83B] flex items-center justify-center shadow-xs">
                      <Factory className="w-5 h-5" />
                    </div>
                  </div>

                  <div
                    className="bg-white py-3 rounded-2xl border-2 border-[#EAE2D5] shadow-xs flex items-center justify-center hover:border-[#E5A83B] transition-all"
                    title={`${t.productDetail.highlights.deliveryTitle}: ${t.productDetail.highlights.deliveryDesc}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FAF3E3] border border-[#E5A83B]/30 text-[#C88D25] flex items-center justify-center">
                      <Truck className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Custom Logo Consultation Callout */}
            {product.customLogo && (
              <ScrollReveal delay={340} direction="up" distance={25}>
                <div className="bg-[#2B3A4E] text-white p-6 rounded-2xl border-2 border-[#E5A83B] shadow-md space-y-3">
                  <div className="flex items-center gap-2 text-[#E5A83B] text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>SUNPAK • Fərdi Brendinq</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-extrabold">
                    {t.productDetail.brandingConsultationTitle}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {t.productDetail.brandingConsultationDesc}
                  </p>

                  <div className="pt-1">
                    <a
                      href={logoInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#E5A83B] hover:bg-[#C88D25] text-[#1E2B3A] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-xs"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current text-[#1E2B3A]" />
                      <span>Loqo göndər & Qiymət al</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-[#EAE2D5] space-y-8">
            <ScrollReveal direction="up" distance={20}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B3A4E]">
                    {t.productDetail.relatedTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Eyni kateqoriyadan və ya əlaqəli qablaşdırma məhsulları
                  </p>
                </div>

                <Link
                  href="/#products"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C88D25] hover:text-[#2B3A4E] transition-colors"
                >
                  <span>{t.productDetail.backToCatalog}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
              {relatedProducts.map((relProduct, idx) => (
                <ScrollReveal
                  key={relProduct.id}
                  delay={idx * 80}
                  direction="up"
                  distance={20}
                  className="h-full flex flex-col"
                >
                  <ProductCard product={relProduct} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

