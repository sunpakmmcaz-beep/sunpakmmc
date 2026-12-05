import { Language } from "@/i18n/translations";

export type ProductIllustrationType =
  | "coffee-cup-logo"
  | "double-wall-cup"
  | "ripple-cup"
  | "pizza-box"
  | "burger-box"
  | "fries-box"
  | "kraft-bag-twisted"
  | "kraft-bag-flat"
  | "cocktail-pet-cup"
  | "cocktail-paper-cup"
  | "cup-holder"
  | "cup-lids";

export interface ProductSpecItem {
  label: Record<Language, string>;
  value: Record<Language, string>;
}

export interface ProductItem {
  id: string;
  code: string;
  sizeCodes?: Record<string, string>; // Per-size SKU code
  price: number; // In AZN
  sizePrices?: Record<string, number>; // Per-size price in AZN
  priceIncludesLogo?: boolean; // Whether listed price includes custom logo printing
  unitLabel?: Record<Language, string>; // Custom unit label (e.g. "1 kq üçün")
  sizeUnits?: Record<string, Record<Language, string>>; // Per-size unit label
  category: string;
  subcategory?: string;
  imageUrl: string;
  sizeImages?: Record<string, string>; // Per-size image URL
  illustration: ProductIllustrationType;
  accentTone: "kraft" | "white" | "navy";
  customLogo: boolean;
  featuredBadge?: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  sizeDescriptions?: Record<string, Record<Language, string>>; // Per-size description
  sizes: string[];
  materialInfo: Record<Language, string>;
  sizeMaterials?: Record<string, Record<Language, string>>; // Per-size material summary
  specs?: ProductSpecItem[];
  sizeSpecs?: Record<string, ProductSpecItem[]>; // Per-size structured specs
  inStock?: boolean;
  minOrder?: number;
}

export function getProductCode(product: ProductItem, size?: string): string {
  if (size && product.sizeCodes && product.sizeCodes[size] !== undefined) {
    return product.sizeCodes[size];
  }
  return product.code;
}

export function getProductPrice(product: ProductItem, size?: string): number {
  if (size && product.sizePrices && product.sizePrices[size] !== undefined) {
    return product.sizePrices[size];
  }
  return product.price;
}

export function getProductUnitLabel(
  product: ProductItem,
  size: string | undefined,
  language: Language
): string {
  if (size && product.sizeUnits && product.sizeUnits[size]?.[language]) {
    return product.sizeUnits[size][language];
  }
  if (product.unitLabel?.[language]) {
    return product.unitLabel[language];
  }
  return language === "az" ? "ədəd üçün" : language === "ru" ? "за штуку" : "per piece";
}

export function getProductImage(product: ProductItem, size?: string): string {
  if (size && product.sizeImages && product.sizeImages[size]) {
    return product.sizeImages[size];
  }
  return product.imageUrl;
}

export function getProductDescription(
  product: ProductItem,
  size: string | undefined,
  language: Language
): string {
  if (size && product.sizeDescriptions && product.sizeDescriptions[size]?.[language]) {
    return product.sizeDescriptions[size][language];
  }
  return product.description[language];
}

export function getProductMaterial(
  product: ProductItem,
  size: string | undefined,
  language: Language
): string {
  if (size && product.sizeMaterials && product.sizeMaterials[size]?.[language]) {
    return product.sizeMaterials[size][language];
  }
  return product.materialInfo[language];
}

export function getProductSpecs(
  product: ProductItem,
  size?: string
): ProductSpecItem[] {
  if (size && product.sizeSpecs && product.sizeSpecs[size]) {
    return product.sizeSpecs[size];
  }
  return product.specs || [];
}

export function hasProductPrice(price: number | undefined | null): boolean {
  return typeof price === "number" && Number.isFinite(price) && price > 0;
}

export function getPriceOnRequestLabel(language: Language): string {
  return language === "az"
    ? "Qiymət sorğu əsasında"
    : language === "ru"
    ? "Цена по запросу"
    : "Price on request";
}

export function formatPriceAZN(price: number): string {
  const roundedTwo = Math.round(price * 100) / 100;
  if (Math.abs(price - roundedTwo) < 0.0001) {
    return `${price.toFixed(2)} ₼`;
  }
  return `${price.toFixed(3)} ₼`;
}

export const products: ProductItem[] = [
  {
    "id": "pipet-artistik-qara-100-ed",
    "code": "1001",
    "price": 1.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/cb5a4202-04fa-4a22-978f-936bd3ac5dd3/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet artistik qara 100 əd.",
      "ru": "Трубочка Артистик черн. 100 шт.",
      "en": "Artistic Straw Black 100 pcs"
    },
    "description": {
      "az": "Pipet artistik qara 100 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Артистик черн. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Artistic Straw Black 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "burger-xxl",
    "code": "1023",
    "price": 0.21,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "https://cdn.clopos.com/sunpak/0829f97d-a1d7-4112-9deb-2c7e7761fc22/original.jpg",
    "illustration": "burger-box",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Burger XXL",
      "ru": "Коробка для бургера XXL",
      "en": "XXL Burger Box"
    },
    "description": {
      "az": "Burger XXL. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для бургера XXL. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "XXL Burger Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "250-300 qr/m² qida kartonu",
      "ru": "250-300 г/м² пищевой картон",
      "en": "250-300 gsm food paperboard"
    }
  },
  {
    "id": "pide-sade",
    "code": "1024",
    "price": 0.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/e3f5f25c-bf2c-457b-afff-39ecf3a8b912/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pide Sadə",
      "ru": "Коробка для пиде стандарт",
      "en": "Standard Pide Box Box"
    },
    "description": {
      "az": "Pide Sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиде стандарт. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Standard Pide Box Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-italyan-30",
    "code": "1027",
    "price": 0.36,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/578c0a0f-c4e3-47d8-8fea-e501d74e4b4e/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza İtalyan 30",
      "ru": "Коробка для пиццы Итальянская 30",
      "en": "Italian Cut Pizza Box 30"
    },
    "description": {
      "az": "Pizza İtalyan 30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы Итальянская 30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Italian Cut Pizza Box 30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "stekan-karton-350-ml-12-oz-1000-ed",
    "code": "1052",
    "price": 52,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1000 ədədlik qutu",
      "ru": "коробка 1000 шт.",
      "en": "box of 1000 pcs"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "https://cdn.clopos.com/sunpak/a10b38e5-e13e-4a99-84dc-1dddc108f8a0/original.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 1,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Stəkan karton 350 ml 12 oz 1000 əd",
      "ru": "Бумажный стакан 350 мл 12 oz 1000 шт.",
      "en": "Paper Cup 350 ml 12 oz 1000 pcs"
    },
    "description": {
      "az": "Stəkan karton 350 ml 12 oz 1000 əd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумажный стакан 350 мл 12 oz 1000 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Paper Cup 350 ml 12 oz 1000 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1000 ədəd"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "stekan-fuje-seffaf-500-ml",
    "code": "1078",
    "price": 0.48,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "cocktail-cups",
    "subcategory": "fuje-cups",
    "imageUrl": "https://cdn.clopos.com/sunpak/41ea362e-b807-452c-b5d7-cdb5165e1813/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Stəkan fuje şəffaf 500 ml",
      "ru": "Стакан Фуже (Фуже) прозрачн. 500 мл",
      "en": "Fuje Tumbler Cup Clear 500 ml"
    },
    "description": {
      "az": "Stəkan fuje şəffaf 500 ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Стакан Фуже (Фуже) прозрачн. 500 мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Fuje Tumbler Cup Clear 500 ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida plastik (Fuje seriyası)",
      "ru": "Пищевой пластик (серия Fuje)",
      "en": "Food-grade plastic (Fuje series)"
    }
  },
  {
    "id": "nagets-ve-fri-box",
    "code": "1111",
    "price": 0.48,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "https://cdn.clopos.com/sunpak/33f8732d-2a69-4e82-b51b-d2d15d09c865/original.png",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Nagets Və Frı Box",
      "ru": "Nagets Və Frı Box",
      "en": "Nagets Və Frı Box"
    },
    "description": {
      "az": "Nagets Və Frı Box. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Nagets Və Frı Box. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nagets Və Frı Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "canta-kraft-15-28-30",
    "code": "1115",
    "price": 0.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "https://cdn.clopos.com/sunpak/b56b0e0a-869d-45a5-a76a-694f309fd763/original.png",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çanta kraft 15*28*30",
      "ru": "Крафт-пакет с ручками 15*28*30",
      "en": "Kraft Paper Bag 15*28*30"
    },
    "description": {
      "az": "Çanta kraft 15*28*30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с ручками 15*28*30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Paper Bag 15*28*30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "stekan-pet-500ml",
    "code": "1117",
    "price": 0.19,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "cocktail-cups",
    "subcategory": "pet-cups",
    "imageUrl": "https://cdn.clopos.com/sunpak/84070ae9-ebc3-4e1b-8022-17e9d21f8e13/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Stəkan pet 500ml",
      "ru": "Прозрачный ПЭТ стакан 500мл",
      "en": "Clear PET Cup 500ml"
    },
    "description": {
      "az": "Stəkan pet 500ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Прозрачный ПЭТ стакан 500мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Clear PET Cup 500ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "100% şəffaf qida PET plastik",
      "ru": "100% прозрачный пищевой ПЭТ",
      "en": "100% crystal-clear food-grade PET"
    }
  },
  {
    "id": "qapaq-kofe-8-oz",
    "code": "1119",
    "price": 0.04,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "https://cdn.clopos.com/sunpak/c8ebd0b8-5028-43d0-b34e-a6688310f9c7/original.png",
    "illustration": "cup-lids",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qapaq Kofe 8 OZ",
      "ru": "Крышка для кофе-стакана 8 OZ",
      "en": "Coffee Cup Lid 8 OZ"
    },
    "description": {
      "az": "Qapaq Kofe 8 OZ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Крышка для кофе-стакана 8 OZ. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Coffee Cup Lid 8 OZ. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Sızdırmaz qida plastik qapaq",
      "ru": "Герметичный пищевой пластик",
      "en": "Leak-proof food-grade plastic"
    }
  },
  {
    "id": "stekan-12-oz-double-kraft",
    "code": "1156",
    "price": 0.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan 12 OZ Double Kraft",
      "ru": "Стакан 12 OZ Double Kraft",
      "en": "Cup 12 OZ Double Kraft"
    },
    "description": {
      "az": "Stəkan 12 OZ Double Kraft. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан 12 OZ Double Kraft. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup 12 OZ Double Kraft. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "stekan-kofe-2-qat-8-oz-ag",
    "code": "1189",
    "price": 0.16,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/double-wall-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan kofe 2 qat 8 oz ağ",
      "ru": "Кофейный стакан двухслойный 8 oz бел.",
      "en": "Coffee Paper Cup Double Wall 8 oz White"
    },
    "description": {
      "az": "Stəkan kofe 2 qat 8 oz ağ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Кофейный стакан двухслойный 8 oz бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Coffee Paper Cup Double Wall 8 oz White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "pipet-artistik-rengli",
    "code": "1002",
    "price": 1.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/631bacde-27fa-4af8-a484-b53d53d93582/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet artistik rəngli",
      "ru": "Трубочка Артистик цветн.",
      "en": "Artistic Straw Assorted Color"
    },
    "description": {
      "az": "Pipet artistik rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Артистик цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Artistic Straw Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-artistik-seffaf",
    "code": "1003",
    "price": 1.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/9aab595d-a495-4759-83af-9ce3bf82ee61/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet artistik şəffaf",
      "ru": "Трубочка Артистик прозрачн.",
      "en": "Artistic Straw Clear"
    },
    "description": {
      "az": "Pipet artistik şəffaf. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Артистик прозрачн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Artistic Straw Clear. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-frozen-moxito-qarisiq-rengli",
    "code": "1004",
    "price": 0.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/81a35ff2-1d87-4361-a8d4-5c073c000191/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet frozen moxito qarışıq rəngli",
      "ru": "Трубочка Мохито (Frozen) qarışıq цветн.",
      "en": "Frozen Mojito Straw qarışıq Assorted Color"
    },
    "description": {
      "az": "Pipet frozen moxito qarışıq rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Мохито (Frozen) qarışıq цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Frozen Mojito Straw qarışıq Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-frozen-moxito-qara",
    "code": "1005",
    "price": 0.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/b1a8c126-79d0-461f-98d3-93c6cbe23f60/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet frozen moxito qara",
      "ru": "Трубочка Мохито (Frozen) черн.",
      "en": "Frozen Mojito Straw Black"
    },
    "description": {
      "az": "Pipet frozen moxito qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Мохито (Frozen) черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Frozen Mojito Straw Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-frozen-moxito-rengli",
    "code": "1006",
    "price": 0.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/3492b93f-e02e-482d-9d4f-162155cff741/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet frozen moxito rəngli",
      "ru": "Трубочка Мохито (Frozen) цветн.",
      "en": "Frozen Mojito Straw Assorted Color"
    },
    "description": {
      "az": "Pipet frozen moxito rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Мохито (Frozen) цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Frozen Mojito Straw Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-frozen-moxito-seffaf",
    "code": "1007",
    "price": 0.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/c8519968-f0d3-429a-8f18-d4c15b4ac829/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet frozen moxito şəffaf",
      "ru": "Трубочка Мохито (Frozen) прозрачн.",
      "en": "Frozen Mojito Straw Clear"
    },
    "description": {
      "az": "Pipet frozen moxito şəffaf. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Мохито (Frozen) прозрачн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Frozen Mojito Straw Clear. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-jumbo-moxito-rengli",
    "code": "1008",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/4bb4d97c-4b76-4789-85aa-0673c5535e4b/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet jumbo moxito rəngli",
      "ru": "Трубочка Джамбо Мохито цветн.",
      "en": "Jumbo Mojito Straw Assorted Color"
    },
    "description": {
      "az": "Pipet jumbo moxito rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Джамбо Мохито цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Jumbo Mojito Straw Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-jumbo-seffaf-10-mm",
    "code": "1009",
    "price": 1.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/5cb87dbd-bd76-46af-a725-926018473253/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet jumbo şəffaf 10 mm",
      "ru": "Трубочка Джамбо прозрачн. 10 мм",
      "en": "Jumbo Straw Clear 10 mm"
    },
    "description": {
      "az": "Pipet jumbo şəffaf 10 mm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Джамбо прозрачн. 10 мм. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Jumbo Straw Clear 10 mm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-kagizli-100-lu",
    "code": "1010",
    "price": 1.38,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/6739510b-ec58-4be5-a0e0-975b65a7845f/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet kağızlı 100 lu",
      "ru": "Трубочка в бумажной обертке 100 шт.",
      "en": "Paper-Wrapped Straw 100 pcs"
    },
    "description": {
      "az": "Pipet kağızlı 100 lu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в бумажной обертке 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper-Wrapped Straw 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-kagizli-qara",
    "code": "1011",
    "price": 5.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/fa08480b-5e55-432c-aaf7-c517a6fbe57e/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet kağızlı qara",
      "ru": "Трубочка в бумажной обертке черн.",
      "en": "Paper-Wrapped Straw Black"
    },
    "description": {
      "az": "Pipet kağızlı qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в бумажной обертке черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper-Wrapped Straw Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-kagizli-qirmizi",
    "code": "1012",
    "price": 5.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/ee929453-3f64-49c9-ae30-acbe44685dd0/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet kağızlı qırmızı",
      "ru": "Трубочка в бумажной обертке красн.",
      "en": "Paper-Wrapped Straw Red"
    },
    "description": {
      "az": "Pipet kağızlı qırmızı. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в бумажной обертке красн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper-Wrapped Straw Red. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-kagizli-rengli",
    "code": "1013",
    "price": 5.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/a0d66b95-1a1d-4a8d-a944-ff8dcadcc81d/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet kağızlı rəngli",
      "ru": "Трубочка в бумажной обертке цветн.",
      "en": "Paper-Wrapped Straw Assorted Color"
    },
    "description": {
      "az": "Pipet kağızlı rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в бумажной обертке цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper-Wrapped Straw Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-koruklu-qara",
    "code": "1014",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/be50fc41-3785-4e7c-a224-b5fba73c28ed/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet körüklü qara",
      "ru": "Трубочка гофрированная с изгибом черн.",
      "en": "Bendy Flexible Straw Black"
    },
    "description": {
      "az": "Pipet körüklü qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка гофрированная с изгибом черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bendy Flexible Straw Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-koruklu-rengli-sun-ryse",
    "code": "1015",
    "price": 0.78,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/ad34c109-e6c4-4b05-86fb-bf2666a48c43/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet körüklü rəngli sun ryse",
      "ru": "Трубочка гофрированная с изгибом цветн. sun ryse",
      "en": "Bendy Flexible Straw Assorted Color sun ryse"
    },
    "description": {
      "az": "Pipet körüklü rəngli sun ryse. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка гофрированная с изгибом цветн. sun ryse. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bendy Flexible Straw Assorted Color sun ryse. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-opp-salafan-500-rengli",
    "code": "1016",
    "price": 5.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/22958372-cf1f-4e0c-a780-fbebad93ad8b/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet opp salafan (500) rəngli",
      "ru": "Трубочка в OPP-упаковке (500) цветн.",
      "en": "OPP Wrapped Straw (500) Assorted Color"
    },
    "description": {
      "az": "Pipet opp salafan (500) rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в OPP-упаковке (500) цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "OPP Wrapped Straw (500) Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "opp-salafan-qara",
    "code": "1017",
    "price": 5.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/a380368b-87e5-4083-8152-4e0b46c1cedf/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Opp salafan qara",
      "ru": "Трубочка в OPP-упаковке черн.",
      "en": "OPP Wrapped Straw Black"
    },
    "description": {
      "az": "Opp salafan qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в OPP-упаковке черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "OPP Wrapped Straw Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "pipet-karton-kagizli-10-197-100-ed-goy-xett",
    "code": "1018",
    "price": 3.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/399fde2a-916b-434b-922f-a575c56c5d7c/original.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton kağızlı 10 * 197 100 əd (göy xətt)",
      "ru": "Бумажная трубочка в инд. обертке 10 * 197 100 шт. (синяя полоса)",
      "en": "Paper Straw (Individually Wrapped) 10 * 197 100 pcs (Blue Stripe)"
    },
    "description": {
      "az": "Pipet karton kağızlı 10 * 197 100 əd (göy xətt). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке 10 * 197 100 шт. (синяя полоса). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) 10 * 197 100 pcs (Blue Stripe). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-12-205-100-ed-yasil-xett",
    "code": "1019",
    "price": 3.55,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/ac802e77-9ef4-4efb-ba69-2aeaf76bf844/original.png",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton 12 * 205 100 əd (yaşıl xətt)",
      "ru": "Бумажная (картонная) трубочка 12 * 205 100 шт. (зеленая полоса)",
      "en": "Eco Paper Straw 12 * 205 100 pcs (Green Stripe)"
    },
    "description": {
      "az": "Pipet karton 12 * 205 100 əd (yaşıl xətt). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка 12 * 205 100 шт. (зеленая полоса). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw 12 * 205 100 pcs (Green Stripe). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-kagizli-12-205-100-ed-goy-xett",
    "code": "1020",
    "price": 3.95,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/345fc223-554f-40bd-83a7-a655e5683323/original.png",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton kağızlı 12 * 205 100 əd (göy xətt)",
      "ru": "Бумажная трубочка в инд. обертке 12 * 205 100 шт. (синяя полоса)",
      "en": "Paper Straw (Individually Wrapped) 12 * 205 100 pcs (Blue Stripe)"
    },
    "description": {
      "az": "Pipet karton kağızlı 12 * 205 100 əd (göy xətt). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке 12 * 205 100 шт. (синяя полоса). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) 12 * 205 100 pcs (Blue Stripe). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-rengli-6-197-25-ed",
    "code": "1021",
    "price": 0.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/a13995c1-6641-4d14-9a4f-dd906f3ef59b/original.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton rəngli 6 * 197 25 əd.",
      "ru": "Бумажная (картонная) трубочка цветн. 6 * 197 25 шт.",
      "en": "Eco Paper Straw Assorted Color 6 * 197 25 pcs"
    },
    "description": {
      "az": "Pipet karton rəngli 6 * 197 25 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка цветн. 6 * 197 25 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw Assorted Color 6 * 197 25 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-rengli-12-205-25-ed",
    "code": "1022",
    "price": 1.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/20dc9733-a359-47f2-a2f5-a84a60f5dfad/original.png",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton rəngli 12 * 205 25 əd.",
      "ru": "Бумажная (картонная) трубочка цветн. 12 * 205 25 шт.",
      "en": "Eco Paper Straw Assorted Color 12 * 205 25 pcs"
    },
    "description": {
      "az": "Pipet karton rəngli 12 * 205 25 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка цветн. 12 * 205 25 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw Assorted Color 12 * 205 25 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pide-sekilli",
    "code": "1025",
    "price": 0.33,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/640a89b4-d7a1-4a62-945e-3052ce43118a/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pide Şəkilli",
      "ru": "Коробка для пиде с принтом",
      "en": "Printed Pide Box Box"
    },
    "description": {
      "az": "Pide Şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиде с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Printed Pide Box Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-italyan-25",
    "code": "1026",
    "price": 0.28,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/15fdaeb3-8bd6-4f60-8e36-9e71493bdfe6/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza İtalyan 25",
      "ru": "Коробка для пиццы Итальянская 25",
      "en": "Italian Cut Pizza Box 25"
    },
    "description": {
      "az": "Pizza İtalyan 25. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы Итальянская 25. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Italian Cut Pizza Box 25. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-italayan-32",
    "code": "1028",
    "price": 0.38,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/48b0ad31-09c6-4f88-8203-7184249a2c99/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza İtalayan 32",
      "ru": "Коробка для пиццы İtalayan 32",
      "en": "Pizza İtalayan 32"
    },
    "description": {
      "az": "Pizza İtalayan 32. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы İtalayan 32. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Pizza İtalayan 32. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-sade-25",
    "code": "1029",
    "price": 0.27,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/c34deecb-faae-46bf-ab67-bdcf34677cf4/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza Sadə 25",
      "ru": "Коробка для пиццы стандарт 25",
      "en": "Classic Pizza Box 25"
    },
    "description": {
      "az": "Pizza Sadə 25. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы стандарт 25. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Classic Pizza Box 25. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-sade-30",
    "code": "1030",
    "price": 0.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/52d48ea1-cb3b-4946-ba14-2d70ea81d030/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza Sadə 30",
      "ru": "Коробка для пиццы стандарт 30",
      "en": "Classic Pizza Box 30"
    },
    "description": {
      "az": "Pizza Sadə 30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы стандарт 30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Classic Pizza Box 30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-sade-33",
    "code": "1031",
    "price": 0.32,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/f2ac5029-6cb7-405c-a784-61d127677e09/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza Sadə 33",
      "ru": "Коробка для пиццы стандарт 33",
      "en": "Classic Pizza Box 33"
    },
    "description": {
      "az": "Pizza Sadə 33. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы стандарт 33. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Classic Pizza Box 33. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-sekilli-30",
    "code": "1032",
    "price": 0.33,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/74d853ce-ea0e-4b08-8a02-fb7d9ce7b81c/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza Şəkilli 30",
      "ru": "Коробка для пиццы с принтом 30",
      "en": "Printed Pizza Box 30"
    },
    "description": {
      "az": "Pizza Şəkilli 30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы с принтом 30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Printed Pizza Box 30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pizza-sekilli-33",
    "code": "1033",
    "price": 0.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/06d2e9f7-23f2-47ba-85cb-7c2f028d62d9/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza Şəkilli 33",
      "ru": "Коробка для пиццы с принтом 33",
      "en": "Printed Pizza Box 33"
    },
    "description": {
      "az": "Pizza Şəkilli 33. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы с принтом 33. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Printed Pizza Box 33. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "burger-cubugu-12-sm",
    "code": "1034",
    "price": 0.95,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/89c780fa-e519-4205-bb1c-4e9f44c9abae/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Burger Çubuğu 12 SM",
      "ru": "Бамбуковая шпажка для бургера 12 см",
      "en": "Burger Bamboo Pick 12 cm"
    },
    "description": {
      "az": "Burger Çubuğu 12 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для бургера 12 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Burger Bamboo Pick 12 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "burger-cubugu-15-sm",
    "code": "1035",
    "price": 1.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/30b06902-daf3-492f-8eae-062268225c7c/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Burger Çubuğu 15 SM",
      "ru": "Бамбуковая шпажка для бургера 15 см",
      "en": "Burger Bamboo Pick 15 cm"
    },
    "description": {
      "az": "Burger Çubuğu 15 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для бургера 15 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Burger Bamboo Pick 15 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "burger-cubugu-20-sm",
    "code": "1036",
    "price": 1.46,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/da1372c4-a95b-4146-ab7b-99c1811d82ad/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Burger Çubuğu 20 SM",
      "ru": "Бамбуковая шпажка для бургера 20 см",
      "en": "Burger Bamboo Pick 20 cm"
    },
    "description": {
      "az": "Burger Çubuğu 20 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для бургера 20 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Burger Bamboo Pick 20 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-adana-20-sm",
    "code": "1037",
    "price": 0.64,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/e77b701b-18c8-44da-aee8-0b0716276c20/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Adana 20 SM",
      "ru": "Бамбуковая шпажка для адана-кебаба 20 см",
      "en": "Adana Kebab Skewer 20 cm"
    },
    "description": {
      "az": "Çöp Adana 20 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для адана-кебаба 20 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Adana Kebab Skewer 20 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-adana-25-sm",
    "code": "1038",
    "price": 0.72,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/ce5d61e3-12ab-45bc-9fb4-8e7b3ebc1ce3/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Adana 25 SM",
      "ru": "Бамбуковая шпажка для адана-кебаба 25 см",
      "en": "Adana Kebab Skewer 25 cm"
    },
    "description": {
      "az": "Çöp Adana 25 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для адана-кебаба 25 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Adana Kebab Skewer 25 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-adana-30-sm",
    "code": "1039",
    "price": 0.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/f4a3f078-9c42-4aea-aac3-f80e321f47e7/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Adana 30 SM",
      "ru": "Бамбуковая шпажка для адана-кебаба 30 см",
      "en": "Adana Kebab Skewer 30 cm"
    },
    "description": {
      "az": "Çöp Adana 30 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для адана-кебаба 30 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Adana Kebab Skewer 30 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-15-sm",
    "code": "1040",
    "price": 0.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/d55c84b3-7f84-4dea-a6f8-c23e1beb0e74/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş 15 SM",
      "ru": "Бамбуковая шпажка для шашлыка 15 см",
      "en": "Bamboo BBQ Skewer 15 cm"
    },
    "description": {
      "az": "Çöp Şiş 15 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для шашлыка 15 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo BBQ Skewer 15 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-20-sm",
    "code": "1041",
    "price": 0.48,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/09ecc409-ed80-42e5-9fb6-f34ade699fe9/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş 20 SM",
      "ru": "Бамбуковая шпажка для шашлыка 20 см",
      "en": "Bamboo BBQ Skewer 20 cm"
    },
    "description": {
      "az": "Çöp Şiş 20 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для шашлыка 20 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo BBQ Skewer 20 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-25-sm",
    "code": "1042",
    "price": 0.56,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/5ace9191-4604-4e96-9ece-2fe7fa6f3e75/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş 25 SM",
      "ru": "Бамбуковая шпажка для шашлыка 25 см",
      "en": "Bamboo BBQ Skewer 25 cm"
    },
    "description": {
      "az": "Çöp Şiş 25 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для шашлыка 25 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo BBQ Skewer 25 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-30-sm",
    "code": "1043",
    "price": 0.68,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/1c41337b-62d9-436a-8518-8841348b0c46/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş 30 SM",
      "ru": "Бамбуковая шпажка для шашлыка 30 см",
      "en": "Bamboo BBQ Skewer 30 cm"
    },
    "description": {
      "az": "Çöp Şiş 30 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для шашлыка 30 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo BBQ Skewer 30 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-qalin-25-sm",
    "code": "1044",
    "price": 0.95,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/11b75def-5fea-4fbd-89fb-f0c4b9bb618d/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş Qalın 25 SM",
      "ru": "Толстая бамбуковая шпажка 25 см",
      "en": "Heavy-Duty Bamboo Skewer 25 cm"
    },
    "description": {
      "az": "Çöp Şiş Qalın 25 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Толстая бамбуковая шпажка 25 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Heavy-Duty Bamboo Skewer 25 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-qalin-30-sm",
    "code": "1045",
    "price": 1.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/7abf4975-154e-44bf-93c4-e4a5a14a9ead/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş Qalın 30 SM",
      "ru": "Толстая бамбуковая шпажка 30 см",
      "en": "Heavy-Duty Bamboo Skewer 30 cm"
    },
    "description": {
      "az": "Çöp Şiş Qalın 30 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Толстая бамбуковая шпажка 30 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Heavy-Duty Bamboo Skewer 30 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "cop-sis-qalin-35-sm",
    "code": "1046",
    "price": 1.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/a9923e51-92c9-4b58-87d9-7658ca2dbcc2/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Çöp Şiş Qalın 35 SM",
      "ru": "Толстая бамбуковая шпажка 35 см",
      "en": "Heavy-Duty Bamboo Skewer 35 cm"
    },
    "description": {
      "az": "Çöp Şiş Qalın 35 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Толстая бамбуковая шпажка 35 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Heavy-Duty Bamboo Skewer 35 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "dekor-bamboo-qamis-9-sm",
    "code": "1047",
    "price": 1.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/403273a0-a39b-4cc2-8af8-98c8c0f753e3/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Dekor Bamboo Qamış 9 SM",
      "ru": "Бамбуковая декоративная шпажка 9 см",
      "en": "Bamboo Cocktail Skewer 9 cm"
    },
    "description": {
      "az": "Dekor Bamboo Qamış 9 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая декоративная шпажка 9 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo Cocktail Skewer 9 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "dekor-bamboo-qamis-12-sm",
    "code": "1048",
    "price": 1.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/b0d3763c-fe04-44a5-ac29-95eeb1af635b/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Dekor Bamboo Qamış 12 SM",
      "ru": "Бамбуковая декоративная шпажка 12 см",
      "en": "Bamboo Cocktail Skewer 12 cm"
    },
    "description": {
      "az": "Dekor Bamboo Qamış 12 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая декоративная шпажка 12 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo Cocktail Skewer 12 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "dekor-muncuklu-50-ed",
    "code": "1049",
    "price": 1.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/675a1c8d-d478-4c72-b4b9-899962f4a2dc/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Dekor muncuklu 50 əd.",
      "ru": "Декоративная шпажка с бусиной 50 шт.",
      "en": "Beaded Cocktail Pick 50 pcs"
    },
    "description": {
      "az": "Dekor muncuklu 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Декоративная шпажка с бусиной 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Beaded Cocktail Pick 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "susi-premium",
    "code": "1050",
    "price": 15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/1e180c29-c662-4f93-9a17-4b372bb71944/original.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Suşi premium",
      "ru": "Премиум набор для суши",
      "en": "Premium Sushi Set"
    },
    "description": {
      "az": "Suşi premium. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Премиум набор для суши. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Premium Sushi Set. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "susi-vilkasi-desert",
    "code": "1051",
    "price": 3.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/0a203742-49c0-4bba-8b7e-88f58ac59a68/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Susi Vilkasi(desert)",
      "ru": "Susi Vilkasi(desert)",
      "en": "Susi Vilkasi(desert)"
    },
    "description": {
      "az": "Susi Vilkasi(desert). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Susi Vilkasi(desert). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Susi Vilkasi(desert). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "pambiqli-cubuq-1-x-24-100-ed",
    "code": "1053",
    "price": 0.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/c1e48794-9659-4218-b70f-faba21561406/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pambıqlı Çubuq 1 X 24 100 Əd",
      "ru": "Ватные палочки 1 X 24 100 шт.",
      "en": "Cotton Swabs 1 X 24 100 pcs"
    },
    "description": {
      "az": "Pambıqlı Çubuq 1 X 24 100 Əd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Ватные палочки 1 X 24 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cotton Swabs 1 X 24 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pambiqli-cubuq-1-x-12-200-ed",
    "code": "1054",
    "price": 0.75,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "200 ədədlik paket",
      "ru": "упаковка 200 шт.",
      "en": "pack of 200 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/26184361-2ca7-47c8-b828-7aa3743bf85a/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pambıqlı Çubuq 1 X 12 200 Əd",
      "ru": "Ватные палочки 1 X 12 200 шт.",
      "en": "Cotton Swabs 1 X 12 200 pcs"
    },
    "description": {
      "az": "Pambıqlı Çubuq 1 X 12 200 Əd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Ватные палочки 1 X 12 200 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cotton Swabs 1 X 12 200 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "200 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "sar-basligi-ag-reng",
    "code": "1055",
    "price": 1.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/24dd382f-00e3-4a9a-9204-5a3850df535a/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Şar başlığı ağ rəng",
      "ru": "Розетка (насадка) для воздушного шара бел.",
      "en": "Balloon Cup Head White"
    },
    "description": {
      "az": "Şar başlığı ağ rəng. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Розетка (насадка) для воздушного шара бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Cup Head White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "sar-jumbo-basliq-seffaf",
    "code": "1056",
    "price": 2.5,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/92fa1d86-b6f7-4865-a113-1614c423ef9c/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Şar jumbo başlıq şəffaf",
      "ru": "Şar jumbo başlıq прозрачн.",
      "en": "Şar jumbo başlıq Clear"
    },
    "description": {
      "az": "Şar jumbo başlıq şəffaf. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Şar jumbo başlıq прозрачн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Şar jumbo başlıq Clear. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "sar-cubugu-jumbo-seffaf",
    "code": "1057",
    "price": 3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/106a830b-80a2-4caf-9d77-6a0ab63e0b94/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Şar çubuğu jumbo şəffaf",
      "ru": "Палочка-держатель для шара jumbo прозрачн.",
      "en": "Balloon Stick jumbo Clear"
    },
    "description": {
      "az": "Şar çubuğu jumbo şəffaf. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара jumbo прозрачн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick jumbo Clear. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "lolipop-ag-100-mm-50-ed",
    "code": "1058",
    "price": 0.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Lolipop ağ 100 mm 50 əd.",
      "ru": "Палочка для леденцов (лолипоп) бел. 100 мм 50 шт.",
      "en": "Lollipop Stick White 100 mm 50 pcs"
    },
    "description": {
      "az": "Lolipop ağ 100 mm 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка для леденцов (лолипоп) бел. 100 мм 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lollipop Stick White 100 mm 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "sar-cubugu-jumbo-rengli",
    "code": "1059",
    "price": 3.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar çubuğu jumbo rəngli",
      "ru": "Палочка-держатель для шара jumbo цветн.",
      "en": "Balloon Stick jumbo Assorted Color"
    },
    "description": {
      "az": "Şar çubuğu jumbo rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара jumbo цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick jumbo Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "lolipop-ag-200-mm-50-ed",
    "code": "1060",
    "price": 1.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "200 ədədlik paket",
      "ru": "упаковка 200 шт.",
      "en": "pack of 200 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Lolipop ağ 200 mm 50 əd.",
      "ru": "Палочка для леденцов (лолипоп) бел. 200 мм 50 шт.",
      "en": "Lollipop Stick White 200 mm 50 pcs"
    },
    "description": {
      "az": "Lolipop ağ 200 mm 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка для леденцов (лолипоп) бел. 200 мм 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lollipop Stick White 200 mm 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "200 ədəd"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "sar-cubugu-ag-reng",
    "code": "1061",
    "price": 3.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar çubuğu ağ rəng",
      "ru": "Палочка-держатель для шара бел.",
      "en": "Balloon Stick White"
    },
    "description": {
      "az": "Şar çubuğu ağ rəng. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "sar-cubugu-jumbo-rengli-2",
    "code": "1062",
    "price": 2.5,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/535bbdbf-0715-4c03-a9d5-b7fd621a4953/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Şar çubuğu jumbo rəngli",
      "ru": "Палочка-держатель для шара jumbo цветн.",
      "en": "Balloon Stick jumbo Assorted Color"
    },
    "description": {
      "az": "Şar çubuğu jumbo rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара jumbo цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick jumbo Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "basliq-rengli",
    "code": "1063",
    "price": 1.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/39a6569e-dd3a-4aaa-a668-ca248bc4bc7c/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Başlıq rəngli",
      "ru": "Цветная насадка для шара",
      "en": "Colored Balloon Cup"
    },
    "description": {
      "az": "Başlıq rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Цветная насадка для шара. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Colored Balloon Cup. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "qida-streci-30-sm-x240-qutusuz",
    "code": "1064",
    "price": 5.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/884fdb3d-8097-4713-a723-a66f8ec0611a/original.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qida Streçi 30 SM X240 Qutusuz",
      "ru": "Пищевая стретч-пленка 30 см X240 без коробки",
      "en": "Food Cling Stretch Film 30 cm X240 Roll Only"
    },
    "description": {
      "az": "Qida Streçi 30 SM X240 Qutusuz. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Пищевая стретч-пленка 30 см X240 без коробки. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Food Cling Stretch Film 30 cm X240 Roll Only. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "qida-streci-45-sm-x-250-m",
    "code": "1065",
    "price": 8.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/10b53f72-362c-422b-925d-333826abc9bf/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qida Streçi 45 SM X 250 M",
      "ru": "Пищевая стретч-пленка 45 см X 250 M",
      "en": "Food Cling Stretch Film 45 cm X 250 M"
    },
    "description": {
      "az": "Qida Streçi 45 SM X 250 M. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Пищевая стретч-пленка 45 см X 250 M. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Food Cling Stretch Film 45 cm X 250 M. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "qida-streci-30-sm-x-240-m",
    "code": "1066",
    "price": 5.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/73030ccb-cb24-4e0b-b51f-79eabc41a0b5/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qida Streçi 30 SM X 240 M",
      "ru": "Пищевая стретч-пленка 30 см X 240 M",
      "en": "Food Cling Stretch Film 30 cm X 240 M"
    },
    "description": {
      "az": "Qida Streçi 30 SM X 240 M. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Пищевая стретч-пленка 30 см X 240 M. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Food Cling Stretch Film 30 cm X 240 M. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "qida-streci-45-sm-x-70-m",
    "code": "1067",
    "price": 4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/9f252f88-e9cd-48b8-a1dc-963c3950f041/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qida Streçi 45 SM X 70 M",
      "ru": "Пищевая стретч-пленка 45 см X 70 M",
      "en": "Food Cling Stretch Film 45 cm X 70 M"
    },
    "description": {
      "az": "Qida Streçi 45 SM X 70 M. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Пищевая стретч-пленка 45 см X 70 M. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Food Cling Stretch Film 45 cm X 70 M. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "jelatin-paket-25-35-4",
    "code": "1068",
    "price": 0.05,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "https://cdn.clopos.com/sunpak/cc3e73f1-8f09-4136-a0c0-d96cf3b51d65/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Jelatin paket 25 *35+4",
      "ru": "Прозрачный полипропиленовый пакет 25 *35+4",
      "en": "Clear Poly Pouch 25 *35+4"
    },
    "description": {
      "az": "Jelatin paket 25 *35+4. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 25 *35+4. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 25 *35+4. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "bicaq-qara-100lu",
    "code": "1069",
    "price": 3.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/46648850-f4bd-45c0-80b0-5e6977728aaf/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Bıçaq Qara 100LU",
      "ru": "Одноразовый нож черн. 100 шт.",
      "en": "Disposable Knife Black 100 pcs"
    },
    "description": {
      "az": "Bıçaq Qara 100LU. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовый нож черн. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Knife Black 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "qasiq-bio-qara",
    "code": "1070",
    "price": 3.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/23b83743-e38b-4c3b-b0db-f18023e8859f/original.png",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qaşıq bio qara",
      "ru": "Одноразовая ложка bio черн.",
      "en": "Disposable Spoon bio Black"
    },
    "description": {
      "az": "Qaşıq bio qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая ложка bio черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Spoon bio Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "qasiq-qara-kristal",
    "code": "1071",
    "price": 3.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/5707ff05-1663-48d5-871c-64dd10ac9526/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Qaşıq qara kristal",
      "ru": "Одноразовая ложка черн. кристалл",
      "en": "Disposable Spoon Black Crystal"
    },
    "description": {
      "az": "Qaşıq qara kristal. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая ложка черн. кристалл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Spoon Black Crystal. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-bio-krem-100lu",
    "code": "1072",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/0a325782-c464-45b6-97c9-b93ace3b1c7d/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Vilka bio krem 100lu",
      "ru": "Одноразовая вилка bio кремов. 100 шт.",
      "en": "Disposable Fork bio Cream 100 pcs"
    },
    "description": {
      "az": "Vilka bio krem 100lu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая вилка bio кремов. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Fork bio Cream 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-mavi-10-deneli-300-paket",
    "code": "1073",
    "price": 0.65,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/fb2f7f44-c4b5-4cdc-927d-c461832bb3ae/original.png",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Vilka mavi 10 denelı 300 paket",
      "ru": "Одноразовая вилка голуб. 10 denelı 300 paket",
      "en": "Disposable Fork Blue 10 denelı 300 paket"
    },
    "description": {
      "az": "Vilka mavi 10 denelı 300 paket. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая вилка голуб. 10 denelı 300 paket. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Fork Blue 10 denelı 300 paket. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-pembe-10lu-300-paket",
    "code": "1074",
    "price": 0.65,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Vilka Pembe 10lu 300 Paket",
      "ru": "Одноразовая вилка розов. 10lu 300 Paket",
      "en": "Disposable Fork Pink 10lu 300 Paket"
    },
    "description": {
      "az": "Vilka Pembe 10lu 300 Paket. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая вилка розов. 10lu 300 Paket. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Fork Pink 10lu 300 Paket. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-qara-kristal",
    "code": "1075",
    "price": 3.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/3511ab4a-4040-4309-93d3-20a0b3da78f8/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Vilka qara kristal",
      "ru": "Одноразовая вилка черн. кристалл",
      "en": "Disposable Fork Black Crystal"
    },
    "description": {
      "az": "Vilka qara kristal. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая вилка черн. кристалл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Fork Black Crystal. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "stekan-qulpu-qara-100-ed",
    "code": "1076",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "https://cdn.clopos.com/sunpak/0c93386a-84c3-451e-954b-2408b26c9392/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Stəkan qulpu qara 100 əd.",
      "ru": "Держатель с ручкой для стакана черн. 100 шт.",
      "en": "Cup Handle Cup Holder Tray Black 100 pcs"
    },
    "description": {
      "az": "Stəkan qulpu qara 100 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Держатель с ручкой для стакана черн. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Handle Cup Holder Tray Black 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "tort-stoykasi",
    "code": "1077",
    "price": 1.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "dessert-trays",
    "imageUrl": "/images/products/lunch-box-set-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Tort Stoykası",
      "ru": "Подставка-стойка для торта",
      "en": "Cake Display Stand"
    },
    "description": {
      "az": "Tort Stoykası. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Подставка-стойка для торта. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cake Display Stand. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qənnadı qida plastik / stend",
      "ru": "Кондитерский пищевой пластик",
      "en": "Food-grade pastry display"
    }
  },
  {
    "id": "tort-qabi-yumru",
    "code": "1079",
    "price": 0.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "dessert-trays",
    "imageUrl": "https://cdn.clopos.com/sunpak/ce0024a5-f083-4529-b4e2-077f54592a5a/original.png",
    "illustration": "pizza-box",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Tort Qabi Yumru",
      "ru": "Tort Qabi Yumru",
      "en": "Tort Qabi Yumru"
    },
    "description": {
      "az": "Tort Qabi Yumru. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Tort Qabi Yumru. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Tort Qabi Yumru. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qənnadı qida plastik / stend",
      "ru": "Кондитерский пищевой пластик",
      "en": "Food-grade pastry display"
    }
  },
  {
    "id": "stekan-fuje-rengli-yasil-500-ml",
    "code": "1080",
    "price": 0.48,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "cocktail-cups",
    "subcategory": "fuje-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Stəkan fuje rəngli (yaşıl) 500 ml",
      "ru": "Стакан Фуже (Фуже) цветн. (зелен.) 500 мл",
      "en": "Fuje Tumbler Cup Assorted Color (Green) 500 ml"
    },
    "description": {
      "az": "Stəkan fuje rəngli (yaşıl) 500 ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Стакан Фуже (Фуже) цветн. (зелен.) 500 мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Fuje Tumbler Cup Assorted Color (Green) 500 ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida plastik (Fuje seriyası)",
      "ru": "Пищевой пластик (серия Fuje)",
      "en": "Food-grade plastic (Fuje series)"
    }
  },
  {
    "id": "pambiqli-cubugu-salafan-100lu-24",
    "code": "1081",
    "price": 0.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Pambiqli çubuğu salafan 100lu 24",
      "ru": "Pambiqli çubuğu salafan 100 шт. 24",
      "en": "Pambiqli çubuğu salafan 100 pcs 24"
    },
    "description": {
      "az": "Pambiqli çubuğu salafan 100lu 24. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Pambiqli çubuğu salafan 100 шт. 24. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Pambiqli çubuğu salafan 100 pcs 24. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "vilka-limon-8-cm",
    "code": "1082",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/65965952-2f92-492d-b133-dee44c00f507/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Vilka limon 8.cm",
      "ru": "Мини-вилка для лимона и канапе 8.cm",
      "en": "Lemon & Canape Mini Fork 8.cm"
    },
    "description": {
      "az": "Vilka limon 8.cm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Мини-вилка для лимона и канапе 8.cm. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lemon & Canape Mini Fork 8.cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-limon-10-cm",
    "code": "1083",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "https://cdn.clopos.com/sunpak/7e405368-209a-41f9-833a-e1d48be0a114/original.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Vilka limon 10 cm",
      "ru": "Мини-вилка для лимона и канапе 10 cm",
      "en": "Lemon & Canape Mini Fork 10 cm"
    },
    "description": {
      "az": "Vilka limon 10 cm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Мини-вилка для лимона и канапе 10 cm. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lemon & Canape Mini Fork 10 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "dekor-spilka-2-5cm-50pc-opp",
    "code": "1084",
    "price": 1.65,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Dekor Spilka 2.5cm 50pc/opp",
      "ru": "Декоративная бамбуковая шпилька 2.5cm 50pc/opp",
      "en": "Bamboo Food Pick 2.5cm 50pc/opp"
    },
    "description": {
      "az": "Dekor Spilka 2.5cm 50pc/opp. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Декоративная бамбуковая шпилька 2.5cm 50pc/opp. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo Food Pick 2.5cm 50pc/opp. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "dekor-spilka-3-5cm-50pc-opp",
    "code": "1085",
    "price": 1.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/5eafed6b-591a-4234-8dc1-c2c6072e9fb2/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Dekor Spilka 3.5cm 50pc/opp",
      "ru": "Декоративная бамбуковая шпилька 3.5cm 50pc/opp",
      "en": "Bamboo Food Pick 3.5cm 50pc/opp"
    },
    "description": {
      "az": "Dekor Spilka 3.5cm 50pc/opp. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Декоративная бамбуковая шпилька 3.5cm 50pc/opp. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo Food Pick 3.5cm 50pc/opp. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "kofe-cubugu-140-250pc-opp",
    "code": "1086",
    "price": 3.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/ae45f008-e58b-439e-86e0-2675f8a10d19/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Kofe çubuğu 140 250pc/opp",
      "ru": "Деревянный размешиватель кофе 140 250pc/opp",
      "en": "Wooden Coffee Stirrer 140 250pc/opp"
    },
    "description": {
      "az": "Kofe çubuğu 140 250pc/opp. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Деревянный размешиватель кофе 140 250pc/opp. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Wooden Coffee Stirrer 140 250pc/opp. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "xrom-makkas-14",
    "code": "1087",
    "price": 1.55,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/dc365fcc-fe80-4d8c-8286-fc684ce82e76/original.png",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Xrom Makkaş 14\"",
      "ru": "Хромированные щипцы 14\"",
      "en": "Chrome Serving Tongs 14\""
    },
    "description": {
      "az": "Xrom Makkaş 14\". SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Хромированные щипцы 14\". Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Chrome Serving Tongs 14\". Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "susi-cubugu-210-cm-50eded",
    "code": "1088",
    "price": 1.83,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/7f03a556-4479-420c-9bea-8073afeba741/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Suşi çubuğu 210 cm 50ədəd",
      "ru": "Палочки для суши 210 cm 50шт.",
      "en": "Sushi Chopsticks 210 cm 50pcs"
    },
    "description": {
      "az": "Suşi çubuğu 210 cm 50ədəd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочки для суши 210 cm 50шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Sushi Chopsticks 210 cm 50pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pipet-karton-6-197-rengli-100-lu",
    "code": "1089",
    "price": 2.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/8f29aa42-7f93-4489-a4e8-5348e920737c/original.png",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton 6*197 rəngli 100 lu",
      "ru": "Бумажная (картонная) трубочка 6*197 цветн. 100 шт.",
      "en": "Eco Paper Straw 6*197 Assorted Color 100 pcs"
    },
    "description": {
      "az": "Pipet karton 6*197 rəngli 100 lu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка 6*197 цветн. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw 6*197 Assorted Color 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-rengli-8-197-100-lu",
    "code": "1090",
    "price": 2.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/b9a6f6ee-4250-40e0-a6aa-d722f4621b37/original.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton rəngli 8*197 (100-lü)",
      "ru": "Бумажная (картонная) трубочка цветн. 8*197 (100 шт.)",
      "en": "Eco Paper Straw Assorted Color 8*197 (100 pcs)"
    },
    "description": {
      "az": "Pipet karton rəngli 8*197 (100-lü). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка цветн. 8*197 (100 шт.). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw Assorted Color 8*197 (100 pcs). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "latex-bulasiq-elcek-l",
    "code": "1091",
    "price": 0.75,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/30f0b92b-cf65-4364-9ca3-26ec4a5de6b4/original.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Latex bulaşıq əlcək l",
      "ru": "Латексные хозяйственные перчатки l",
      "en": "Latex Utility Gloves l"
    },
    "description": {
      "az": "Latex bulaşıq əlcək l. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Латексные хозяйственные перчатки l. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Latex Utility Gloves l. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "latex-bulasiq-elcek-qalin",
    "code": "1092",
    "price": 0.95,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/c12746f2-6d7e-4a0b-b6e5-a836aa0eedb9/original.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Latex bulaşıq əlcək qalın",
      "ru": "Латексные хозяйственные перчатки плотн.",
      "en": "Latex Utility Gloves Heavy-Duty"
    },
    "description": {
      "az": "Latex bulaşıq əlcək qalın. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Латексные хозяйственные перчатки плотн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Latex Utility Gloves Heavy-Duty. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "latex-bulasiq-elcek-mexli",
    "code": "1093",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/8662de1b-6068-4dc8-996f-f8112dc1f62e/original.png",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Latex bulaşıq əlcək mexli",
      "ru": "Латексные хозяйственные перчатки mexli",
      "en": "Latex Utility Gloves mexli"
    },
    "description": {
      "az": "Latex bulaşıq əlcək mexli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Латексные хозяйственные перчатки mexli. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Latex Utility Gloves mexli. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "kas-stretch-film-40cm-500-m",
    "code": "1094",
    "price": 14.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/652df2ed-3444-421e-b26d-582e889357b9/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "KAS Stretch Fılm 40cm*500 M",
      "ru": "KAS Stretch Fılm 40cm*500 M",
      "en": "KAS Stretch Fılm 40cm*500 M"
    },
    "description": {
      "az": "KAS Stretch Fılm 40cm*500 M. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "KAS Stretch Fılm 40cm*500 M. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "KAS Stretch Fılm 40cm*500 M. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "pvc-stretch-film-30cm-20m-ekonom",
    "code": "1095",
    "price": 1.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "https://cdn.clopos.com/sunpak/6ccf6b80-8383-4fbb-9909-47f0fb4e6a57/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "PVC Stretch Fılm 30cm*20m Ekonom",
      "ru": "PVC Stretch Fılm 30cm*20m Ekonom",
      "en": "PVC Stretch Fılm 30cm*20m Ekonom"
    },
    "description": {
      "az": "PVC Stretch Fılm 30cm*20m Ekonom. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "PVC Stretch Fılm 30cm*20m Ekonom. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "PVC Stretch Fılm 30cm*20m Ekonom. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "qelyan-falqasi-12cm",
    "code": "1096",
    "price": 1.24,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qəlyan falqası 12cm",
      "ru": "Фольга для кальяна 12cm",
      "en": "Pre-Cut Foil Sheets 12cm"
    },
    "description": {
      "az": "Qəlyan falqası 12cm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Фольга для кальяна 12cm. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Pre-Cut Foil Sheets 12cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "zipper-bag-16-6-17-8",
    "code": "1097",
    "price": 1.78,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "https://cdn.clopos.com/sunpak/f2aa0b79-503e-40df-9102-d1dbe605ee57/original.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Zıpper Bag 16.6*17.8",
      "ru": "Zıpper Bag 16.6*17.8",
      "en": "Zıpper Bag 16.6*17.8"
    },
    "description": {
      "az": "Zıpper Bag 16.6*17.8. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Zıpper Bag 16.6*17.8. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Zıpper Bag 16.6*17.8. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "zipper-bag-18-20",
    "code": "1098",
    "price": 1.82,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Zıpper Bag 18*20",
      "ru": "Zıpper Bag 18*20",
      "en": "Zıpper Bag 18*20"
    },
    "description": {
      "az": "Zıpper Bag 18*20. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Zıpper Bag 18*20. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Zıpper Bag 18*20. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "zipper-bag-23-5-30-4",
    "code": "1099",
    "price": 1.94,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "https://cdn.clopos.com/sunpak/980a1f2f-4886-4edd-9e1f-d8a3be83634a/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Zıpper Bag 23.5*30.4",
      "ru": "Zıpper Bag 23.5*30.4",
      "en": "Zıpper Bag 23.5*30.4"
    },
    "description": {
      "az": "Zıpper Bag 23.5*30.4. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Zıpper Bag 23.5*30.4. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Zıpper Bag 23.5*30.4. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "zipper-bag-27-6-27-94",
    "code": "1100",
    "price": 2.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "https://cdn.clopos.com/sunpak/cd846087-e179-4b4f-94ec-43c367a3318e/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Zıpper Bag 27.6*27.94",
      "ru": "Zıpper Bag 27.6*27.94",
      "en": "Zıpper Bag 27.6*27.94"
    },
    "description": {
      "az": "Zıpper Bag 27.6*27.94. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Zıpper Bag 27.6*27.94. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Zıpper Bag 27.6*27.94. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "sun-pak-kagizli-kurdan",
    "code": "1101",
    "price": 0.95,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/06139d7f-6716-438a-8eb8-7ce41aa31493/original.png",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Sun pak kağızlı kürdan",
      "ru": "Зубочистки SUNPAK в бумажной обертке",
      "en": "SUNPAK Wrapped Toothpicks"
    },
    "description": {
      "az": "Sun pak kağızlı kürdan. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Зубочистки SUNPAK в бумажной обертке. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "SUNPAK Wrapped Toothpicks. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "pizza-qutular-ozel-loqo",
    "code": "1102",
    "price": 0.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/hero-pizza-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pizza qutular özəl loqo",
      "ru": "Коробка для пиццы с логотипом",
      "en": "Custom Branded Pizza Box"
    },
    "description": {
      "az": "Pizza qutular özəl loqo. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы с логотипом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Custom Branded Pizza Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "set-qasiq-250-eded",
    "code": "1103",
    "price": 0.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "250 ədədlik paket",
      "ru": "упаковка 250 шт.",
      "en": "pack of 250 pcs"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Set qaşıq 250 ədəd",
      "ru": "Set Одноразовая ложка 250 шт.",
      "en": "Set Disposable Spoon 250 pcs"
    },
    "description": {
      "az": "Set qaşıq 250 ədəd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Set Одноразовая ложка 250 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Set Disposable Spoon 250 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "250 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "kas-strec-qutuda",
    "code": "1104",
    "price": 13.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "/images/products/pizza-parchment-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "title": {
      "az": "KAS Streç Qutuda",
      "ru": "Стретч-пленка KAS в коробке",
      "en": "KAS Stretch Film Boxed"
    },
    "description": {
      "az": "KAS Streç Qutuda. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Стретч-пленка KAS в коробке. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "KAS Stretch Film Boxed. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "karton-stekan-16-oz",
    "code": "1105",
    "price": 0.21,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Karton stəkan 16 oz",
      "ru": "Бумажный стакан 16 oz",
      "en": "Paper Cup 16 oz"
    },
    "description": {
      "az": "Karton stəkan 16 oz. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумажный стакан 16 oz. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Paper Cup 16 oz. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "pipet-karton-ag-kagizli-8-197",
    "code": "1106",
    "price": 4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/d2ec5630-ca89-4c42-acbe-4764333c8bbd/original.png",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet karton ağ kağızlı 8 *197",
      "ru": "Бумажная (картонная) трубочка бел. в бумажной обертке 8 *197",
      "en": "Eco Paper Straw White Paper-Wrapped 8 *197"
    },
    "description": {
      "az": "Pipet karton ağ kağızlı 8 *197. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка бел. в бумажной обертке 8 *197. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw White Paper-Wrapped 8 *197. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pizza-italyan-36-sm",
    "code": "1107",
    "price": 0.47,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "https://cdn.clopos.com/sunpak/29089e7c-b66a-4df4-b3e8-f0d8d43dc791/original.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pizza italyan 36 sm",
      "ru": "Коробка для пиццы italyan 36 см",
      "en": "Pizza italyan 36 cm"
    },
    "description": {
      "az": "Pizza italyan 36 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы italyan 36 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Pizza italyan 36 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "jelatin-paket-20-30-4",
    "code": "1108",
    "price": 0.04,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "https://cdn.clopos.com/sunpak/fbc51bc3-9ac0-40aa-b59c-3be49a9ff170/original.png",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Jelatin paket 20*30+4",
      "ru": "Прозрачный полипропиленовый пакет 20*30+4",
      "en": "Clear Poly Pouch 20*30+4"
    },
    "description": {
      "az": "Jelatin paket 20*30+4. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 20*30+4. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 20*30+4. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "burger-qabi-sekilli",
    "code": "1109",
    "price": 0.21,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "https://cdn.clopos.com/sunpak/12f88f02-dcd6-467a-9d5d-1936086c0802/original.png",
    "illustration": "burger-box",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Burger qabı şəkilli",
      "ru": "Коробка для бургера с принтом",
      "en": "Printed Burger Box"
    },
    "description": {
      "az": "Burger qabı şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для бургера с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Printed Burger Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "250-300 qr/m² qida kartonu",
      "ru": "250-300 г/м² пищевой картон",
      "en": "250-300 gsm food paperboard"
    }
  },
  {
    "id": "lunch-box-set-qabi-20-32",
    "code": "1110",
    "price": 0.68,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/lunch-box-set-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Lunch Box Set Qabı 20*32",
      "ru": "Ланч-бокс (комбо-коробка) 20*32",
      "en": "Lunch Box Combo Pack 20*32"
    },
    "description": {
      "az": "Lunch Box Set Qabı 20*32. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Ланч-бокс (комбо-коробка) 20*32. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lunch Box Combo Pack 20*32. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "cake-box-yandan-acilan",
    "code": "1112",
    "price": 0.55,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "https://cdn.clopos.com/sunpak/4169f73f-73a9-47a6-b340-fc6960858072/original.png",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Cake box (yandan açılan)",
      "ru": "Коробка для торта (с боковым открытием)",
      "en": "Side-Opening Side-Opening Cake Box"
    },
    "description": {
      "az": "Cake box (yandan açılan). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для торта (с боковым открытием). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Side-Opening Side-Opening Cake Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "adana-cop-15-sm",
    "code": "1113",
    "price": 0.41,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "https://cdn.clopos.com/sunpak/62a0d476-6a2e-4af3-8c9d-ca34e5a53732/original.png",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Adana Çöp 15 SM",
      "ru": "Шпажка для адана-кебаба 15 см",
      "en": "Adana Kebab Skewer 15 cm"
    },
    "description": {
      "az": "Adana Çöp 15 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Шпажка для адана-кебаба 15 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Adana Kebab Skewer 15 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pipet-opp-salafan-ag-6-240",
    "code": "1114",
    "price": 5.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "https://cdn.clopos.com/sunpak/6fec7b09-2e43-4000-941a-06754a292a0d/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Pipet opp salafan ağ 6*240",
      "ru": "Трубочка в OPP-упаковке бел. 6*240",
      "en": "OPP Wrapped Straw White 6*240"
    },
    "description": {
      "az": "Pipet opp salafan ağ 6*240. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в OPP-упаковке бел. 6*240. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "OPP Wrapped Straw White 6*240. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "16-oz-qapaq-avro",
    "code": "1116",
    "price": 0.05,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "16 oz qapaq avro",
      "ru": "16 oz Крышка евро",
      "en": "16 oz Lid avro"
    },
    "description": {
      "az": "16 oz qapaq avro. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "16 oz Крышка евро. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "16 oz Lid avro. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Sızdırmaz qida plastik qapaq",
      "ru": "Герметичный пищевой пластик",
      "en": "Leak-proof food-grade plastic"
    }
  },
  {
    "id": "stekan-pet-400-ml",
    "code": "1118",
    "price": 0.18,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cocktail-cups",
    "subcategory": "pet-cups",
    "imageUrl": "https://cdn.clopos.com/sunpak/442b8be9-b1ae-4b7f-899c-89d9bec0db46/original.png",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "featuredBadge": {
      "az": "Anbarda",
      "ru": "В наличии",
      "en": "In Stock"
    },
    "title": {
      "az": "Stəkan pet 400 ml",
      "ru": "Прозрачный ПЭТ стакан 400 мл",
      "en": "Clear PET Cup 400 ml"
    },
    "description": {
      "az": "Stəkan pet 400 ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Прозрачный ПЭТ стакан 400 мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Clear PET Cup 400 ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% şəffaf qida PET plastik",
      "ru": "100% прозрачный пищевой ПЭТ",
      "en": "100% crystal-clear food-grade PET"
    }
  },
  {
    "id": "stekan-karton-ingilis-10-oz",
    "code": "1120",
    "price": 0.06,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan karton ingilis 10 oz",
      "ru": "Бумажный стакан английский 10 oz",
      "en": "Paper Cup ingilis 10 oz"
    },
    "description": {
      "az": "Stəkan karton ingilis 10 oz. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумажный стакан английский 10 oz. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Paper Cup ingilis 10 oz. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "kagiz-paket-velginski-12-23-doner",
    "code": "1121",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız paket velginski 12*23 (dönər)",
      "ru": "Упаковочная бумага Вельгинский 12*23 (dönər)",
      "en": "Velginski Wrapping Paper 12*23 (dönər)"
    },
    "description": {
      "az": "Kağız paket velginski 12*23 (dönər). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочная бумага Вельгинский 12*23 (dönər). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Velginski Wrapping Paper 12*23 (dönər). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "logolu-salafan-paket",
    "code": "1122",
    "price": 3.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Logolu salafan paket",
      "ru": "Фирменный пакет с логотипом",
      "en": "Custom Printed Carry Bag"
    },
    "description": {
      "az": "Logolu salafan paket. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Фирменный пакет с логотипом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Custom Printed Carry Bag. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "holder-canta-2-li",
    "code": "1123",
    "price": 0.28,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder Canta 2-li",
      "ru": "Подстаканник (Холдер) Canta 2-li",
      "en": "Cup Holder Tray Canta 2-li"
    },
    "description": {
      "az": "Holder Canta 2-li. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Подстаканник (Холдер) Canta 2-li. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Holder Tray Canta 2-li. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "holder-qulplu-2-li",
    "code": "1124",
    "price": 0.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder Qulplu 2-li",
      "ru": "Держатель с ручкой 2-li",
      "en": "Handled Cup Carrier 2-li"
    },
    "description": {
      "az": "Holder Qulplu 2-li. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Держатель с ручкой 2-li. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Handled Cup Carrier 2-li. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "nagets-box",
    "code": "1125",
    "price": 0.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/nuggets-box-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nagets box",
      "ru": "Коробка для наггетсов",
      "en": "Nuggets Box"
    },
    "description": {
      "az": "Nagets box. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для наггетсов. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nuggets Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "cay-qasigi-ag-reng-100-ed",
    "code": "1126",
    "price": 1.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Çay qaşığı ağ rəng 100 əd.",
      "ru": "Чайная ложка одноразовая бел. 100 шт.",
      "en": "Disposable Teaspoon White 100 pcs"
    },
    "description": {
      "az": "Çay qaşığı ağ rəng 100 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Чайная ложка одноразовая бел. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Teaspoon White 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "pipet-karton-8-197-qara-kagizli",
    "code": "1127",
    "price": 3.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet karton 8*197 qara kağızlı",
      "ru": "Бумажная (картонная) трубочка 8*197 черн. в бумажной обертке",
      "en": "Eco Paper Straw 8*197 Black Paper-Wrapped"
    },
    "description": {
      "az": "Pipet karton 8*197 qara kağızlı. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка 8*197 черн. в бумажной обертке. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw 8*197 Black Paper-Wrapped. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-kagizli-rengli-6-197",
    "code": "1128",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet karton kağızlı rəngli 6*197",
      "ru": "Бумажная трубочка в инд. обертке цветн. 6*197",
      "en": "Paper Straw (Individually Wrapped) Assorted Color 6*197"
    },
    "description": {
      "az": "Pipet karton kağızlı rəngli 6*197. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке цветн. 6*197. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) Assorted Color 6*197. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "pipet-karton-kagizli-10-205-green-50-ed",
    "code": "1129",
    "price": 2.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Pipet karton kağızlı 10*205 green 50 əd.",
      "ru": "Бумажная трубочка в инд. обертке 10*205 green 50 шт.",
      "en": "Paper Straw (Individually Wrapped) 10*205 green 50 pcs"
    },
    "description": {
      "az": "Pipet karton kağızlı 10*205 green 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке 10*205 green 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) 10*205 green 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "qasiq-cay-qirmizi",
    "code": "1130",
    "price": 1.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qaşıq çay qırmızı",
      "ru": "Чайная ложка одноразовая красн.",
      "en": "Disposable Teaspoon Red"
    },
    "description": {
      "az": "Qaşıq çay qırmızı. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Чайная ложка одноразовая красн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Teaspoon Red. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "qasiq-eko-qara",
    "code": "1131",
    "price": 1.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qaşıq EKO Qara",
      "ru": "Одноразовая ложка EKO черн.",
      "en": "Disposable Spoon EKO Black"
    },
    "description": {
      "az": "Qaşıq EKO Qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая ложка EKO черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Spoon EKO Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "qasiq-eko-ag",
    "code": "1132",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qaşıq eko ağ",
      "ru": "Одноразовая ложка eko бел.",
      "en": "Disposable Spoon eko White"
    },
    "description": {
      "az": "Qaşıq eko ağ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая ложка eko бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Spoon eko White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "qasiq-eko-krem",
    "code": "1133",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qaşıq eko krem",
      "ru": "Одноразовая ложка eko кремов.",
      "en": "Disposable Spoon eko Cream"
    },
    "description": {
      "az": "Qaşıq eko krem. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая ложка eko кремов.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Spoon eko Cream. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "vilka-eko-krem",
    "code": "1134",
    "price": 1.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Vilka EKO Krem",
      "ru": "Одноразовая вилка EKO кремов.",
      "en": "Disposable Fork EKO Cream"
    },
    "description": {
      "az": "Vilka EKO Krem. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовая вилка EKO кремов.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Fork EKO Cream. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "opp-salafan-100-lu",
    "code": "1135",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "/images/products/straw-opp-rengli.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Opp salafan 100 lu",
      "ru": "Трубочка в OPP-упаковке 100 шт.",
      "en": "OPP Wrapped Straw 100 pcs"
    },
    "description": {
      "az": "Opp salafan 100 lu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в OPP-упаковке 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "OPP Wrapped Straw 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "sar-cubugu-seffaf",
    "code": "1136",
    "price": 2.5,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar çubuğu şəffaf",
      "ru": "Палочка-держатель для шара прозрачн.",
      "en": "Balloon Stick Clear"
    },
    "description": {
      "az": "Şar çubuğu şəffaf. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара прозрачн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick Clear. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "bicaq-bio-krem",
    "code": "1137",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Bıçaq BIO Krem",
      "ru": "Одноразовый нож BIO кремов.",
      "en": "Disposable Knife BIO Cream"
    },
    "description": {
      "az": "Bıçaq BIO Krem. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Одноразовый нож BIO кремов.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Knife BIO Cream. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "stekan-karton-8-oz-ag-tek-qat",
    "code": "1138",
    "price": 0.04,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan karton 8 oz ağ tək qat",
      "ru": "Бумажный стакан 8 oz бел. однослойный",
      "en": "Paper Cup 8 oz White Single Wall"
    },
    "description": {
      "az": "Stəkan karton 8 oz ağ tək qat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумажный стакан 8 oz бел. однослойный. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Paper Cup 8 oz White Single Wall. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "stekan-qulplu-rengli",
    "code": "1139",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan qulplu rəngli",
      "ru": "Стакан с ручкой цветн.",
      "en": "Handled Cup Assorted Color"
    },
    "description": {
      "az": "Stəkan qulplu rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан с ручкой цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Handled Cup Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "stekan-qulpu-ag",
    "code": "1140",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan Qulpu Ağ",
      "ru": "Держатель с ручкой для стакана бел.",
      "en": "Cup Handle Cup Holder Tray White"
    },
    "description": {
      "az": "Stəkan Qulpu Ağ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Держатель с ручкой для стакана бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Handle Cup Holder Tray White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "sar-basligi-qara",
    "code": "1141",
    "price": 1.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar başlığı qara",
      "ru": "Розетка (насадка) для воздушного шара черн.",
      "en": "Balloon Cup Head Black"
    },
    "description": {
      "az": "Şar başlığı qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Розетка (насадка) для воздушного шара черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Cup Head Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "lolipop-rengli-kicik",
    "code": "1142",
    "price": 0.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Lolipop rəngli kiçik",
      "ru": "Палочка для леденцов (лолипоп) цветн. мал.",
      "en": "Lollipop Stick Assorted Color Small"
    },
    "description": {
      "az": "Lolipop rəngli kiçik. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка для леденцов (лолипоп) цветн. мал.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lollipop Stick Assorted Color Small. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "lolipop-rengli-boyuk",
    "code": "1143",
    "price": 1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Lolipop rəngli böyük",
      "ru": "Палочка для леденцов (лолипоп) цветн. бол.",
      "en": "Lollipop Stick Assorted Color Large"
    },
    "description": {
      "az": "Lolipop rəngli böyük. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка для леденцов (лолипоп) цветн. бол.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lollipop Stick Assorted Color Large. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "cop-sis-35-sm",
    "code": "1144",
    "price": 0.85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çöp Şiş 35 SM",
      "ru": "Бамбуковая шпажка для шашлыка 35 см",
      "en": "Bamboo BBQ Skewer 35 cm"
    },
    "description": {
      "az": "Çöp Şiş 35 SM. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для шашлыка 35 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bamboo BBQ Skewer 35 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pizza-italyan-32-premium-brist",
    "code": "1145",
    "price": 0.92,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/hero-pizza-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pizza İtalyan 32 Premıum BRIST",
      "ru": "Коробка для пиццы Итальянская 32 Premıum BRIST",
      "en": "Italian Cut Pizza Box 32 Premıum BRIST"
    },
    "description": {
      "az": "Pizza İtalyan 32 Premıum BRIST. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы Итальянская 32 Premıum BRIST. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Italian Cut Pizza Box 32 Premıum BRIST. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pipet-karton-8-200-20-eded",
    "code": "1146",
    "price": 0.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "200 ədədlik paket",
      "ru": "упаковка 200 шт.",
      "en": "pack of 200 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Pipet karton 8*200 20 ədəd",
      "ru": "Бумажная (картонная) трубочка 8*200 20 шт.",
      "en": "Eco Paper Straw 8*200 20 pcs"
    },
    "description": {
      "az": "Pipet karton 8*200 20 ədəd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка 8*200 20 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw 8*200 20 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "200 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "nem-salfet-logolu",
    "code": "1147",
    "price": 0.06,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nem salfet logolu",
      "ru": "Nem salfet logolu",
      "en": "Nem salfet logolu"
    },
    "description": {
      "az": "Nem salfet logolu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Nem salfet logolu. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nem salfet logolu. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "dekor-muncuklu-40-ed",
    "code": "1148",
    "price": 1.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Dekor muncuklu 40 əd.",
      "ru": "Декоративная шпажка с бусиной 40 əd.",
      "en": "Beaded Cocktail Pick 40 əd."
    },
    "description": {
      "az": "Dekor muncuklu 40 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Декоративная шпажка с бусиной 40 əd.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Beaded Cocktail Pick 40 əd.. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "fri-qabi-kicik",
    "code": "1149",
    "price": 0.11,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/french-fries-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Fri qabi kiçik",
      "ru": "Fri qabi мал.",
      "en": "Fri qabi Small"
    },
    "description": {
      "az": "Fri qabi kiçik. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Fri qabi мал.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Fri qabi Small. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "canta-tort-20-20",
    "code": "1150",
    "price": 0.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta tort 20&20",
      "ru": "Пакет для торта 20&20",
      "en": "Cake Carry Bag 20&20"
    },
    "description": {
      "az": "Çanta tort 20&20. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Пакет для торта 20&20. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cake Carry Bag 20&20. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "canta-tort-25-25",
    "code": "1151",
    "price": 0.75,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta tort 25&25",
      "ru": "Пакет для торта 25&25",
      "en": "Cake Carry Bag 25&25"
    },
    "description": {
      "az": "Çanta tort 25&25. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Пакет для торта 25&25. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cake Carry Bag 25&25. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "canta-tort-30-30",
    "code": "1152",
    "price": 1.1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta tort 30&30",
      "ru": "Пакет для торта 30&30",
      "en": "Cake Carry Bag 30&30"
    },
    "description": {
      "az": "Çanta tort 30&30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Пакет для торта 30&30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cake Carry Bag 30&30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "kagiz-paket-velginski-8-5-26-lavas",
    "code": "1153",
    "price": 2.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız paket velginski 8.5*26 (lavaş)",
      "ru": "Упаковочная бумага Вельгинский 8.5*26 (lavaş)",
      "en": "Velginski Wrapping Paper 8.5*26 (lavaş)"
    },
    "description": {
      "az": "Kağız paket velginski 8.5*26 (lavaş). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочная бумага Вельгинский 8.5*26 (lavaş). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Velginski Wrapping Paper 8.5*26 (lavaş). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "canta-kraft-20-32-35",
    "code": "1154",
    "price": 0.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta kraft 20*32*35",
      "ru": "Крафт-пакет с ручками 20*32*35",
      "en": "Kraft Paper Bag 20*32*35"
    },
    "description": {
      "az": "Çanta kraft 20*32*35. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с ручками 20*32*35. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Paper Bag 20*32*35. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "stekan-kofe-8-oz-qara",
    "code": "1155",
    "price": 0.21,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan kofe 8 oz qara",
      "ru": "Кофейный стакан 8 oz черн.",
      "en": "Coffee Paper Cup 8 oz Black"
    },
    "description": {
      "az": "Stəkan kofe 8 oz qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Кофейный стакан 8 oz черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Coffee Paper Cup 8 oz Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "stekan-kokteyl-qapaqli-300ml",
    "code": "1157",
    "price": 0.16,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cocktail-cups",
    "subcategory": "pet-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan kokteyl qapaqlı 300ml",
      "ru": "Коктейльный стакан с крышкой 300мл",
      "en": "Lidded Cocktail Cup 300ml"
    },
    "description": {
      "az": "Stəkan kokteyl qapaqlı 300ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коктейльный стакан с крышкой 300мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lidded Cocktail Cup 300ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% şəffaf qida PET plastik",
      "ru": "100% прозрачный пищевой ПЭТ",
      "en": "100% crystal-clear food-grade PET"
    }
  },
  {
    "id": "kagiz-paket-velginski-18-29-sirniyyat",
    "code": "1158",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız paket velginski 18*29 (şirniyyat)",
      "ru": "Упаковочная бумага Вельгинский 18*29 (Бумага для выпечки)",
      "en": "Velginski Wrapping Paper 18*29 (Pastry Paper)"
    },
    "description": {
      "az": "Kağız paket velginski 18*29 (şirniyyat). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочная бумага Вельгинский 18*29 (Бумага для выпечки). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Velginski Wrapping Paper 18*29 (Pastry Paper). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "burger-cubugu-9-sm",
    "code": "1159",
    "price": 0.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Burger çubuğu 9 sm",
      "ru": "Бамбуковая шпажка для бургера 9 см",
      "en": "Burger Bamboo Pick 9 cm"
    },
    "description": {
      "az": "Burger çubuğu 9 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бамбуковая шпажка для бургера 9 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Burger Bamboo Pick 9 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pizza-altligi-perqament-100-lu",
    "code": "1160",
    "price": 6.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/pizza-parchment-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Pizza altligi perqament 100 lu",
      "ru": "Коробка для пиццы altligi perqament 100 шт.",
      "en": "Pizza altligi perqament 100 pcs"
    },
    "description": {
      "az": "Pizza altligi perqament 100 lu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы altligi perqament 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Pizza altligi perqament 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağadavamlı perqament qida kağızı",
      "ru": "Жиростойкая пергаментная бумага",
      "en": "Greaseproof parchment paper"
    }
  },
  {
    "id": "canta-10-26-30-ag",
    "code": "1161",
    "price": 0.24,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta 10*26*30 ağ",
      "ru": "Крафт-пакет 10*26*30 бел.",
      "en": "Carry Bag 10*26*30 White"
    },
    "description": {
      "az": "Çanta 10*26*30 ağ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет 10*26*30 бел.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Carry Bag 10*26*30 White. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "kagiz-paket-velginski-25-42-tendir",
    "code": "1162",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız paket velginski 25*42(təndir)",
      "ru": "Упаковочная бумага Вельгинский 25*42(təndir)",
      "en": "Velginski Wrapping Paper 25*42(təndir)"
    },
    "description": {
      "az": "Kağız paket velginski 25*42(təndir). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочная бумага Вельгинский 25*42(təndir). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Velginski Wrapping Paper 25*42(təndir). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "kagiz-paket-velginski-26-27-zavod",
    "code": "1163",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız paket velginski 26*27 (zavod)",
      "ru": "Упаковочная бумага Вельгинский 26*27 (zavod)",
      "en": "Velginski Wrapping Paper 26*27 (zavod)"
    },
    "description": {
      "az": "Kağız paket velginski 26*27 (zavod). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочная бумага Вельгинский 26*27 (zavod). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Velginski Wrapping Paper 26*27 (zavod). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "qapaq-12-oz-seffaf-fuje",
    "code": "1164",
    "price": 0.06,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qapaq 12 oz şəffaf fuje",
      "ru": "Крышка 12 oz прозрачн. Фуже",
      "en": "Lid 12 oz Clear Fuje"
    },
    "description": {
      "az": "Qapaq 12 oz şəffaf fuje. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Крышка 12 oz прозрачн. Фуже. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Lid 12 oz Clear Fuje. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Sızdırmaz qida plastik qapaq",
      "ru": "Герметичный пищевой пластик",
      "en": "Leak-proof food-grade plastic"
    }
  },
  {
    "id": "nagets-box-14-24-7",
    "code": "1165",
    "price": 0.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/nuggets-box-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nagets box 14*24*7",
      "ru": "Коробка для наггетсов 14*24*7",
      "en": "Nuggets Box 14*24*7"
    },
    "description": {
      "az": "Nagets box 14*24*7. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для наггетсов 14*24*7. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nuggets Box 14*24*7. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "qapaq-kit-12-oz-20-50-ed-qara",
    "code": "1166",
    "price": 0.04,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qapaq Kit 12 Oz(20/50 Əd) Qara",
      "ru": "Крышка для стакана 12 Oz(20/50 шт.) черн.",
      "en": "Cup Lid 12 Oz(20/50 pcs) Black"
    },
    "description": {
      "az": "Qapaq Kit 12 Oz(20/50 Əd) Qara. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Крышка для стакана 12 Oz(20/50 шт.) черн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cup Lid 12 Oz(20/50 pcs) Black. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "Sızdırmaz qida plastik qapaq",
      "ru": "Герметичный пищевой пластик",
      "en": "Leak-proof food-grade plastic"
    }
  },
  {
    "id": "pipet-karton-rengli-kagizli-8-197",
    "code": "1167",
    "price": 2.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet karton rəngli kağızlı 8*197",
      "ru": "Бумажная (картонная) трубочка цветн. в бумажной обертке 8*197",
      "en": "Eco Paper Straw Assorted Color Paper-Wrapped 8*197"
    },
    "description": {
      "az": "Pipet karton rəngli kağızlı 8*197. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка цветн. в бумажной обертке 8*197. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw Assorted Color Paper-Wrapped 8*197. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "canta-kraft-15-26-29",
    "code": "1168",
    "price": 0.25,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta kraft 15*26*29",
      "ru": "Крафт-пакет с ручками 15*26*29",
      "en": "Kraft Paper Bag 15*26*29"
    },
    "description": {
      "az": "Çanta kraft 15*26*29. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с ручками 15*26*29. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Paper Bag 15*26*29. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "doner-kagizi-ekonom-sade",
    "code": "1169",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Dönər kağızı ekonom sadə",
      "ru": "Бумага для донера эконом стандарт",
      "en": "Economy Doner Paper Classic"
    },
    "description": {
      "az": "Dönər kağızı ekonom sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для донера эконом стандарт. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Economy Doner Paper Classic. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "doner-kagizi-ekonom-sekilli",
    "code": "1170",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Dönər kağızı ekonom şəkilli",
      "ru": "Бумага для донера эконом с принтом",
      "en": "Economy Doner Paper Printed"
    },
    "description": {
      "az": "Dönər kağızı ekonom şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для донера эконом с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Economy Doner Paper Printed. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "pipet-jumbo-qara-10-mm",
    "code": "1171",
    "price": 2.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "/images/products/straw-jumbo-qara.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet jumbo qara 10 mm",
      "ru": "Трубочка Джамбо черн. 10 мм",
      "en": "Jumbo Straw Black 10 mm"
    },
    "description": {
      "az": "Pipet jumbo qara 10 mm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Джамбо черн. 10 мм. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Jumbo Straw Black 10 mm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "jelatin-paket-9-30-asqili",
    "code": "1172",
    "price": 0.03,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Jelatin paket 9 *30 asqili",
      "ru": "Прозрачный полипропиленовый пакет 9 *30 asqili",
      "en": "Clear Poly Pouch 9 *30 asqili"
    },
    "description": {
      "az": "Jelatin paket 9 *30 asqili. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 9 *30 asqili. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 9 *30 asqili. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "jelatin-paket-35-45",
    "code": "1173",
    "price": 0.07,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Jelatin paket 35*45",
      "ru": "Прозрачный полипропиленовый пакет 35*45",
      "en": "Clear Poly Pouch 35*45"
    },
    "description": {
      "az": "Jelatin paket 35*45. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 35*45. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 35*45. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "jelatin-paket-25-35",
    "code": "1174",
    "price": 0.05,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Jelatin paket 25*35",
      "ru": "Прозрачный полипропиленовый пакет 25*35",
      "en": "Clear Poly Pouch 25*35"
    },
    "description": {
      "az": "Jelatin paket 25*35. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 25*35. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 25*35. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "cay-qasigi-qara-100-eded",
    "code": "1175",
    "price": 1.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "100 ədədlik paket",
      "ru": "упаковка 100 шт.",
      "en": "pack of 100 pcs"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Çay qaşığı qara 100 ədəd",
      "ru": "Чайная ложка одноразовая черн. 100 шт.",
      "en": "Disposable Teaspoon Black 100 pcs"
    },
    "description": {
      "az": "Çay qaşığı qara 100 ədəd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Чайная ложка одноразовая черн. 100 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Teaspoon Black 100 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "100 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz plastik / Bio",
      "ru": "Пищевой пластик / Bio",
      "en": "Food-grade plastic / Bio"
    }
  },
  {
    "id": "stekan-kokteyl-qapaqli-500-ml-iran",
    "code": "1176",
    "price": 0.19,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "cocktail-cups",
    "subcategory": "pet-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Stəkan kokteyl qapaqlı 500 ml iran",
      "ru": "Коктейльный стакан с крышкой 500 мл Иран",
      "en": "Lidded Cocktail Cup 500 ml iran"
    },
    "description": {
      "az": "Stəkan kokteyl qapaqlı 500 ml iran. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коктейльный стакан с крышкой 500 мл Иран. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lidded Cocktail Cup 500 ml iran. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "100% şəffaf qida PET plastik",
      "ru": "100% прозрачный пищевой ПЭТ",
      "en": "100% crystal-clear food-grade PET"
    }
  },
  {
    "id": "jelatin-paket-40-45",
    "code": "1177",
    "price": 0.08,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Jelatin paket 40*45",
      "ru": "Прозрачный полипропиленовый пакет 40*45",
      "en": "Clear Poly Pouch 40*45"
    },
    "description": {
      "az": "Jelatin paket 40*45. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Прозрачный полипропиленовый пакет 40*45. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Clear Poly Pouch 40*45. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Прозрачный пищевой полипропилен",
      "en": "Clear food-grade poly film"
    }
  },
  {
    "id": "latex-bulasiq-elcek-m",
    "code": "1178",
    "price": 0.75,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Latex bulaşıq əlcək m",
      "ru": "Латексные хозяйственные перчатки m",
      "en": "Latex Utility Gloves m"
    },
    "description": {
      "az": "Latex bulaşıq əlcək m. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Латексные хозяйственные перчатки m. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Latex Utility Gloves m. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "holder-8-oz",
    "code": "1179",
    "price": 0.04,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder 8 OZ",
      "ru": "Подстаканник (Холдер) 8 OZ",
      "en": "Cup Holder Tray 8 OZ"
    },
    "description": {
      "az": "Holder 8 OZ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Подстаканник (Холдер) 8 OZ. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Holder Tray 8 OZ. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "holder-12-oz",
    "code": "1180",
    "price": 0.05,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder 12 OZ",
      "ru": "Подстаканник (Холдер) 12 OZ",
      "en": "Cup Holder Tray 12 OZ"
    },
    "description": {
      "az": "Holder 12 OZ. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Подстаканник (Холдер) 12 OZ. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Holder Tray 12 OZ. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Möhkəm kraft karton / tutacaq",
      "ru": "Плотный картон / держатель",
      "en": "Sturdy paperboard / holder"
    }
  },
  {
    "id": "pipet-karton-kagizli-qara-6-197",
    "code": "1181",
    "price": 2.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet karton kağızlı qara 6*197",
      "ru": "Бумажная трубочка в инд. обертке черн. 6*197",
      "en": "Paper Straw (Individually Wrapped) Black 6*197"
    },
    "description": {
      "az": "Pipet karton kağızlı qara 6*197. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке черн. 6*197. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) Black 6*197. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "qulaq-copu-10-mm",
    "code": "1182",
    "price": 7.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qulaq çöpü 10 mm",
      "ru": "Толстая палочка 10 мм 10 мм",
      "en": "Jumbo Stick 10mm 10 mm"
    },
    "description": {
      "az": "Qulaq çöpü 10 mm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Толстая палочка 10 мм 10 мм. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Jumbo Stick 10mm 10 mm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "qutu-290-290-150",
    "code": "1183",
    "price": 0.53,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qutu 290*290*150",
      "ru": "Картонная коробка 290*290*150",
      "en": "Cardboard Box 290*290*150"
    },
    "description": {
      "az": "Qutu 290*290*150. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка 290*290*150. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cardboard Box 290*290*150. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "one-pack-kicik-qutu",
    "code": "1184",
    "price": 0.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "One pack kiçik qutu",
      "ru": "Картонный бокс Картонный бокс One Pack (мал.)",
      "en": "One pack Small Cardboard Box"
    },
    "description": {
      "az": "One pack kiçik qutu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонный бокс Картонный бокс One Pack (мал.). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "One pack Small Cardboard Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "one-pack-boyuk-qutu",
    "code": "1185",
    "price": 1.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "One pack böyük qutu",
      "ru": "Картонный бокс Картонный бокс One Pack (бол.)",
      "en": "One pack Large Cardboard Box"
    },
    "description": {
      "az": "One pack böyük qutu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонный бокс Картонный бокс One Pack (бол.). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "One pack Large Cardboard Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "canta-kraft-10-26-29",
    "code": "1186",
    "price": 0.24,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta kraft 10*26*29",
      "ru": "Крафт-пакет с ручками 10*26*29",
      "en": "Kraft Paper Bag 10*26*29"
    },
    "description": {
      "az": "Çanta kraft 10*26*29. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с ручками 10*26*29. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Paper Bag 10*26*29. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "pipet-karton-8-197-rengli-20-eded",
    "code": "1187",
    "price": 0.6,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "20 ədədlik paket",
      "ru": "упаковка 20 шт.",
      "en": "pack of 20 pcs"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 20,
    "title": {
      "az": "Pipet karton 8*197 rəngli 20 ədəd",
      "ru": "Бумажная (картонная) трубочка 8*197 цветн. 20 шт.",
      "en": "Eco Paper Straw 8*197 Assorted Color 20 pcs"
    },
    "description": {
      "az": "Pipet karton 8*197 rəngli 20 ədəd. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная (картонная) трубочка 8*197 цветн. 20 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Eco Paper Straw 8*197 Assorted Color 20 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "20 ədəd"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "susi-cubugu-salofan",
    "code": "1188",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Suşi çubuğu salofan",
      "ru": "Палочки для суши salofan",
      "en": "Sushi Chopsticks salofan"
    },
    "description": {
      "az": "Suşi çubuğu salofan. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочки для суши salofan. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Sushi Chopsticks salofan. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "pipet-artistik-rengli-eko",
    "code": "1190",
    "price": 0.78,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "/images/products/straw-artistic-eko.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet artistik rəngli eko",
      "ru": "Трубочка Артистик цветн. eko",
      "en": "Artistic Straw Assorted Color eko"
    },
    "description": {
      "az": "Pipet artistik rəngli eko. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка Артистик цветн. eko. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Artistic Straw Assorted Color eko. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "stekan-fuje-300-ml",
    "code": "1191",
    "price": 0.37,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cocktail-cups",
    "subcategory": "fuje-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan Fuje 300 ML",
      "ru": "Стакан Фуже (Фуже) 300 мл",
      "en": "Fuje Tumbler Cup 300 ML"
    },
    "description": {
      "az": "Stəkan Fuje 300 ML. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Стакан Фуже (Фуже) 300 мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Fuje Tumbler Cup 300 ML. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida plastik (Fuje seriyası)",
      "ru": "Пищевой пластик (серия Fuje)",
      "en": "Food-grade plastic (Fuje series)"
    }
  },
  {
    "id": "pipet-koruklu-qara-sun-ryse",
    "code": "1192",
    "price": 0.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "/images/products/straw-koruklu-sunryse-qara.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet körüklü qara sun ryse",
      "ru": "Трубочка гофрированная с изгибом черн. sun ryse",
      "en": "Bendy Flexible Straw Black sun ryse"
    },
    "description": {
      "az": "Pipet körüklü qara sun ryse. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка гофрированная с изгибом черн. sun ryse. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Bendy Flexible Straw Black sun ryse. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "sar-cubugu-rengli",
    "code": "1193",
    "price": 2.5,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "/images/products/straws-artistic-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar çubuğu rəngli",
      "ru": "Палочка-держатель для шара цветн.",
      "en": "Balloon Stick Assorted Color"
    },
    "description": {
      "az": "Şar çubuğu rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Палочка-держатель для шара цветн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Balloon Stick Assorted Color. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yüksək keyfiyyətli elastik PP",
      "ru": "Эластичный прочный полипропилен",
      "en": "Durable flexible PP plastic"
    }
  },
  {
    "id": "dogal-karton-190-150",
    "code": "1194",
    "price": 0.56,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Dogal karton 190 *150",
      "ru": "Крафт-коробка (Dogal) 190 *150",
      "en": "Dogal Kraft Carton Box 190 *150"
    },
    "description": {
      "az": "Dogal karton 190 *150. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-коробка (Dogal) 190 *150. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Dogal Kraft Carton Box 190 *150. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "stekan-8-oz-kraft-double-wall",
    "code": "1195",
    "price": 0.16,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/double-wall-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan 8 oz kraft double wall",
      "ru": "Стакан 8 oz kraft двухслойный",
      "en": "Cup 8 oz kraft Double Wall"
    },
    "description": {
      "az": "Stəkan 8 oz kraft double wall. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан 8 oz kraft двухслойный. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup 8 oz kraft Double Wall. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "canta-kraft-17-32-33",
    "code": "1196",
    "price": 0.29,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta kraft 17*32*33",
      "ru": "Крафт-пакет с ручками 17*32*33",
      "en": "Kraft Paper Bag 17*32*33"
    },
    "description": {
      "az": "Çanta kraft 17*32*33. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с ручками 17*32*33. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Paper Bag 17*32*33. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "pipet-karton-kagizli-qara-8-230",
    "code": "1197",
    "price": 2.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "straws",
    "subcategory": "paper-straws",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pipet karton kağızlı qara 8*230",
      "ru": "Бумажная трубочка в инд. обертке черн. 8*230",
      "en": "Paper Straw (Individually Wrapped) Black 8*230"
    },
    "description": {
      "az": "Pipet karton kağızlı qara 8*230. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Бумажная трубочка в инд. обертке черн. 8*230. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Paper Straw (Individually Wrapped) Black 8*230. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı ekoloji qida kartonu",
      "ru": "3-слойный пищевой картон",
      "en": "3-ply eco food paper"
    }
  },
  {
    "id": "citiri-nagets-box",
    "code": "1198",
    "price": 0.33,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/nuggets-box-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Citiri nagets box",
      "ru": "Citiri Коробка для наггетсов",
      "en": "Citiri Nuggets Box"
    },
    "description": {
      "az": "Citiri nagets box. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Citiri Коробка для наггетсов. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Citiri Nuggets Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "domestos-0-7-mm",
    "code": "1199",
    "price": 0.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Domestos 0.7 mm",
      "ru": "Domestos 0.7 мм",
      "en": "Domestos 0.7 mm"
    },
    "description": {
      "az": "Domestos 0.7 mm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Domestos 0.7 мм. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Domestos 0.7 mm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "stekan-kokteyl-qapaqli-400-ml",
    "code": "1200",
    "price": 0.18,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cocktail-cups",
    "subcategory": "pet-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan kokteyl qapaqlı 400 ml",
      "ru": "Коктейльный стакан с крышкой 400 мл",
      "en": "Lidded Cocktail Cup 400 ml"
    },
    "description": {
      "az": "Stəkan kokteyl qapaqlı 400 ml. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коктейльный стакан с крышкой 400 мл. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lidded Cocktail Cup 400 ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% şəffaf qida PET plastik",
      "ru": "100% прозрачный пищевой ПЭТ",
      "en": "100% crystal-clear food-grade PET"
    }
  },
  {
    "id": "klok-leziz-n1",
    "code": "1201",
    "price": 3.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Klok ləziz n1",
      "ru": "Упаковочный пакет Ləziz №1",
      "en": "Klok ləziz n1"
    },
    "description": {
      "az": "Klok ləziz n1. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Упаковочный пакет Ləziz №1. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Klok ləziz n1. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "kagiz-lavas-sade",
    "code": "1202",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Kağız lavaş sadə",
      "ru": "Бумага для лаваша",
      "en": "Lavash Wrapping Paper"
    },
    "description": {
      "az": "Kağız lavaş sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для лаваша. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lavash Wrapping Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "opp-salafan-qirmizi",
    "code": "1203",
    "price": 5.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "500 ədədlik paket",
      "ru": "упаковка 500 шт.",
      "en": "pack of 500 pcs"
    },
    "category": "straws",
    "subcategory": "plastic-straws",
    "imageUrl": "/images/products/straw-opp-qirmizi.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Opp salafan qırmızı",
      "ru": "Трубочка в OPP-упаковке красн.",
      "en": "OPP Wrapped Straw Red"
    },
    "description": {
      "az": "Opp salafan qırmızı. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Трубочка в OPP-упаковке красн.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "OPP Wrapped Straw Red. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "500 ədəd"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz polipropilen (PP)",
      "ru": "Пищевой полипропилен (PP)",
      "en": "Food-grade polypropylene (PP)"
    }
  },
  {
    "id": "seker-tozu",
    "code": "1204",
    "price": 0.017,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-lids-white.jpg",
    "illustration": "cup-lids",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şəkər tozu",
      "ru": "Сахар в порционной упаковке",
      "en": "Sugar Sachet"
    },
    "description": {
      "az": "Şəkər tozu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Сахар в порционной упаковке. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Sugar Sachet. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa standart sertifikatlı material",
      "ru": "Сертифицированный HoReCa стандарт",
      "en": "HoReCa certified commercial grade"
    }
  },
  {
    "id": "fri-qabi-boyuk",
    "code": "1205",
    "price": 0.14,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "burger-fries",
    "imageUrl": "/images/products/french-fries-white.jpg",
    "illustration": "fries-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Fri qabı böyük",
      "ru": "Коробочка для картофеля фри (большая)",
      "en": "Large Fries Box"
    },
    "description": {
      "az": "Fri qabı böyük. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробочка для картофеля фри (большая). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Large Fries Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Yağadavamlı qida kartonu",
      "ru": "Жиростойкий пищевой картон",
      "en": "Grease-resistant food cardboard"
    }
  },
  {
    "id": "lavas-sade-sekilli",
    "code": "1206",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Lavaş sadə şəkilli",
      "ru": "Бумага для лаваша с принтом",
      "en": "Lavash Wrapping Paper Printed"
    },
    "description": {
      "az": "Lavaş sadə şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для лаваша с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Lavash Wrapping Paper Printed. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "tendir-sade",
    "code": "1207",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Təndir sadə",
      "ru": "Бумага для тандырного хлеба",
      "en": "Tandoor Bread Paper"
    },
    "description": {
      "az": "Təndir sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для тандырного хлеба. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Tandoor Bread Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "sobsan-bristol-uzluk",
    "code": "1208",
    "price": 1.15,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Sobsan bristol uzluk",
      "ru": "Sobsan bristol uzluk",
      "en": "Sobsan bristol uzluk"
    },
    "description": {
      "az": "Sobsan bristol uzluk. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Sobsan bristol uzluk. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Sobsan bristol uzluk. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "pizza-qutusu-ag-reng-30-sm",
    "code": "1209",
    "price": 0.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/hero-pizza-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pizza qutusu ağ rəng 30 sm",
      "ru": "Коробка для пиццы (белая) 30 см",
      "en": "White Pizza Box 30 cm"
    },
    "description": {
      "az": "Pizza qutusu ağ rəng 30 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы (белая) 30 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "White Pizza Box 30 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "pide-ag-reng",
    "code": "1210",
    "price": 0.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/pide-box-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pide ağ rəng",
      "ru": "Коробка для пиде (белая)",
      "en": "White Pide Box Box"
    },
    "description": {
      "az": "Pide ağ rəng. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиде (белая). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "White Pide Box Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "doner-qisa-sade",
    "code": "1211",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Dönər qısa sadə",
      "ru": "Бумага для донера (короткая)",
      "en": "Short Doner Paper"
    },
    "description": {
      "az": "Dönər qısa sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для донера (короткая). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Short Doner Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "almond-tort-qutusu-boyuk",
    "code": "1212",
    "price": 3.05,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Almond tort qutusu böyük",
      "ru": "Almond Коробка для торта бол.",
      "en": "Almond Side-Opening Cake Box Large"
    },
    "description": {
      "az": "Almond tort qutusu böyük. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Almond Коробка для торта бол.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Almond Side-Opening Cake Box Large. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "pizza-sade-36",
    "code": "1213",
    "price": 0.42,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/hero-pizza-white.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pizza sadə 36",
      "ru": "Коробка для пиццы стандарт 36",
      "en": "Classic Pizza Box 36"
    },
    "description": {
      "az": "Pizza sadə 36. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы стандарт 36. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Classic Pizza Box 36. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "sirniyyat-sade",
    "code": "1214",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Şirniyyat sadə",
      "ru": "Бумага для кондитерских изделий",
      "en": "Pastry Wrapping Paper"
    },
    "description": {
      "az": "Şirniyyat sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для кондитерских изделий. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Pastry Wrapping Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "logolu-canta",
    "code": "1215",
    "price": 0.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Logolu çanta",
      "ru": "Крафт-пакет с логотипом",
      "en": "Custom Printed Kraft Bag"
    },
    "description": {
      "az": "Logolu çanta. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет с логотипом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Custom Printed Kraft Bag. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "90-120 qr/m² kraft qida kağızı",
      "ru": "90-120 г/м² крафт-бумага",
      "en": "90-120 gsm kraft paper"
    }
  },
  {
    "id": "dr-milk-qutu",
    "code": "1216",
    "price": 0.29,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Dr.milk qutu",
      "ru": "Dr.milk Картонная коробка",
      "en": "Dr.milk Cardboard Box"
    },
    "description": {
      "az": "Dr.milk qutu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Dr.milk Картонная коробка. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Dr.milk Cardboard Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "nanosol-kicik-qutu",
    "code": "1217",
    "price": 0.57,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nanosol kiçik qutu",
      "ru": "Картонная коробка Nanosol (мал.)",
      "en": "Nanosol Small Cardboard Box"
    },
    "description": {
      "az": "Nanosol kiçik qutu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка Nanosol (мал.). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nanosol Small Cardboard Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "nanosol-boyuk-qutu",
    "code": "1218",
    "price": 0.64,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nanosol böyük qutu",
      "ru": "Картонная коробка Nanosol (бол.)",
      "en": "Nanosol Large Cardboard Box"
    },
    "description": {
      "az": "Nanosol böyük qutu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка Nanosol (бол.). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nanosol Large Cardboard Box. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "monopak-qutu-strec",
    "code": "1219",
    "price": 0.78,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 rulon üçün",
      "ru": "за 1 рулон",
      "en": "per 1 roll"
    },
    "category": "horeca-accessories",
    "subcategory": "stretch-film",
    "imageUrl": "/images/products/pizza-parchment-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 6,
    "title": {
      "az": "Monopak qutu streç",
      "ru": "Коробка для стретча Monopak",
      "en": "Monopak Cardboard Box streç"
    },
    "description": {
      "az": "Monopak qutu streç. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Коробка для стретча Monopak. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Monopak Cardboard Box streç. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart rulon"
    ],
    "materialInfo": {
      "az": "Elastik qida PVC / PE streç plyonka",
      "ru": "Пищевая ПВХ / PE стретч-пленка",
      "en": "Food-grade PVC / PE cling film"
    }
  },
  {
    "id": "burger-cubuq-18-sm",
    "code": "1220",
    "price": 1.35,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Burger çubuq 18 sm",
      "ru": "Burger çubuq 18 см",
      "en": "Burger çubuq 18 cm"
    },
    "description": {
      "az": "Burger çubuq 18 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Burger çubuq 18 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Burger çubuq 18 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "qamis-dekor-15-sm",
    "code": "1221",
    "price": 1.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "skewers-decor",
    "imageUrl": "/images/products/straw-kagizli.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qamış dekor 15 sm",
      "ru": "Декоративная бамбуковая шпажка 15 см",
      "en": "Decorative Bamboo Pick 15 cm"
    },
    "description": {
      "az": "Qamış dekor 15 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Декоративная бамбуковая шпажка 15 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Decorative Bamboo Pick 15 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% təbii hamarlanmış bambuk ağacı",
      "ru": "100% натуральный шлифованный бамбук",
      "en": "100% natural smooth bamboo"
    }
  },
  {
    "id": "tendir-sade-sekilli",
    "code": "1222",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Təndir sadə şəkilli",
      "ru": "Бумага для тандырного хлеба с принтом",
      "en": "Tandoor Bread Paper Printed"
    },
    "description": {
      "az": "Təndir sadə şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для тандырного хлеба с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Tandoor Bread Paper Printed. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "zavod-corek-sade",
    "code": "1223",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Zavod çörək sadə",
      "ru": "Бумага для хлеба",
      "en": "Loaf Bread Paper"
    },
    "description": {
      "az": "Zavod çörək sadə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для хлеба. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Loaf Bread Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "sirniyyat-sekilli",
    "code": "1224",
    "price": 2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Şirniyyat şəkilli",
      "ru": "Бумага для выпечки с принтом",
      "en": "Pastry Paper Printed"
    },
    "description": {
      "az": "Şirniyyat şəkilli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для выпечки с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Pastry Paper Printed. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "qutu-30-30-20",
    "code": "1225",
    "price": 0.41,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu 30*30*20",
      "ru": "Картонная коробка 30*30*20",
      "en": "Cardboard Box 30*30*20"
    },
    "description": {
      "az": "Qutu 30*30*20. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка 30*30*20. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cardboard Box 30*30*20. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "paxlava-turk",
    "code": "1226",
    "price": 0.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Paxlava türk",
      "ru": "Коробка для пахлавы турецкая",
      "en": "Baklava Box türk"
    },
    "description": {
      "az": "Paxlava türk. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пахлавы турецкая. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Baklava Box türk. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "paxlava-baki",
    "code": "1227",
    "price": 0.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Paxlava bakı",
      "ru": "Коробка для пахлавы бакинская",
      "en": "Baklava Box bakı"
    },
    "description": {
      "az": "Paxlava bakı. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пахлавы бакинская. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Baklava Box bakı. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "stekan-12-oz-ag-ikiqat",
    "code": "1228",
    "price": 0.14,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/double-wall-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan 12 oz ağ ikiqat",
      "ru": "Стакан 12 oz бел. двухслойный",
      "en": "Cup 12 oz White Double Wall"
    },
    "description": {
      "az": "Stəkan 12 oz ağ ikiqat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан 12 oz бел. двухслойный. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup 12 oz White Double Wall. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "qutu-60-50-30",
    "code": "1229",
    "price": 1.45,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qutu 60*50*30",
      "ru": "Картонная коробка 60*50*30",
      "en": "Cardboard Box 60*50*30"
    },
    "description": {
      "az": "Qutu 60*50*30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка 60*50*30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cardboard Box 60*50*30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-605-455-310",
    "code": "1230",
    "price": 1.36,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu 605*455*310",
      "ru": "Картонная коробка 605*455*310",
      "en": "Cardboard Box 605*455*310"
    },
    "description": {
      "az": "Qutu 605*455*310. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка 605*455*310. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cardboard Box 605*455*310. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-290-290-150-2",
    "code": "1231",
    "price": 0.53,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qutu 290*290*150",
      "ru": "Картонная коробка 290*290*150",
      "en": "Cardboard Box 290*290*150"
    },
    "description": {
      "az": "Qutu 290*290*150. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная коробка 290*290*150. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cardboard Box 290*290*150. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "stekan-qara-12-oz-tek-qat",
    "code": "1232",
    "price": 0.07,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/hero-coffee-white.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan qara 12 oz tək qat",
      "ru": "Стакан черн. 12 oz однослойный",
      "en": "Cup Black 12 oz Single Wall"
    },
    "description": {
      "az": "Stəkan qara 12 oz tək qat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан черн. 12 oz однослойный. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cup Black 12 oz Single Wall. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "100% qida kağızı + PE örtük",
      "ru": "100% пищевой картон + PE",
      "en": "100% food paperboard + PE"
    }
  },
  {
    "id": "antifriz-ag-5-qat",
    "code": "1233",
    "price": 1.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Antifriz ağ 5 qat",
      "ru": "Antifriz бел. 5 qat",
      "en": "Antifriz White 5 qat"
    },
    "description": {
      "az": "Antifriz ağ 5 qat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Antifriz бел. 5 qat. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Antifriz White 5 qat. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "dr-milk-380-270-90-tvarok",
    "code": "1234",
    "price": 0.33,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Dr milk 380*270*90 tvarok",
      "ru": "Dr milk 380*270*90 tvarok",
      "en": "Dr milk 380*270*90 tvarok"
    },
    "description": {
      "az": "Dr milk 380*270*90 tvarok. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Dr milk 380*270*90 tvarok. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Dr milk 380*270*90 tvarok. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "pizza-ag-reng-32-sm",
    "code": "1235",
    "price": 0.29,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "pizza-pide",
    "imageUrl": "/images/products/pizza-box-white-color.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Pizza ağ rəng 32 sm",
      "ru": "Коробка для пиццы (белая) 32 см",
      "en": "White Pizza Box 32 cm"
    },
    "description": {
      "az": "Pizza ağ rəng 32 sm. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка для пиццы (белая) 32 см. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "White Pizza Box 32 cm. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "3 qatlı mikroqofro qida kartonu",
      "ru": "3-слойный микрогофрокартон",
      "en": "3-ply food corrugated cardboard"
    }
  },
  {
    "id": "sirniyyat-sulfit-ag-18-24",
    "code": "1236",
    "price": 4.9,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 5,
    "title": {
      "az": "Şirniyyat sulfit ağ (18*24)",
      "ru": "Белая сульфитная бумага для выпечки (18*24)",
      "en": "White Sulfite Pastry Paper (18*24)"
    },
    "description": {
      "az": "Şirniyyat sulfit ağ (18*24). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Белая сульфитная бумага для выпечки (18*24). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "White Sulfite Pastry Paper (18*24). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Yağa və nəmə davamlı qida kağızı",
      "ru": "Жиро- и влагостойкая бумага",
      "en": "Grease & moisture proof paper"
    }
  },
  {
    "id": "260-195-110-dr-milk",
    "code": "1237",
    "price": 0.22,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "260*195*110 dr milk",
      "ru": "260*195*110 dr milk",
      "en": "260*195*110 dr milk"
    },
    "description": {
      "az": "260*195*110 dr milk. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "260*195*110 dr milk. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "260*195*110 dr milk. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "260-205-125-dr-milk",
    "code": "1238",
    "price": 0.24,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "25 ədədlik paket",
      "ru": "упаковка 25 шт.",
      "en": "pack of 25 pcs"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 20,
    "title": {
      "az": "260*205*125 dr milk",
      "ru": "260*205*125 dr milk",
      "en": "260*205*125 dr milk"
    },
    "description": {
      "az": "260*205*125 dr milk. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "260*205*125 dr milk. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "260*205*125 dr milk. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "25 ədəd"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "nanosol-5-qat",
    "code": "1239",
    "price": 1.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Nanosol 5 qat",
      "ru": "Nanosol 5 qat",
      "en": "Nanosol 5 qat"
    },
    "description": {
      "az": "Nanosol 5 qat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Nanosol 5 qat. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Nanosol 5 qat. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "yod-birdefelik-50-ed",
    "code": "1240",
    "price": 1.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "https://cdn.clopos.com/sunpak/b2eaafaf-fe09-4801-a8be-bf64f21afd8c/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "white",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Yod birdəfəlik 50 əd.",
      "ru": "Йодные палочки одноразовые 50 шт.",
      "en": "Disposable Iodine Swabs 50 pcs"
    },
    "description": {
      "az": "Yod birdəfəlik 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Йодные палочки одноразовые 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Disposable Iodine Swabs 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "HoReCa və tədbirlər üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "qutu-plaka-1200-440",
    "code": "1241",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu plaka 1200*440",
      "ru": "Картонная заготовка (плака) 1200*440",
      "en": "Corrugated Sheet Board 1200*440"
    },
    "description": {
      "az": "Qutu plaka 1200*440. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная заготовка (плака) 1200*440. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Corrugated Sheet Board 1200*440. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1200*440 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-plaka-790-400",
    "code": "1242",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu plaka 790*400",
      "ru": "Картонная заготовка (плака) 790*400",
      "en": "Corrugated Sheet Board 790*400"
    },
    "description": {
      "az": "Qutu plaka 790*400. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная заготовка (плака) 790*400. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Corrugated Sheet Board 790*400. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "790*400 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-plaka-670-660",
    "code": "1243",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu plaka 670*660",
      "ru": "Картонная заготовка (плака) 670*660",
      "en": "Corrugated Sheet Board 670*660"
    },
    "description": {
      "az": "Qutu plaka 670*660. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная заготовка (плака) 670*660. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Corrugated Sheet Board 670*660. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "670*660 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-plaka-30-60-45",
    "code": "1244",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu plaka 30*60*45",
      "ru": "Картонная заготовка 30*60*45",
      "en": "Corrugated Box Board 30*60*45"
    },
    "description": {
      "az": "Qutu plaka 30*60*45. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная заготовка 30*60*45. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Corrugated Box Board 30*60*45. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "30*60*45 sm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-plaka-30-65-50",
    "code": "1245",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu plaka 30*65*50",
      "ru": "Картонная заготовка 30*65*50",
      "en": "Corrugated Box Board 30*65*50"
    },
    "description": {
      "az": "Qutu plaka 30*65*50. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Картонная заготовка 30*65*50. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Corrugated Box Board 30*65*50. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "30*65*50 sm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "jelatin-paket-sunpak-40-45",
    "code": "1246",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "jelly-zipper",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Jelatin paket Sunpak 40*45",
      "ru": "Целлофановый пакет Sunpak 40*45",
      "en": "Cellophane Pouch Sunpak 40*45"
    },
    "description": {
      "az": "Jelatin paket Sunpak 40*45. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Целлофановый пакет Sunpak 40*45. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Cellophane Pouch Sunpak 40*45. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "40*45 sm"
    ],
    "materialInfo": {
      "az": "Şəffaf qida polipropilen (OPP/PE)",
      "ru": "Пищевой полипропилен (OPP/PE)",
      "en": "Food-grade polypropylene (OPP/PE)"
    }
  },
  {
    "id": "qutu-660-510-310",
    "code": "1247",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu 660*510*310",
      "ru": "Коробка 660*510*310",
      "en": "Carton Box 660*510*310"
    },
    "description": {
      "az": "Qutu 660*510*310. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка 660*510*310. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Carton Box 660*510*310. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "660*510*310 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "dr-milk-1440-435",
    "code": "1248",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Dr.milk qutu 1440*435",
      "ru": "Коробка Dr.milk 1440*435",
      "en": "Dr.milk Carton 1440*435"
    },
    "description": {
      "az": "Dr.milk qutu 1440*435. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка Dr.milk 1440*435. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Dr.milk Carton 1440*435. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1440*435 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "qutu-45-35-35-elsan",
    "code": "1249",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu 45*35*35 Elsan",
      "ru": "Коробка 45*35*35 Elsan",
      "en": "Elsan Box 45*35*35"
    },
    "description": {
      "az": "Qutu 45*35*35 Elsan. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка 45*35*35 Elsan. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Elsan Box 45*35*35. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "45*35*35 sm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "sar-basligi-rengli",
    "code": "1250",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "balloon-lollipop",
    "imageUrl": "https://cdn.clopos.com/sunpak/39a6569e-dd3a-4aaa-a668-ca248bc4bc7c/original.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Şar başlığı rəngli",
      "ru": "Насадка для шаров цветная",
      "en": "Colored Balloon Cup Holder"
    },
    "description": {
      "az": "Şar başlığı rəngli. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Насадка для шаров цветная. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Colored Balloon Cup Holder. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa və tədbirlər üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "paket-kise",
    "code": "1251",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Paket kisə",
      "ru": "Пакет-сумка",
      "en": "Carrier Bag Pouch"
    },
    "description": {
      "az": "Paket kisə. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Пакет-сумка. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Carrier Bag Pouch. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Ekoloji təmiz kraft və ya qida kağızı",
      "ru": "Экологичный крафт или пищевая бумага",
      "en": "Eco-friendly kraft or food-grade paper"
    }
  },
  {
    "id": "doner-kagizi-sekilli-craft",
    "code": "1252",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/doner-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Dönər kağızı şəkilli kraft",
      "ru": "Крафт-бумага для донера с принтом",
      "en": "Printed Kraft Doner Paper"
    },
    "description": {
      "az": "Dönər kağızı şəkilli kraft. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-бумага для донера с принтом. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Printed Kraft Doner Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz perqament və qablaşdırma kağızı",
      "ru": "Пищевой пергамент и оберточная бумага",
      "en": "Food-grade parchment & wrapping paper"
    }
  },
  {
    "id": "perqament-kagiz",
    "code": "1253",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/pizza-parchment-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Perqament kağız",
      "ru": "Пергаментная бумага",
      "en": "Parchment Baking Paper"
    },
    "description": {
      "az": "Perqament kağız. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Пергаментная бумага. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Parchment Baking Paper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz perqament və qablaşdırma kağızı",
      "ru": "Пищевой пергамент и оберточная бумага",
      "en": "Food-grade parchment & wrapping paper"
    }
  },
  {
    "id": "canta-22-18-10",
    "code": "1254",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta 22*18*10",
      "ru": "Крафт-пакет 22*18*10",
      "en": "Kraft Bag 22*18*10"
    },
    "description": {
      "az": "Çanta 22*18*10. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет 22*18*10. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Bag 22*18*10. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "22*18*10 sm"
    ],
    "materialInfo": {
      "az": "Ekoloji təmiz kraft və ya qida kağızı",
      "ru": "Экологичный крафт или пищевая бумага",
      "en": "Eco-friendly kraft or food-grade paper"
    }
  },
  {
    "id": "canta-ag-23-18-10",
    "code": "1255",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Çanta ağ 23*18*10",
      "ru": "Белый пакет 23*18*10",
      "en": "White Carry Bag 23*18*10"
    },
    "description": {
      "az": "Çanta ağ 23*18*10. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Белый пакет 23*18*10. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "White Carry Bag 23*18*10. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "23*18*10 sm"
    ],
    "materialInfo": {
      "az": "Ekoloji təmiz kraft və ya qida kağızı",
      "ru": "Экологичный крафт или пищевая бумага",
      "en": "Eco-friendly kraft or food-grade paper"
    }
  },
  {
    "id": "stekan-12-oz-ag-tek-qat",
    "code": "1256",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "paper-cups",
    "imageUrl": "/images/products/blank-cup.jpg",
    "illustration": "coffee-cup-logo",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Stəkan 12 oz ağ tək qat",
      "ru": "Стакан 12 oz белый однослойный",
      "en": "12 oz Single Wall White Cup"
    },
    "description": {
      "az": "Stəkan 12 oz ağ tək qat. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Стакан 12 oz белый однослойный. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "12 oz Single Wall White Cup. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "12 oz (350 ml)"
    ],
    "materialInfo": {
      "az": "100% qida sertifikatlı selüloz karton",
      "ru": "100% пищевой целлюлозный картон",
      "en": "100% food-grade cellulose paperboard"
    }
  },
  {
    "id": "kraft-canta-26-15-30",
    "code": "1257",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "bags",
    "imageUrl": "/images/products/hero-bag-white.jpg",
    "illustration": "kraft-bag-twisted",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Kraft çanta 26*15*30",
      "ru": "Крафт-пакет 26*15*30",
      "en": "Kraft Bag 26*15*30"
    },
    "description": {
      "az": "Kraft çanta 26*15*30. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Крафт-пакет 26*15*30. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Kraft Bag 26*15*30. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "26*15*30 sm"
    ],
    "materialInfo": {
      "az": "Ekoloji təmiz kraft və ya qida kağızı",
      "ru": "Экологичный крафт или пищевая бумага",
      "en": "Eco-friendly kraft or food-grade paper"
    }
  },
  {
    "id": "tendir-corek-kagizi-40-40",
    "code": "1258",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "kraft-bags",
    "subcategory": "food-papers",
    "imageUrl": "/images/products/velginski-paper-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Təndir çörək kağızı 40*40",
      "ru": "Бумага для тандырного хлеба 40*40",
      "en": "Tandoor Bread Paper 40*40"
    },
    "description": {
      "az": "Təndir çörək kağızı 40*40. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бумага для тандырного хлеба 40*40. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Tandoor Bread Paper 40*40. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "40*40 sm"
    ],
    "materialInfo": {
      "az": "Qida təhlükəsiz perqament və qablaşdırma kağızı",
      "ru": "Пищевой пергамент и оберточная бумага",
      "en": "Food-grade parchment & wrapping paper"
    }
  },
  {
    "id": "qutu-1390-527-hoops",
    "code": "1259",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cardboard-boxes",
    "subcategory": "cake-dessert-boxes",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Qutu 1390*527 Hoops",
      "ru": "Коробка 1390*527 Hoops",
      "en": "Hoops Carton 1390*527"
    },
    "description": {
      "az": "Qutu 1390*527 Hoops. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Коробка 1390*527 Hoops. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Hoops Carton 1390*527. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "1390*527 mm"
    ],
    "materialInfo": {
      "az": "Mikroqofro və bristol karton",
      "ru": "Микрогофро и бристольский картон",
      "en": "Corrugated & bristol board"
    }
  },
  {
    "id": "fuje-stekan-350-ml-boyuk",
    "code": "1260",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "cocktail-cups",
    "subcategory": "fuje-cups",
    "imageUrl": "/images/products/hero-pet-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "white",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Fuje stəkan 350 ml böyük",
      "ru": "Бокал Фуже 350 мл большой",
      "en": "Large Fuje Cup 350 ml"
    },
    "description": {
      "az": "Fuje stəkan 350 ml böyük. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Бокал Фуже 350 мл большой. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "Large Fuje Cup 350 ml. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "350 ml"
    ],
    "materialInfo": {
      "az": "Şəffaf qida təhlükəsiz PET / termoplast",
      "ru": "Прозрачный пищевой ПЭТ / термопласт",
      "en": "Crystal-clear food-grade PET / thermoplast"
    }
  },
  {
    "id": "holder-canta-8-oz-ikili",
    "code": "1261",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder çanta 8 oz ikili",
      "ru": "Держатель-переноска на 2 стакана 8 oz",
      "en": "2-Cup Carrier Bag Holder 8 oz"
    },
    "description": {
      "az": "Holder çanta 8 oz ikili. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Держатель-переноска на 2 стакана 8 oz. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "2-Cup Carrier Bag Holder 8 oz. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "8 oz (2-li)"
    ],
    "materialInfo": {
      "az": "Sıxlaşdırılmış qəliblənmiş karton (Holder)",
      "ru": "Формованный прессованный картон (холдер)",
      "en": "Molded pressed cardboard holder"
    }
  },
  {
    "id": "holder-canta-12-oz-ikili",
    "code": "1262",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "coffee-cups",
    "subcategory": "lids-holders",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": true,
    "inStock": true,
    "minOrder": 100,
    "title": {
      "az": "Holder çanta 12 oz ikili",
      "ru": "Держатель-переноска на 2 стакана 12 oz",
      "en": "2-Cup Carrier Bag Holder 12 oz"
    },
    "description": {
      "az": "Holder çanta 12 oz ikili. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış, brendinizin loqotip çapı imkanı ilə.",
      "ru": "Держатель-переноска на 2 стакана 12 oz. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку с возможностью нанесения логотипа.",
      "en": "2-Cup Carrier Bag Holder 12 oz. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse with optional custom branding."
    },
    "sizes": [
      "12 oz (2-li)"
    ],
    "materialInfo": {
      "az": "Sıxlaşdırılmış qəliblənmiş karton (Holder)",
      "ru": "Формованный прессованный картон (холдер)",
      "en": "Molded pressed cardboard holder"
    }
  },
  {
    "id": "dodaq-boyasi-pomada-tund-50-ed",
    "code": "1263",
    "price": 1.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "50 ədədlik paket",
      "ru": "упаковка 50 шт.",
      "en": "pack of 50 pcs"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/pizza-parchment-white.jpg",
    "illustration": "cocktail-pet-cup",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Dodaq boyası (pomada) tünd 50 əd.",
      "ru": "Аппликатор (помада) темн. 50 шт.",
      "en": "Dark Lipstick Cosmetic Pack 50 pcs"
    },
    "description": {
      "az": "Dodaq boyası (pomada) tünd 50 əd.. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Аппликатор (помада) темн. 50 шт.. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Dark Lipstick Cosmetic Pack 50 pcs. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "50 ədəd"
    ],
    "materialInfo": {
      "az": "HoReCa və istehsalat üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "almond-bicaq",
    "code": "1264",
    "price": 300,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "dəst / ədəd",
      "ru": "шт. / комплект",
      "en": "per unit"
    },
    "category": "cutlery-tableware",
    "subcategory": "cutlery",
    "imageUrl": "/images/products/lunch-box-set-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Almond bıçaq",
      "ru": "Нож Almond",
      "en": "Almond Knife"
    },
    "description": {
      "az": "Almond bıçaq. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Нож Almond. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Almond Knife. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "Paslanmayan polad / möhkəm konstruksiya",
      "ru": "Нержавеющая сталь / прочный материал",
      "en": "Durable stainless / industrial material"
    }
  },
  {
    "id": "klise-logo",
    "code": "1265",
    "price": 85,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "sifariş üçün",
      "ru": "за изготовление",
      "en": "per plate"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Klişe Logo",
      "ru": "Клише для печати логотипа",
      "en": "Custom Logo Printing Plate (Cliche)"
    },
    "description": {
      "az": "Klişe Logo. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Клише для печати логотипа. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Custom Logo Printing Plate (Cliche). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Fərdi ölçü"
    ],
    "materialInfo": {
      "az": "HoReCa və istehsalat üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "klise",
    "code": "1266",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/mockup-box.jpg",
    "illustration": "pizza-box",
    "accentTone": "navy",
    "customLogo": true,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Klişe",
      "ru": "Печатное клише",
      "en": "Printing Plate (Cliche)"
    },
    "description": {
      "az": "Klişe. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Печатное клише. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Printing Plate (Cliche). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa və istehsalat üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "barometr",
    "code": "1267",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "navy",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Barometr",
      "ru": "Барометр (манометр)",
      "en": "Barometer Gauge"
    },
    "description": {
      "az": "Barometr. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Барометр (манометр). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Barometer Gauge. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa və istehsalat üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "diyircek",
    "code": "1268",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "ədəd üçün",
      "ru": "за штуку",
      "en": "per piece"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-hygiene",
    "imageUrl": "/images/products/cup-holder-white.jpg",
    "illustration": "cup-holder",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Diyircək",
      "ru": "Ролик (валик)",
      "en": "Roller Component"
    },
    "description": {
      "az": "Diyircək. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Ролик (валик). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Roller Component. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "Standart"
    ],
    "materialInfo": {
      "az": "HoReCa və istehsalat üçün sertifikatlı material",
      "ru": "Сертифицированный материал для HoReCa",
      "en": "Certified HoReCa supply material"
    }
  },
  {
    "id": "qara-kuncut",
    "code": "1269",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qara küncüt",
      "ru": "Черный кунжут",
      "en": "Black Sesame Seeds"
    },
    "description": {
      "az": "Qara küncüt. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Черный кунжут. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Black Sesame Seeds. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "pul-biber-kaya",
    "code": "1270",
    "price": 13.2,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Pul bibər Kaya",
      "ru": "Перец хлопьями Kaya (пул бибер)",
      "en": "Kaya Chili Flakes (Pul Biber)"
    },
    "description": {
      "az": "Pul bibər Kaya. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Перец хлопьями Kaya (пул бибер). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Kaya Chili Flakes (Pul Biber). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "ag-kuncut",
    "code": "1271",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Ağ küncüt",
      "ru": "Белый кунжут",
      "en": "White Sesame Seeds"
    },
    "description": {
      "az": "Ağ küncüt. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Белый кунжут. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "White Sesame Seeds. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "darcin-siqar",
    "code": "1272",
    "price": 1,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Darçın siqar",
      "ru": "Корица палочки (сигар)",
      "en": "Cinnamon Sticks"
    },
    "description": {
      "az": "Darçın siqar. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Корица палочки (сигар). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cinnamon Sticks. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "mixek",
    "code": "1273",
    "price": 31.8,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Mixək",
      "ru": "Гвоздика",
      "en": "Cloves"
    },
    "description": {
      "az": "Mixək. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Гвоздика. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cloves. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "kelikotu",
    "code": "1274",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Kəklikotu",
      "ru": "Чабрец (кекликоту)",
      "en": "Wild Thyme"
    },
    "description": {
      "az": "Kəklikotu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Чабрец (кекликоту). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Wild Thyme. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "nane-cay-ucun",
    "code": "1275",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Nanə (çay üçün)",
      "ru": "Мята для чая",
      "en": "Dried Tea Mint"
    },
    "description": {
      "az": "Nanə (çay üçün). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Мята для чая. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Dried Tea Mint. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "darcin-uyudulmus-vetnam",
    "code": "1276",
    "price": 11.7,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Darçın üyüdülmüş (Vyetnam)",
      "ru": "Корица молотая (Вьетнам)",
      "en": "Ground Cinnamon (Vietnam)"
    },
    "description": {
      "az": "Darçın üyüdülmüş (Vyetnam). SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Корица молотая (Вьетнам). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Ground Cinnamon (Vietnam). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "hil",
    "code": "1277",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Hil",
      "ru": "Кардамон",
      "en": "Cardamom"
    },
    "description": {
      "az": "Hil. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Кардамон. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Cardamom. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "corekotu",
    "code": "1278",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Çörəkotu",
      "ru": "Черный тмин (чорекоту)",
      "en": "Black Seed (Nigella)"
    },
    "description": {
      "az": "Çörəkotu. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Черный тмин (чорекоту). Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Black Seed (Nigella). Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "sari-kok-super",
    "code": "1279",
    "price": 5.4,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Sarıkök super",
      "ru": "Куркума супер",
      "en": "Turmeric Powder Super"
    },
    "description": {
      "az": "Sarıkök super. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Куркума супер. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Turmeric Powder Super. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "sarikok-orta",
    "code": "1280",
    "price": 0,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Sarıkök orta",
      "ru": "Куркума стандарт",
      "en": "Turmeric Powder Standard"
    },
    "description": {
      "az": "Sarıkök orta. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Куркума стандарт. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Turmeric Powder Standard. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  },
  {
    "id": "qara-istiot-uyudulmus",
    "code": "1281",
    "price": 16.3,
    "priceIncludesLogo": false,
    "unitLabel": {
      "az": "1 kq üçün",
      "ru": "за 1 кг",
      "en": "per 1 kg"
    },
    "category": "horeca-accessories",
    "subcategory": "horeca-spices",
    "imageUrl": "/images/products/kraft-bag-flat-white.jpg",
    "illustration": "kraft-bag-flat",
    "accentTone": "kraft",
    "customLogo": false,
    "inStock": true,
    "minOrder": 10,
    "title": {
      "az": "Qara istiot üyüdülmüş",
      "ru": "Перец черный молотый",
      "en": "Ground Black Pepper"
    },
    "description": {
      "az": "Qara istiot üyüdülmüş. SUNPAK MMC anbarından birbaşa topdan və pərakəndə satış.",
      "ru": "Перец черный молотый. Прямые оптовые и розничные поставки со склада SUNPAK MMC в Баку.",
      "en": "Ground Black Pepper. Direct wholesale and retail supply from SUNPAK MMC Baku warehouse."
    },
    "sizes": [
      "1 kq"
    ],
    "materialInfo": {
      "az": "Təbii HoReCa ədviyyatı (topdan qablaşdırma)",
      "ru": "Натуральная специя HoReCa (опт)",
      "en": "Natural HoReCa spice (wholesale pack)"
    }
  }
];
