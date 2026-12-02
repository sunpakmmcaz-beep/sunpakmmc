import { CategoryId, Language } from "@/i18n/translations";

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

export function formatPriceAZN(price: number): string {
  const roundedTwo = Math.round(price * 100) / 100;
  if (Math.abs(price - roundedTwo) < 0.0001) {
    return `${price.toFixed(2)} ₼`;
  }
  return `${price.toFixed(3)} ₼`;
}

export const products: ProductItem[] = [
  {
    id: "12oz-coffee-cup-logo",
    code: "3738",
    price: 0.20,
    sizePrices: {
      "8 oz": 0.20,
      "12 oz": 0.24,
      "16 oz": 0.27,
    },
    priceIncludesLogo: true,
    category: "coffee-cups",
    imageUrl: "/images/products/hero-coffee-white.jpg",
    illustration: "coffee-cup-logo",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Kofe Stəkanı (8 / 12 / 16 oz) - Loqo ilə",
      en: "Coffee Cup (8 / 12 / 16 oz) - With Logo",
      ru: "Кофейный стакан (8 / 12 / 16 oz) - С логотипом",
    },
    description: {
      az: "İsti içkilər üçün sızdırmaz yüksək sıxlıqlı kağız stəkan. Göstərilən qiymətə brendinizin loqotip çapı daxildir.",
      en: "Leak-proof high-density paper cup for hot beverages. Listed price includes custom printing of your brand logo.",
      ru: "Герметичный плотный бумажный стакан для горячих напитков. Указанная цена включает печать вашего логотипа.",
    },
    sizes: ["8 oz", "12 oz", "16 oz"],
    materialInfo: {
      az: "100% Qida kağızı + PE örtük",
      en: "100% Food-grade paper + PE lining",
      ru: "100% Пищевой картон + PE ламинация",
    },
  },
  {
    id: "french-fries-box",
    code: "3742",
    price: 0.18,
    sizePrices: {
      "90 qr": 0.18,
      "140 qr": 0.21,
    },
    priceIncludesLogo: true,
    category: "cardboard-boxes",
    imageUrl: "/images/products/french-fries-white.jpg",
    illustration: "fries-box",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Fri Box (90 qr / 140 qr) - Loqo ilə",
      en: "French Fries Box (90g / 140g) - With Logo",
      ru: "Коробка для картофеля фри (90 г / 140 г) - С логотипом",
    },
    description: {
      az: "Rahat tutulan erqonomik dizaynlı kartof fri qutuları (90 qr və 140 qr). Göstərilən qiymətə fərdi loqo çapı daxildir.",
      en: "Ergonomic stand-up French fries boxes (90g and 140g) engineered for crispness. Listed price includes custom logo printing.",
      ru: "Удобные картонные коробочки для картофеля фри (90 г и 140 г). В указанную стоимость включена печать вашего логотипа.",
    },
    sizes: ["90 qr", "140 qr"],
    materialInfo: {
      az: "250-280 qr/m² xrom-erzats / kraft",
      en: "250-280 gsm food-safe paperboard",
      ru: "250-280 г/м² целлюлозный пищевой картон",
    },
  },
  {
    id: "pide-box",
    code: "3749",
    price: 0.32,
    sizePrices: {
      Standart: 0.32,
    },
    priceIncludesLogo: true,
    category: "cardboard-boxes",
    imageUrl: "/images/products/pide-box-white.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 300,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Pide Qutusu - Loqo ilə",
      en: "Pide Box - With Logo",
      ru: "Коробка для пиде - С логотипом",
    },
    description: {
      az: "İsti pide və lahmacun çatdırılması üçün möhkəm mikroqofro karton qutu. Göstərilən qiymətə fərdi loqo çapı daxildir.",
      en: "Sturdy corrugated cardboard box for hot pide and flatbread delivery. Listed price includes custom logo printing.",
      ru: "Прочная коробка из микрогофрокартона для доставки горячего пиде и выпечки. В указанную стоимость включена печать логотипа.",
    },
    sizes: ["Standart"],
    materialInfo: {
      az: "3 qatlı mikroqofro karton",
      en: "3-ply corrugated cardboard",
      ru: "3-слойный микрогофрокартон",
    },
  },
  {
    id: "kraft-bag-twisted",
    code: "3743",
    price: 0.35,
    sizePrices: {
      "10 × 26 × 30 sm": 0.35,
      "15 × 28 × 33 sm": 0.40,
      "28 × 15 × 35 sm": 0.45,
    },
    priceIncludesLogo: true,
    category: "kraft-bags",
    imageUrl: "/images/products/hero-bag-white.jpg",
    illustration: "kraft-bag-twisted",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 250,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Kraft Çanta - Loqo ilə",
      en: "Kraft Bag - With Logo",
      ru: "Крафт-пакет - С логотипом",
    },
    description: {
      az: "Yüksək ağırlığa davamlı kraft çantalar (10×26×30, 15×28×33, 28×15×35 sm). Göstərilən qiymətə brendinizin loqotip çapı daxildir.",
      en: "Heavy-duty kraft paper bags (10×26×30, 15×28×33, 28×15×35 cm). Listed price includes custom logo printing.",
      ru: "Прочные крафт-пакеты (10×26×30, 15×28×33, 28×15×35 см). В указанную стоимость включена печать вашего логотипа.",
    },
    sizes: ["10 × 26 × 30 sm", "15 × 28 × 33 sm", "28 × 15 × 35 sm"],
    materialInfo: {
      az: "90-120 qr/m² qəhvəyi və ya ağ kraft",
      en: "90-120 gsm brown or bleached white kraft",
      ru: "90-120 г/м² бурый или выбеленный крафт",
    },
  },
  {
    id: "pet-dome-cocktail-cup",
    code: "3745",
    price: 0.21,
    sizePrices: {
      "300 ml": 0.21,
      "400 ml": 0.24,
      "500 ml": 0.26,
    },
    priceIncludesLogo: true,
    category: "cocktail-cups",
    imageUrl: "/images/products/hero-pet-white.jpg",
    illustration: "cocktail-pet-cup",
    accentTone: "navy",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Kokteyl Stəkanı (300 / 400 / 500 ml) - Loqo ilə",
      en: "Cocktail Cup (300 / 400 / 500 ml) - With Logo",
      ru: "Коктейльный стакан (300 / 400 / 500 мл) - С логотипом",
    },
    description: {
      az: "Limonad, smuzi, milkşeyk və soyuq kofe üçün şəffaf kokteyl stəkanları (300/400/500 ml). Qiymətə loqo çapı daxildir.",
      en: "Crystal-clear cocktail and iced drink cups (300/400/500 ml) for smoothies and lemonades. Price includes custom logo printing.",
      ru: "Прозрачные коктейльные стаканы (300/400/500 мл) для смузи, лимонадов и айс-кофе. В стоимость включена печать логотипа.",
    },
    sizes: ["300 ml", "400 ml", "500 ml"],
    materialInfo: {
      az: "Qida üçün 100% təmiz PET plastik",
      en: "100% Virgin food-grade PET plastic",
      ru: "100% Первичный пищевой ПЭТ пластик",
    },
  },
  {
    id: "doner-wrap-paper",
    code: "3750",
    price: 2.60,
    sizePrices: {
      "1 kq": 2.60,
    },
    priceIncludesLogo: true,
    unitLabel: {
      az: "1 kq üçün",
      ru: "за 1 кг",
      en: "per 1 kg",
    },
    category: "accessories",
    imageUrl: "/images/products/doner-paper-white.jpg",
    illustration: "kraft-bag-flat",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 10,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Dönər Kağızı (1 kq) - Loqo ilə",
      en: "Doner Wrapping Paper (1 kg) - With Logo",
      ru: "Бумага для донера (1 кг) - С логотипом",
    },
    description: {
      az: "Yağa və nəmə davamlı qida dönər kağızı (1 kq). Göstərilən qiymətə brendinizin loqotip çapı daxildir.",
      en: "Grease- and moisture-resistant food-grade doner wrapping paper (1 kg). Listed price includes custom brand logo printing.",
      ru: "Жиро- и влагостойкая пищевая бумага для донера и шаурмы (1 кг). В указанную стоимость включена печать логотипа.",
    },
    sizes: ["1 kq"],
    materialInfo: {
      az: "Qida üçün yağadavamlı kağız",
      en: "Food-grade greaseproof paper",
      ru: "Пищевая жиростойкая бумага",
    },
  },
  {
    id: "velginski-wrap-paper",
    code: "3751",
    price: 2.90,
    sizePrices: {
      "1 kq": 2.90,
    },
    priceIncludesLogo: true,
    unitLabel: {
      az: "1 kq üçün",
      ru: "за 1 кг",
      en: "per 1 kg",
    },
    category: "accessories",
    imageUrl: "/images/products/velginski-paper-white.jpg",
    illustration: "kraft-bag-flat",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 10,
    featuredBadge: {
      az: "Loqo Daxil",
      en: "Logo Included",
      ru: "С логотипом",
    },
    title: {
      az: "Velginski Kağızı (1 kq) - Loqo ilə",
      en: "Velginski Wrapping Paper (1 kg) - With Logo",
      ru: "Бумага Вельгинский (1 кг) - С логотипом",
    },
    description: {
      az: "Yüksək keyfiyyətli qida Velginski sarğı kağızı (1 kq). Göstərilən qiymətə fərdi loqo çapı daxildir.",
      en: "Premium food-grade Velginski greaseproof wrapping paper (1 kg). Listed price includes custom logo printing.",
      ru: "Высококачественная жиростойкая оберточная бумага Вельгинский (1 кг). В указанную стоимость включена печать логотипа.",
    },
    sizes: ["1 kq"],
    materialInfo: {
      az: "Premium yağadavamlı qida kağızı",
      en: "Premium greaseproof food paper",
      ru: "Премиум жиростойкая пищевая бумага",
    },
  },
  {
    id: "pizza-box-italian",
    code: "429",
    sizeCodes: {
      "25 sm": "429",
      "30 sm": "430",
      "32 sm": "431",
      "36 sm": "593",
    },
    price: 0.28,
    sizePrices: {
      "25 sm": 0.28,
      "30 sm": 0.36,
      "32 sm": 0.38,
      "36 sm": 0.47,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/hero-pizza-white.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    featuredBadge: {
      az: "İtalyan Kəsim",
      en: "Italian Cut",
      ru: "Итальянский крой",
    },
    title: {
      az: "Pizza Qutusu İtalyan (25 / 30 / 32 / 36 sm)",
      en: "Italian Style Pizza Box (25 / 30 / 32 / 36 cm)",
      ru: "Коробка для пиццы Итальянская (25 / 30 / 32 / 36 см)",
    },
    description: {
      az: "Kəsilmiş guşəli möhkəm italyan kəsimli pizza qutuları (25, 30, 32 və 36 sm). İstiliyi və formanı ideal qoruyur.",
      en: "Sturdy angled-corner Italian-cut corrugated pizza boxes in 25, 30, 32, and 36 cm sizes.",
      ru: "Прочные коробки для пиццы итальянского кроя со скошенными углами (25, 30, 32 и 36 см).",
    },
    sizes: ["25 sm", "30 sm", "32 sm", "36 sm"],
    materialInfo: {
      az: "3 qatlı mikroqofro karton",
      en: "3-ply corrugated cardboard",
      ru: "3-слойный микрогофрокартон",
    },
  },
  {
    id: "pizza-box-plain",
    code: "432",
    sizeCodes: {
      "25 sm": "432",
      "30 sm": "433",
      "33 sm": "434",
      "36 sm": "900",
    },
    price: 0.27,
    sizePrices: {
      "25 sm": 0.27,
      "30 sm": 0.30,
      "33 sm": 0.32,
      "36 sm": 0.42,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/pizza-box.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    title: {
      az: "Pizza Qutusu Sadə (25 / 30 / 33 / 36 sm)",
      en: "Classic Plain Pizza Box (25 / 30 / 33 / 36 cm)",
      ru: "Коробка для пиццы Стандарт (25 / 30 / 33 / 36 см)",
    },
    description: {
      az: "Standart klassik pizza qutuları (25, 30, 33 və 36 sm). Topdan və pərakəndə sifariş üçün anbarda daim mövcuddur.",
      en: "Standard classic corrugated pizza boxes in 25, 30, 33, and 36 cm sizes, ready in stock.",
      ru: "Классические картонные коробки для пиццы (25, 30, 33 и 36 см). Всегда в наличии на складе.",
    },
    sizes: ["25 sm", "30 sm", "33 sm", "36 sm"],
    materialInfo: {
      az: "3 qatlı mikroqofro karton",
      en: "3-ply corrugated cardboard",
      ru: "3-слойный микрогофрокартон",
    },
  },
  {
    id: "pizza-box-printed",
    code: "435",
    sizeCodes: {
      "30 sm": "435",
      "33 sm": "436",
    },
    price: 0.33,
    sizePrices: {
      "30 sm": 0.33,
      "33 sm": 0.35,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/hero-pizza-white.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    featuredBadge: {
      az: "Şəkilli",
      en: "Printed",
      ru: "С рисунком",
    },
    title: {
      az: "Pizza Qutusu Şəkilli (30 / 33 sm)",
      en: "Printed Graphic Pizza Box (30 / 33 cm)",
      ru: "Коробка для пиццы с рисунком (30 / 33 см)",
    },
    description: {
      az: "Hazır tematik çaplı və şəkilli pizza qutuları (30 sm və 33 sm). Çatdırılma və pitseriyalar üçün cəlbedici görünüş.",
      en: "Ready-printed graphic pizza boxes in 30 cm and 33 cm sizes for pizzerias and delivery.",
      ru: "Коробки для пиццы с готовым фирменным принтом (30 и 33 см) для пиццерий и доставки.",
    },
    sizes: ["30 sm", "33 sm"],
    materialInfo: {
      az: "3 qatlı mikroqofro karton (çaplı)",
      en: "3-ply printed corrugated board",
      ru: "3-слойный микрогофрокартон с печатью",
    },
  },
  {
    id: "pizza-box-white",
    code: "895",
    sizeCodes: {
      "30 sm": "895",
      "32 sm": "944",
    },
    price: 0.40,
    sizePrices: {
      "30 sm": 0.40,
      "32 sm": 0.29,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/pizza-box-white-color.jpg",
    illustration: "pizza-box",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    featuredBadge: {
      az: "Ağ Rəng",
      en: "White",
      ru: "Белая",
    },
    title: {
      az: "Pizza Qutusu Ağ Rəng (30 / 32 sm)",
      en: "White Corrugated Pizza Box (30 / 32 cm)",
      ru: "Белая коробка для пиццы (30 / 32 см)",
    },
    description: {
      az: "Təmiz ağ səthli möhkəm pizza qutuları (30 sm və 32 sm). Premium görünüş və istəyə görə stiker/çap üçün idealdır.",
      en: "Clean white-finish corrugated pizza boxes (30 cm and 32 cm) for a crisp presentation.",
      ru: "Прочные коробки для пиццы из белого картона (30 и 32 см). Отличный вариант для премиальной подачи.",
    },
    sizes: ["30 sm", "32 sm"],
    materialInfo: {
      az: "Ağ üzlü 3 qatlı mikroqofro karton",
      en: "White-top 3-ply corrugated cardboard",
      ru: "Белый 3-слойный микрогофрокартон",
    },
  },
  {
    id: "pizza-italian-32-bristol",
    code: "691",
    sizeCodes: {
      "32 sm": "691",
    },
    price: 0.92,
    sizePrices: {
      "32 sm": 0.92,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/pizza-box-white-color.jpg",
    illustration: "pizza-box",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    featuredBadge: {
      az: "Premium Bristol",
      en: "Premium Bristol",
      ru: "Премиум Бристоль",
    },
    title: {
      az: "Pizza İtalyan 32 sm Premium Bristol",
      en: "Italian 32 cm Premium Bristol Pizza Box",
      ru: "Коробка для пиццы Итальянская 32 см Премиум Бристоль",
    },
    description: {
      az: "Yüksək sıxlıqlı bristol örtüklü premium italyan kəsimli 32 sm pizza qutusu. Parlaq səth və yüksək möhkəmlik.",
      en: "High-density Bristol-coated Italian-cut 32 cm pizza box offering premium finish and rigidity.",
      ru: "Премиальная коробка итальянского кроя 32 см с покрытием бристоль повышенной прочности.",
    },
    sizes: ["32 sm"],
    materialInfo: {
      az: "Premium Bristol örtüklü karton",
      en: "Premium Bristol-coated cardboard",
      ru: "Картон с премиум покрытием бристоль",
    },
  },
  {
    id: "burger-box-collection",
    code: "424",
    sizeCodes: {
      "Burger XXL": "424",
      "Şəkilli": "603",
    },
    price: 0.21,
    sizePrices: {
      "Burger XXL": 0.21,
      "Şəkilli": 0.21,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/burger-box-white.jpg",
    illustration: "burger-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 200,
    title: {
      az: "Burger Qutusu (XXL / Şəkilli)",
      en: "Burger Box (XXL / Printed)",
      ru: "Коробка для бургера (XXL / С рисунком)",
    },
    description: {
      az: "Böyük ölçülü Burger XXL və hazır şəkilli burger qabları. Yağa və nəmə davamlı qida kartonundan hazırlanır.",
      en: "Generous Burger XXL and graphic-printed burger clamshell boxes made of grease-resistant food board.",
      ru: "Вместительные коробки Burger XXL и коробки с готовым принтом из жиростойкого пищевого картона.",
    },
    sizes: ["Burger XXL", "Şəkilli"],
    materialInfo: {
      az: "Qida üçün yağadavamlı karton",
      en: "Food-grade grease-resistant board",
      ru: "Пищевой жиростойкий картон",
    },
  },
  {
    id: "pide-box-standard",
    code: "427",
    sizeCodes: {
      "Sadə": "427",
      "Şəkilli": "428",
      "Ağ rəng": "896",
    },
    price: 0.30,
    sizePrices: {
      "Sadə": 0.30,
      "Şəkilli": 0.33,
      "Ağ rəng": 0.40,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/pide-box-white.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    title: {
      az: "Pide Qutusu (Sadə / Şəkilli / Ağ Rəng)",
      en: "Pide Box (Plain / Printed / White)",
      ru: "Коробка для пиде (Обычная / С рисунком / Белая)",
    },
    description: {
      az: "İsti pide və lahmacun üçün hazır Pide qutuları: sadə kraft, şəkilli və ağ rəng variantlarında.",
      en: "Ready-to-ship pide boxes available in plain kraft, printed graphic, and clean white finishes.",
      ru: "Готовые коробки для пиде в трех вариантах исполнения: стандартный крафт, с рисунком и белая.",
    },
    sizes: ["Sadə", "Şəkilli", "Ağ rəng"],
    materialInfo: {
      az: "3 qatlı mikroqofro karton",
      en: "3-ply corrugated cardboard",
      ru: "3-слойный микрогофрокартон",
    },
  },
  {
    id: "lunch-box-set-20x32",
    code: "604",
    sizeCodes: {
      "20 × 32 sm": "604",
    },
    price: 0.68,
    sizePrices: {
      "20 × 32 sm": 0.68,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/lunch-box-set-white.jpg",
    illustration: "burger-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 100,
    featuredBadge: {
      az: "Set Qabı",
      en: "Combo Set",
      ru: "Ланч-бокс",
    },
    title: {
      az: "Lunch Box Set Qabı (20 × 32 sm)",
      en: "Lunch Box Set Container (20 × 32 cm)",
      ru: "Ланч-бокс для комбо-наборов (20 × 32 см)",
    },
    description: {
      az: "Kombo menyular, isti yemək setləri və çatdırılma üçün geniş 20 × 32 sm ölçülü möhkəm karton lunch box.",
      en: "Spacious 20 × 32 cm cardboard takeaway lunch box engineered for combo meal sets and delivery.",
      ru: "Вместительный картонный ланч-бокс 20 × 32 см для комбо-сетов, горячих блюд и доставки.",
    },
    sizes: ["20 × 32 sm"],
    materialInfo: {
      az: "Qida üçün möhkəm karton",
      en: "Heavy-duty food-grade cardboard",
      ru: "Плотный пищевой картон",
    },
  },
  {
    id: "nuggets-combo-box",
    code: "665",
    sizeCodes: {
      "Nagets Box": "665",
      "Nagets və Fri Box": "605",
    },
    price: 0.45,
    sizePrices: {
      "Nagets Box": 0.45,
      "Nagets və Fri Box": 0.48,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/nuggets-box-white.jpg",
    illustration: "burger-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 200,
    title: {
      az: "Nagets və Fri Box Qutuları",
      en: "Nuggets & Fries Combo Box",
      ru: "Коробка для наггетсов и фри",
    },
    description: {
      az: "Xırtıldayan naggets, toyuq qanadları və kartof fri üçün ventilyasiyalı, yağadavamlı fast-food qutuları.",
      en: "Ventilated grease-resistant fast-food boxes designed for crispy nuggets, wings, and fries.",
      ru: "Жиростойкие коробки с вентиляцией для хрустящих наггетсов, крылышек и картофеля фри.",
    },
    sizes: ["Nagets Box", "Nagets və Fri Box"],
    materialInfo: {
      az: "Qida üçün yağadavamlı kraft karton",
      en: "Food-grade grease-resistant kraft board",
      ru: "Пищевой жиростойкий крафт-картон",
    },
  },
  {
    id: "fri-box-plain",
    code: "695",
    sizeCodes: {
      "Kiçik": "695",
      "Böyük": "877",
    },
    price: 0.11,
    sizePrices: {
      "Kiçik": 0.11,
      "Böyük": 0.14,
    },
    category: "cardboard-boxes",
    imageUrl: "/images/products/french-fries-white.jpg",
    illustration: "fries-box",
    accentTone: "white",
    customLogo: false,
    inStock: true,
    minOrder: 200,
    title: {
      az: "Fri Qabı (Kiçik / Böyük)",
      en: "French Fries Cup (Small / Large)",
      ru: "Кармашек для картофеля фри (Малый / Большой)",
    },
    description: {
      az: "Hazır anbar fri qabları — kiçik və böyük ölçülərdə. Fast-food mətbəxləri üçün sürətli və sərfəli seçim.",
      en: "Ready-stock French fries scoops in Small and Large sizes for fast-food service.",
      ru: "Готовые кармашки для картофеля фри в малом и большом размерах со склада.",
    },
    sizes: ["Kiçik", "Böyük"],
    materialInfo: {
      az: "250-280 qr/m² qida kartonu",
      en: "250-280 gsm food-grade paperboard",
      ru: "250-280 г/м² пищевой картон",
    },
  },
  {
    id: "pizza-parchment-100",
    code: "709",
    sizeCodes: {
      "100 ədəd": "709",
    },
    price: 6.80,
    sizePrices: {
      "100 ədəd": 6.80,
    },
    unitLabel: {
      az: "100 ədəd (bağlama)",
      ru: "за 100 шт. (упак.)",
      en: "per 100 pcs (pack)",
    },
    category: "accessories",
    imageUrl: "/images/products/pizza-parchment-white.jpg",
    illustration: "kraft-bag-flat",
    accentTone: "white",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "100-lü Bağlama",
      en: "100-Pack",
      ru: "Упаковка 100 шт.",
    },
    title: {
      az: "Pizza Altlığı Perqament (100-lü)",
      en: "Parchment Pizza Box Liner (100 pcs)",
      ru: "Пергаментный вкладыш под пиццу (100 шт.)",
    },
    description: {
      az: "Pizza qutusunun içinə qoyulan yağadavamlı perqament altlıq kağızı (100 ədədlik bağlama). Yağın qutuya hopmasının qarşısını alır.",
      en: "Greaseproof parchment liner sheets (100-piece pack) placed inside pizza boxes to prevent oil soak-through.",
      ru: "Жиростойкий пергаментный лист в коробку для пиццы (упаковка 100 шт.). Защищает картон от пропитывания жиром.",
    },
    sizes: ["100 ədəd"],
    materialInfo: {
      az: "Qida üçün yağadavamlı perqament",
      en: "Food-grade greaseproof parchment",
      ru: "Пищевой жиростойкий пергамент",
    },
  },
  {
    id: "straw-artistic",
    code: "389",
    sizeCodes: {
      "Qara (100-lü)": "389",
      "Rəngli (100-lü)": "390",
      "Şəffaf (100-lü)": "391",
      "Rəngli Eko (70-li)": "831",
    },
    price: 1.15,
    sizePrices: {
      "Qara (100-lü)": 1.15,
      "Rəngli (100-lü)": 1.15,
      "Şəffaf (100-lü)": 1.10,
      "Rəngli Eko (70-li)": 0.78,
    },
    unitLabel: {
      az: "1 paket (100 əd.) • qutuda 100 pak",
      ru: "1 уп. (100 шт.) • в кор. 100 уп.",
      en: "1 pack (100 pcs) • 100/box",
    },
    sizeUnits: {
      "Rəngli Eko (70-li)": {
        az: "1 paket (70 əd.) • qutuda 150 pak",
        ru: "1 уп. (70 шт.) • в кор. 150 уп.",
        en: "1 pack (70 pcs) • 150/box",
      },
    },
    category: "straws",
    imageUrl: "/images/products/straw-artistic-qara.jpg",
    sizeImages: {
      "Qara (100-lü)": "/images/products/straw-artistic-qara.jpg",
      "Rəngli (100-lü)": "/images/products/straw-artistic-rengli.jpg",
      "Şəffaf (100-lü)": "/images/products/straw-artistic-seffaf.jpg",
      "Rəngli Eko (70-li)": "/images/products/straw-artistic-eko.jpg",
    },
    illustration: "cocktail-pet-cup",
    accentTone: "navy",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "Artistik Pipet",
      en: "Artistic Straw",
      ru: "Артистик",
    },
    title: {
      az: "Pipet Artistik (Qara / Rəngli / Şəffaf / Eko)",
      en: "Artistic Drinking Straws (Black / Color / Clear / Eco)",
      ru: "Трубочки Артистик (Черные / Цветные / Прозрачные / Эко)",
    },
    description: {
      az: "Diametr: 6 mm • Uzunluq: 260 mm. Asan əyilən elastik hissəli, ekoloji təmiz və bioparçalanan artistik pipetlər (100 ədəd/paket, qutuda 100 paket).",
      en: "Diameter: 6 mm • Length: 260 mm. Easy-bend flexible neck, eco-friendly and biodegradable artistic straws (100 pcs/pack, 100 packs/box).",
      ru: "Диаметр: 6 мм • Длина: 260 мм. Легко сгибаемая эластичная часть, экологичные и биоразлагаемые трубочки Артистик (100 шт./уп., 100 уп./кор.).",
    },
    sizeDescriptions: {
      "Şəffaf (100-lü)": {
        az: "Diametr: 6 mm • Uzunluq: 260 mm. Asan əyilən elastik hissəli, ekoloji təmiz və təkrar emal olunan şəffaf artistik pipetlər (100 ədəd/paket, qutuda 100 paket).",
        en: "Diameter: 6 mm • Length: 260 mm. Easy-bend flexible neck, eco-friendly and recyclable clear artistic straws (100 pcs/pack, 100 packs/box).",
        ru: "Диаметр: 6 мм • Длина: 260 мм. Легко сгибаемая эластичная часть, экологичные и перерабатываемые прозрачные трубочки (100 шт./уп., 100 уп./кор.).",
      },
      "Rəngli Eko (70-li)": {
        az: "Eko-dost (bioparçalanan), təkrar emal oluna bilən material. Qida ilə təmas üçün uyğundur, müxtəlif rəng və naxışlarda (70 ədəd/paket, qutuda 150 paket).",
        en: "Eco-friendly (biodegradable) and recyclable material. Suitable for food contact, in assorted colors and patterns (70 pcs/pack, 150 packs/box).",
        ru: "Экологичный (биоразлагаемый) и перерабатываемый материал. Подходит для контакта с едой, разные цвета и узоры (70 шт./уп., 150 уп./кор.).",
      },
    },
    sizes: ["Qara (100-lü)", "Rəngli (100-lü)", "Şəffaf (100-lü)", "Rəngli Eko (70-li)"],
    materialInfo: {
      az: "Ø 6 mm × 260 mm • Bioparçalanan",
      en: "Ø 6 mm × 260 mm • Biodegradable",
      ru: "Ø 6 мм × 260 мм • Биоразлагаемый",
    },
    sizeMaterials: {
      "Şəffaf (100-lü)": {
        az: "Ø 6 mm × 260 mm • Təkrar emal olunan",
        en: "Ø 6 mm × 260 mm • Recyclable",
        ru: "Ø 6 мм × 260 мм • Перерабатываемый",
      },
      "Rəngli Eko (70-li)": {
        az: "Eko-dost • Bioparçalanan (70 ədəd/paket)",
        en: "Eco-friendly • Biodegradable (70 pcs/pack)",
        ru: "Эко-френдли • Биоразлагаемый (70 шт./уп.)",
      },
    },
    specs: [
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "6 mm", ru: "6 мм", en: "6 mm" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "260 mm", ru: "260 мм", en: "260 mm" },
      },
      {
        label: { az: "Ekoloji xüsusiyyət", ru: "Экологичность", en: "Eco Feature" },
        value: {
          az: "Ekoloji təmiz və bioparçalanan",
          ru: "Экологичный и биоразлагаемый",
          en: "Eco-friendly & biodegradable",
        },
      },
      {
        label: { az: "Quruluş", ru: "Конструкция", en: "Design" },
        value: {
          az: "Asan əyilən elastik hissə",
          ru: "Легко сгибаемая эластичная часть",
          en: "Easy-bend flexible neck",
        },
      },
    ],
    sizeSpecs: {
      "Şəffaf (100-lü)": [
        {
          label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
          value: { az: "6 mm", ru: "6 мм", en: "6 mm" },
        },
        {
          label: { az: "Uzunluq", ru: "Длина", en: "Length" },
          value: { az: "260 mm", ru: "260 мм", en: "260 mm" },
        },
        {
          label: { az: "Ekoloji xüsusiyyət", ru: "Экологичность", en: "Eco Feature" },
          value: {
            az: "Ekoloji təmiz və təkrar emal olunan",
            ru: "Экологичный и перерабатываемый",
            en: "Eco-friendly & recyclable",
          },
        },
        {
          label: { az: "Quruluş", ru: "Конструкция", en: "Design" },
          value: {
            az: "Asan əyilən elastik hissə",
            ru: "Легко сгибаемая эластичная часть",
            en: "Easy-bend flexible neck",
          },
        },
      ],
      "Rəngli Eko (70-li)": [
        {
          label: { az: "Ekoloji xüsusiyyət", ru: "Экологичность", en: "Eco Feature" },
          value: {
            az: "Eko-dost (bioparçalanan)",
            ru: "Эко-френдли (биоразлагаемый)",
            en: "Eco-friendly (biodegradable)",
          },
        },
        {
          label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
          value: {
            az: "Qida ilə təmas üçün uyğundur",
            ru: "Подходит для контакта с пищей",
            en: "Suitable for food contact",
          },
        },
        {
          label: { az: "Material", ru: "Материал", en: "Material" },
          value: {
            az: "Ekoloji kağız material (təkrar emal oluna bilir)",
            ru: "Экологичный бумажный материал (перерабатываемый)",
            en: "Eco-friendly paper material (recyclable)",
          },
        },
        {
          label: { az: "Dizayn", ru: "Дизайн", en: "Design" },
          value: {
            az: "Müxtəlif rəng və naxışlarda",
            ru: "Разные цвета и узоры",
            en: "Assorted colors & patterns",
          },
        },
      ],
    },
  },
  {
    id: "straw-frozen-mojito",
    code: "393",
    sizeCodes: {
      "Qarışıq rəngli": "393",
      "Qara": "394",
      "Rəngli": "395",
      "Şəffaf": "396",
    },
    price: 0.85,
    sizePrices: {
      "Qarışıq rəngli": 0.85,
      "Qara": 0.85,
      "Rəngli": 0.85,
      "Şəffaf": 0.85,
    },
    unitLabel: {
      az: "1 paket (100 əd.) • qutuda 120 pak",
      ru: "1 уп. (100 шт.) • в кор. 120 уп.",
      en: "1 pack (100 pcs) • 120/box",
    },
    category: "straws",
    imageUrl: "/images/products/straw-mojito-mix.jpg",
    sizeImages: {
      "Qarışıq rəngli": "/images/products/straw-mojito-mix.jpg",
      "Qara": "/images/products/straw-mojito-qara.jpg",
      "Rəngli": "/images/products/straws-artistic-white.jpg",
      "Şəffaf": "/images/products/straw-mojito-seffaf.jpg",
    },
    illustration: "cocktail-pet-cup",
    accentTone: "kraft",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "Moxito",
      en: "Mojito",
      ru: "Мохито",
    },
    title: {
      az: "Pipet Frozen Moxito (100-lü)",
      en: "Frozen Mojito Cocktail Straws (100 pcs)",
      ru: "Трубочки Фрозен Мохито (100 шт.)",
    },
    description: {
      az: "Diametr: 7 mm • Uzunluq: 240 mm. Frozen içkilər, moxito və limonadlar üçün ideal, ekoloji təmiz və təkrar emal olunan pipetlər (100 ədəd/paket, qutuda 120 paket).",
      en: "Diameter: 7 mm • Length: 240 mm. Ideal for frozen drinks, mojitos and lemonades, eco-friendly and recyclable straws (100 pcs/pack, 120 packs/box).",
      ru: "Диаметр: 7 мм • Длина: 240 мм. Идеально подходят для frozen-напитков, мохито и лимонадов, экологичные и перерабатываемые (100 шт./уп., 120 уп./кор.).",
    },
    sizeDescriptions: {
      "Qara": {
        az: "Diametr: 8 mm • Uzunluq: 240 mm. Frozen içkilər, moxito və buzlu kokteyllər üçün ideal, ekoloji təmiz və təkrar emal olunan qara pipetlər (100 ədəd/paket, qutuda 120 paket).",
        en: "Diameter: 8 mm • Length: 240 mm. Ideal for frozen drinks, mojitos and iced cocktails, eco-friendly and recyclable black straws (100 pcs/pack, 120 packs/box).",
        ru: "Диаметр: 8 мм • Длина: 240 мм. Идеально подходят для frozen-напитков, мохито и коктейлей со льдом, экологичные и перерабатываемые (100 шт./уп., 120 уп./кор.).",
      },
    },
    sizes: ["Qarışıq rəngli", "Qara", "Rəngli", "Şəffaf"],
    materialInfo: {
      az: "Ø 7 mm × 240 mm • Təkrar emal olunan",
      en: "Ø 7 mm × 240 mm • Recyclable",
      ru: "Ø 7 мм × 240 мм • Перерабатываемый",
    },
    sizeMaterials: {
      "Qara": {
        az: "Ø 8 mm × 240 mm • Təkrar emal olunan",
        en: "Ø 8 mm × 240 mm • Recyclable",
        ru: "Ø 8 мм × 240 мм • Перерабатываемый",
      },
    },
    specs: [
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "7 mm", ru: "7 мм", en: "7 mm" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "240 mm", ru: "240 мм", en: "240 mm" },
      },
      {
        label: { az: "Ekoloji xüsusiyyət", ru: "Экологичность", en: "Eco Feature" },
        value: {
          az: "Ekoloji təmiz və təkrar emal olunan",
          ru: "Экологичный и перерабатываемый",
          en: "Eco-friendly & recyclable",
        },
      },
      {
        label: { az: "Təyinat", ru: "Назначение", en: "Best For" },
        value: {
          az: "Frozen içkilər üçün ideal",
          ru: "Идеально для frozen-напитков",
          en: "Ideal for frozen drinks",
        },
      },
    ],
    sizeSpecs: {
      "Qara": [
        {
          label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
          value: { az: "8 mm", ru: "8 мм", en: "8 mm" },
        },
        {
          label: { az: "Uzunluq", ru: "Длина", en: "Length" },
          value: { az: "240 mm", ru: "240 мм", en: "240 mm" },
        },
        {
          label: { az: "Ekoloji xüsusiyyət", ru: "Экологичность", en: "Eco Feature" },
          value: {
            az: "Ekoloji təmiz və təkrar emal olunan",
            ru: "Экологичный и перерабатываемый",
            en: "Eco-friendly & recyclable",
          },
        },
        {
          label: { az: "Təyinat", ru: "Назначение", en: "Best For" },
          value: {
            az: "Frozen içkilər üçün ideal",
            ru: "Идеально для frozen-напитков",
            en: "Ideal for frozen drinks",
          },
        },
      ],
    },
  },
  {
    id: "straw-jumbo-mojito-10mm",
    code: "397",
    sizeCodes: {
      "Rəngli 10mm": "397",
      "Qara 10mm": "744",
      "Şəffaf 10mm": "399",
    },
    price: 1.70,
    sizePrices: {
      "Rəngli 10mm": 1.70,
      "Qara 10mm": 2.30,
      "Şəffaf 10mm": 1.80,
    },
    unitLabel: {
      az: "1 paket (100 əd.) • qutuda 70 pak",
      ru: "1 уп. (100 шт.) • в кор. 70 уп.",
      en: "1 pack (100 pcs) • 70/box",
    },
    category: "straws",
    imageUrl: "/images/products/straws-artistic-white.jpg",
    sizeImages: {
      "Rəngli 10mm": "/images/products/straws-artistic-white.jpg",
      "Qara 10mm": "/images/products/straw-jumbo-qara.jpg",
      "Şəffaf 10mm": "/images/products/straws-artistic-white.jpg",
    },
    illustration: "cocktail-pet-cup",
    accentTone: "navy",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "Jumbo 10 mm",
      en: "Jumbo 10 mm",
      ru: "Джамбо 10 мм",
    },
    title: {
      az: "Pipet Jumbo Moxito 10 mm (100-lü)",
      en: "Jumbo Mojito Straws 10 mm (100 pcs)",
      ru: "Трубочки Джамбо Мохито 10 мм (100 шт.)",
    },
    description: {
      az: "Diametr: 10 mm (Jumbo) • Uzunluq: 240 mm (24 sm). Smuzi, milkşeyk, bubble tea və qalın kokteyllər üçün geniş pipetlər (100 ədəd/paket, qutuda 70 paket).",
      en: "Diameter: 10 mm (Jumbo) • Length: 240 mm (24 cm). Wide-bore jumbo straws for smoothies, milkshakes, and bubble tea (100 pcs/pack, 70 packs/box).",
      ru: "Диаметр: 10 мм (Джамбо) • Длина: 240 мм (24 см). Широкие трубочки для смузи, милкшейков и бабл-ти (100 шт./уп., 70 уп./кор.).",
    },
    sizes: ["Rəngli 10mm", "Qara 10mm", "Şəffaf 10mm"],
    materialInfo: {
      az: "Ø 10 mm (Jumbo) × 240 mm (24 sm)",
      en: "Ø 10 mm (Jumbo) × 240 mm (24 cm)",
      ru: "Ø 10 мм (Джамбо) × 240 мм (24 см)",
    },
    specs: [
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "10 mm (Jumbo)", ru: "10 мм (Джамбо)", en: "10 mm (Jumbo)" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "240 mm (24 sm)", ru: "240 мм (24 см)", en: "240 mm (24 cm)" },
      },
      {
        label: { az: "Təyinat", ru: "Назначение", en: "Best For" },
        value: {
          az: "Bubble tea, smuzi və milkşeyk",
          ru: "Бабл-ти, смузи и милкшейки",
          en: "Bubble tea, smoothies & milkshakes",
        },
      },
    ],
  },
  {
    id: "straw-paper-wrapped",
    code: "400",
    sizeCodes: {
      "100-lü": "400",
      "Qara (500-lü)": "401",
      "Qırmızı (500-lü)": "402",
      "Rəngli (500-lü)": "404",
    },
    price: 1.38,
    sizePrices: {
      "100-lü": 1.38,
      "Qara (500-lü)": 5.70,
      "Qırmızı (500-lü)": 5.70,
      "Rəngli (500-lü)": 5.70,
    },
    unitLabel: {
      az: "1 paket (500 əd.) • qutuda 20 pak",
      ru: "1 уп. (500 шт.) • в кор. 20 уп.",
      en: "1 pack (500 pcs) • 20/box",
    },
    sizeUnits: {
      "100-lü": {
        az: "1 paket (100 əd.) • qutuda 100 pak",
        ru: "1 уп. (100 шт.) • в кор. 100 уп.",
        en: "1 pack (100 pcs) • 100/box",
      },
    },
    category: "straws",
    imageUrl: "/images/products/straw-kagizli.jpg",
    sizeImages: {
      "100-lü": "/images/products/straw-kagizli.jpg",
      "Qara (500-lü)": "/images/products/straw-kagizli-qara.jpg",
      "Qırmızı (500-lü)": "/images/products/straw-kagizli-qirmizi.jpg",
      "Rəngli (500-lü)": "/images/products/straw-kagizli.jpg",
    },
    illustration: "cocktail-paper-cup",
    accentTone: "white",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "Kağızlı Gigiyenik",
      en: "Paper Wrapped",
      ru: "В бумажной обёртке",
    },
    title: {
      az: "Pipet Kağızlı (100-lü / 500-lü)",
      en: "Individually Paper-Wrapped Straws (100 / 500 pcs)",
      ru: "Трубочки в бумажной упаковке (100 / 500 шт.)",
    },
    description: {
      az: "Diametr: 6 mm • Uzunluq: 240 mm. Ekoloji təmiz kağız qablaşdırmada, qida ilə təmas üçün uyğun gigiyenik pipetlər: 100-lü (qutuda 100 paket) və 500-lü qara, qırmızı, rəngli (qutuda 20 paket).",
      en: "Diameter: 6 mm • Length: 240 mm. Food-contact safe straws in eco-friendly individual paper wrapping: 100-pack (100/box) and 500-pack black, red, assorted (20/box).",
      ru: "Диаметр: 6 мм • Длина: 240 мм. Безопасные для контакта с едой трубочки в экологичной бумажной упаковке: 100 шт. (100 уп./кор.) и 500 шт. (20 уп./кор.).",
    },
    sizes: ["100-lü", "Qara (500-lü)", "Qırmızı (500-lü)", "Rəngli (500-lü)"],
    materialInfo: {
      az: "Ø 6 mm × 240 mm • Kağız qablaşdırma",
      en: "Ø 6 mm × 240 mm • Paper wrapped",
      ru: "Ø 6 мм × 240 мм • Бумажная обёртка",
    },
    specs: [
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "6 mm", ru: "6 мм", en: "6 mm" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "240 mm", ru: "240 мм", en: "240 mm" },
      },
      {
        label: { az: "Qablaşdırma", ru: "Упаковка", en: "Packaging" },
        value: {
          az: "Ekoloji təmiz kağız qablaşdırma",
          ru: "Экологичная бумажная упаковка",
          en: "Eco-friendly paper wrapping",
        },
      },
      {
        label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
        value: {
          az: "Qida ilə təmas üçün uyğundur",
          ru: "Подходит для контакта с пищей",
          en: "Suitable for food contact",
        },
      },
    ],
  },
  {
    id: "straw-corrugated-bendy",
    code: "407",
    sizeCodes: {
      "Qara (100-lü)": "407",
      "Rəngli SUN RYSE (100-lü)": "409",
      "Qara SUN RYSE (70-li)": "839",
    },
    price: 0.90,
    sizePrices: {
      "Qara (100-lü)": 0.90,
      "Rəngli SUN RYSE (100-lü)": 0.78,
      "Qara SUN RYSE (70-li)": 0.90,
    },
    unitLabel: {
      az: "1 paket (100 əd.) • qutuda 100 pak",
      ru: "1 уп. (100 шт.) • в кор. 100 уп.",
      en: "1 pack (100 pcs) • 100/box",
    },
    sizeUnits: {
      "Rəngli SUN RYSE (100-lü)": {
        az: "1 paket (100 əd.) • qutuda 150 pak",
        ru: "1 уп. (100 шт.) • в кор. 150 уп.",
        en: "1 pack (100 pcs) • 150/box",
      },
      "Qara SUN RYSE (70-li)": {
        az: "1 paket (70 əd.) • qutuda 150 pak",
        ru: "1 уп. (70 шт.) • в кор. 150 уп.",
        en: "1 pack (70 pcs) • 150/box",
      },
    },
    category: "straws",
    imageUrl: "/images/products/straw-koruklu-qara.jpg",
    sizeImages: {
      "Qara (100-lü)": "/images/products/straw-koruklu-qara.jpg",
      "Rəngli SUN RYSE (100-lü)": "/images/products/straws-artistic-white.jpg",
      "Qara SUN RYSE (70-li)": "/images/products/straw-koruklu-sunryse-qara.jpg",
    },
    illustration: "cocktail-pet-cup",
    accentTone: "kraft",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "Körüklü",
      en: "Flexible Bendy",
      ru: "С гофрой",
    },
    title: {
      az: "Pipet Körüklü (Qara / SUN RYSE)",
      en: "Flexible Bendy Straws (Black / SUN RYSE)",
      ru: "Трубочки гофрированные (Черные / SUN RYSE)",
    },
    description: {
      az: "Diametr: 5.8 mm • Uzunluq: 230 mm. Körüklü (əyilə bilən), qida ilə təmas üçün uyğun qara pipetlər (100 ədəd/paket, qutuda 100 paket).",
      en: "Diameter: 5.8 mm • Length: 230 mm. Flexible bendy black straws suitable for food contact (100 pcs/pack, 100 packs/box).",
      ru: "Диаметр: 5.8 мм • Длина: 230 мм. Гофрированные (гнущиеся) черные трубочки, безопасные для контакта с едой (100 шт./уп., 100 уп./кор.).",
    },
    sizeDescriptions: {
      "Qara SUN RYSE (70-li)": {
        az: "Diametr: 5.8 mm • Uzunluq: 230 mm. Körüklü (bükülən) dizaynlı, qida ilə təmas üçün uyğun SUN RYSE qara pipetlər (70 ədəd/paket, qutuda 150 paket).",
        en: "Diameter: 5.8 mm • Length: 230 mm. Flexible bendy design SUN RYSE black straws suitable for food contact (70 pcs/pack, 150 packs/box).",
        ru: "Диаметр: 5.8 мм • Длина: 230 мм. Гофрированные (гнущиеся) черные трубочки SUN RYSE, безопасные для контакта с едой (70 шт./уп., 150 уп./кор.).",
      },
    },
    sizes: ["Qara (100-lü)", "Rəngli SUN RYSE (100-lü)", "Qara SUN RYSE (70-li)"],
    materialInfo: {
      az: "Ø 5.8 mm × 230 mm • Körüklü (əyilə bilən)",
      en: "Ø 5.8 mm × 230 mm • Flexible bendy",
      ru: "Ø 5.8 мм × 230 мм • Гофрированный (гнущийся)",
    },
    specs: [
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "5.8 mm", ru: "5.8 мм", en: "5.8 mm" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "230 mm", ru: "230 мм", en: "230 mm" },
      },
      {
        label: { az: "Quruluş", ru: "Конструкция", en: "Design" },
        value: {
          az: "Körüklü (əyilə bilən)",
          ru: "Гофрированный (гнущийся)",
          en: "Flexible bendy",
        },
      },
      {
        label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
        value: {
          az: "Qida ilə təmas üçün uyğundur",
          ru: "Подходит для контакта с пищей",
          en: "Suitable for food contact",
        },
      },
    ],
    sizeSpecs: {
      "Qara SUN RYSE (70-li)": [
        {
          label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
          value: { az: "5.8 mm", ru: "5.8 мм", en: "5.8 mm" },
        },
        {
          label: { az: "Uzunluq", ru: "Длина", en: "Length" },
          value: { az: "230 mm", ru: "230 мм", en: "230 mm" },
        },
        {
          label: { az: "Dizayn", ru: "Дизайн", en: "Design" },
          value: {
            az: "Körüklü (bükülən) dizayn",
            ru: "Гофрированный (гнущийся) дизайн",
            en: "Flexible bendy design",
          },
        },
        {
          label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
          value: {
            az: "Qida ilə təmas üçün uyğundur",
            ru: "Подходит для контакта с пищей",
            en: "Suitable for food contact",
          },
        },
      ],
    },
  },
  {
    id: "straw-opp-cellophane",
    code: "411",
    sizeCodes: {
      "Rəngli (500-lü)": "411",
      "Qara (500-lü)": "412",
      "Ağ 6×240 (500-lü)": "613",
      "Qırmızı (500-lü)": "865",
    },
    price: 5.30,
    sizePrices: {
      "Rəngli (500-lü)": 5.30,
      "Qara (500-lü)": 5.30,
      "Ağ 6×240 (500-lü)": 5.30,
      "Qırmızı (500-lü)": 5.20,
    },
    unitLabel: {
      az: "1 paket (500 əd.) • qutuda 20 pak",
      ru: "1 уп. (500 шт.) • в кор. 20 уп.",
      en: "1 pack (500 pcs) • 20/box",
    },
    category: "straws",
    imageUrl: "/images/products/straw-opp-rengli.jpg",
    sizeImages: {
      "Rəngli (500-lü)": "/images/products/straw-opp-rengli.jpg",
      "Qara (500-lü)": "/images/products/straw-opp-qara.jpg",
      "Ağ 6×240 (500-lü)": "/images/products/straw-opp-ag.jpg",
      "Qırmızı (500-lü)": "/images/products/straw-opp-qirmizi.jpg",
    },
    illustration: "cocktail-pet-cup",
    accentTone: "white",
    customLogo: false,
    inStock: true,
    minOrder: 1,
    featuredBadge: {
      az: "OPP Salafan • 500-lü",
      en: "OPP Wrapped • 500 pcs",
      ru: "OPP упаковка • 500 шт.",
    },
    title: {
      az: "Pipet OPP Salafan (500-lü)",
      en: "OPP Cellophane-Wrapped Straws (500 pcs)",
      ru: "Трубочки в OPP плёнке (500 шт.)",
    },
    description: {
      az: "Diametr: 6 mm • Uzunluq: 230 mm. Hər biri ayrı OPP salafan qablaşdırmada, qida ilə təmas üçün uyğun gigiyenik pipetlər (500 ədəd/paket, qutuda 20 paket).",
      en: "Diameter: 6 mm • Length: 230 mm. Individually wrapped in OPP cellophane, food-contact safe hygienic straws (500 pcs/pack, 20 packs/box).",
      ru: "Диаметр: 6 мм • Длина: 230 мм. Индивидуальная упаковка OPP-целлофан для каждой трубочки, безопасно для контакта с едой (500 шт./уп., 20 уп./кор.).",
    },
    sizeDescriptions: {
      "Ağ 6×240 (500-lü)": {
        az: "Diametr: 6 mm • Uzunluq: 240 mm. Hər biri ayrı OPP salafan qablaşdırmada, qida ilə təmas üçün uyğun ağ pipetlər (500 ədəd/paket, qutuda 20 paket).",
        en: "Diameter: 6 mm • Length: 240 mm. Individually OPP cellophane-wrapped white straws suitable for food contact (500 pcs/pack, 20 packs/box).",
        ru: "Диаметр: 6 мм • Длина: 240 мм. Белые трубочки в индивидуальной OPP-плёнке, безопасные для контакта с едой (500 шт./уп., 20 уп./кор.).",
      },
      "Qırmızı (500-lü)": {
        az: "Gigiyenik fərdi OPP salafan qablaşdırmada, təhlükəsiz və keyfiyyətli qırmızı pipetlər — qida ilə təmasa tam uyğundur (500 ədəd/paket, qutuda 20 paket).",
        en: "Safe and high-quality red straws in hygienic individual OPP cellophane wrapping — suitable for food contact (500 pcs/pack, 20 packs/box).",
        ru: "Безопасные и качественные красные трубочки в индивидуальной гигиеничной OPP-плёнке, подходят для контакта с едой (500 шт./уп., 20 уп./кор.).",
      },
    },
    sizes: ["Rəngli (500-lü)", "Qara (500-lü)", "Ağ 6×240 (500-lü)", "Qırmızı (500-lü)"],
    materialInfo: {
      az: "Ø 6 mm × 230 mm • Fərdi OPP salafan",
      en: "Ø 6 mm × 230 mm • Individual OPP wrap",
      ru: "Ø 6 мм × 230 мм • Индивидуальная OPP-плёнка",
    },
    sizeMaterials: {
      "Ağ 6×240 (500-lü)": {
        az: "Ø 6 mm × 240 mm • Fərdi OPP salafan",
        en: "Ø 6 mm × 240 mm • Individual OPP wrap",
        ru: "Ø 6 мм × 240 мм • Индивидуальная OPP-плёнка",
      },
      "Qırmızı (500-lü)": {
        az: "Gigiyenik OPP salafan • Təhlükəsiz",
        en: "Hygienic OPP wrap • Food-safe",
        ru: "Гигиеничная OPP-плёнка • Безопасно",
      },
    },
    specs: [
      {
        label: { az: "Qablaşdırma", ru: "Упаковка", en: "Packaging" },
        value: {
          az: "OPP salafan (hər biri ayrı)",
          ru: "OPP-целлофан (каждая отдельно)",
          en: "OPP cellophane (individually wrapped)",
        },
      },
      {
        label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
        value: { az: "6 mm", ru: "6 мм", en: "6 mm" },
      },
      {
        label: { az: "Uzunluq", ru: "Длина", en: "Length" },
        value: { az: "230 mm", ru: "230 мм", en: "230 mm" },
      },
      {
        label: { az: "Paketdə", ru: "В упаковке", en: "Pack Quantity" },
        value: { az: "500 ədəd", ru: "500 шт.", en: "500 pcs" },
      },
      {
        label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
        value: {
          az: "Qida ilə təmas üçün uyğundur",
          ru: "Подходит для контакта с пищей",
          en: "Suitable for food contact",
        },
      },
    ],
    sizeSpecs: {
      "Ağ 6×240 (500-lü)": [
        {
          label: { az: "Qablaşdırma", ru: "Упаковка", en: "Packaging" },
          value: {
            az: "OPP salafan (hər biri ayrı)",
            ru: "OPP-целлофан (каждая отдельно)",
            en: "OPP cellophane (individually wrapped)",
          },
        },
        {
          label: { az: "Diametr", ru: "Диаметр", en: "Diameter" },
          value: { az: "6 mm", ru: "6 мм", en: "6 mm" },
        },
        {
          label: { az: "Uzunluq", ru: "Длина", en: "Length" },
          value: { az: "240 mm", ru: "240 мм", en: "240 mm" },
        },
        {
          label: { az: "Paketdə", ru: "В упаковке", en: "Pack Quantity" },
          value: { az: "500 ədəd", ru: "500 шт.", en: "500 pcs" },
        },
        {
          label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
          value: {
            az: "Qida ilə təmas üçün uyğundur",
            ru: "Подходит для контакта с пищей",
            en: "Suitable for food contact",
          },
        },
      ],
      "Qırmızı (500-lü)": [
        {
          label: { az: "Qablaşdırma", ru: "Упаковка", en: "Packaging" },
          value: {
            az: "Gigiyenik fərdi qablaşdırma (OPP salafan)",
            ru: "Гигиеничная индивидуальная упаковка (OPP)",
            en: "Hygienic individual OPP cellophane wrap",
          },
        },
        {
          label: { az: "Qida təhlükəsizliyi", ru: "Пищевая безопасность", en: "Food Safety" },
          value: {
            az: "Qida ilə təmasa uyğundur",
            ru: "Подходит для контакта с пищей",
            en: "Suitable for food contact",
          },
        },
        {
          label: { az: "Keyfiyyət", ru: "Качество", en: "Quality" },
          value: {
            az: "Təhlükəsiz və keyfiyyətli",
            ru: "Безопасно и качественно",
            en: "Safe and high quality",
          },
        },
        {
          label: { az: "Paketdə", ru: "В упаковке", en: "Pack Quantity" },
          value: { az: "500 ədəd", ru: "500 шт.", en: "500 pcs" },
        },
      ],
    },
  },
];

export function getProductById(id: string): ProductItem | undefined {
  return products.find((p) => p.id === id);
}

export function getAllProductIds(): string[] {
  return products.map((p) => p.id);
}
