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

export interface ProductItem {
  id: string;
  code: string;
  price: number; // In AZN
  sizePrices?: Record<string, number>; // Per-size price in AZN
  priceIncludesLogo?: boolean; // Whether listed price includes custom logo printing
  unitLabel?: Record<Language, string>; // Custom unit label (e.g. "1 kq üçün")
  category: Exclude<CategoryId, "all">;
  imageUrl: string;
  illustration: ProductIllustrationType;
  accentTone: "kraft" | "white" | "navy";
  customLogo: boolean;
  featuredBadge?: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  sizes: string[];
  materialInfo: Record<Language, string>;
  inStock?: boolean;
  minOrder?: number;
}

export function getProductPrice(product: ProductItem, size?: string): number {
  if (size && product.sizePrices && product.sizePrices[size] !== undefined) {
    return product.sizePrices[size];
  }
  return product.price;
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
    id: "double-wall-kraft-cup",
    code: "3737",
    price: 0.11,
    category: "coffee-cups",
    imageUrl: "/images/products/double-wall-white.jpg",
    illustration: "double-wall-cup",
    accentTone: "navy",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "İkiqatlı Termo",
      en: "Double Wall",
      ru: "Двухслойный",
    },
    title: {
      az: "İkiqatlı (Double Wall) Kofe Stəkanı",
      en: "Double Wall Insulated Coffee Cup",
      ru: "Двухслойный (Double Wall) кофейный стакан",
    },
    description: {
      az: "Əli yandırmayan ikiqat divarlı premium stəkanlar. Həm təbii kraft, həm də fərdi dizaynlı çap seçimi ilə.",
      en: "Heat-insulated double-wall premium cups that keep hands cool and coffee hot. Available in natural kraft or full custom print.",
      ru: "Термостойкие двухслойные стаканы премиум-класса, не обжигающие руки. Доступны в крафте или с индивидуальным дизайном.",
    },
    sizes: ["180ml", "250ml", "350ml", "450ml"],
    materialInfo: {
      az: "2 qat 300 qr/m² selüloz karton",
      en: "Dual-layer 300 gsm virgin paperboard",
      ru: "2 слоя целлюлозного картона 300 г/м²",
    },
  },
  {
    id: "ripple-wall-cup",
    code: "3739",
    price: 0.095,
    category: "coffee-cups",
    imageUrl: "/images/products/ripple-wall-white.jpg",
    illustration: "ripple-cup",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    title: {
      az: "Qofro (Ripple Wall) Kofe Stəkanı",
      en: "Ripple Wall Corrugated Coffee Cup",
      ru: "Гофрированный стакан (Ripple Wall)",
    },
    description: {
      az: "Xarici qabırğalı qofro qat sayəsində maksimum istilik izolyasiyası və estetik eko-kraft görünüş.",
      en: "Textured corrugated outer wrap providing superior thermal protection, secure grip, and an authentic eco-kraft look.",
      ru: "Внешний гофрированный слой обеспечивает максимальную теплоизоляцию и стильный эко-крафт внешний вид.",
    },
    sizes: ["200ml", "250ml", "350ml", "400ml"],
    materialInfo: {
      az: "Mikro-qofro kraft + qida kartonu",
      en: "Micro-flute kraft wrap + food board",
      ru: "Микрогофрокрафт + пищевой картон",
    },
  },
  {
    id: "custom-pizza-box",
    code: "3741",
    price: 0.38,
    category: "cardboard-boxes",
    imageUrl: "/images/products/hero-pizza-white.jpg",
    illustration: "pizza-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 200,
    featuredBadge: {
      az: "İstehsalçı Qiyməti",
      en: "Factory Direct",
      ru: "От фабрики",
    },
    title: {
      az: "Karton Pizza Qutusu - Loqolu",
      en: "Corrugated Pizza Box - Custom Logo",
      ru: "Картонная коробка для пиццы - С логотипом",
    },
    description: {
      az: "İstiliyi saxlayan 3 qatlı mikroqofro kartondan ağ və ya qəhvəyi kraft pizza qutuları. Üzərinə restoran loqosu çap edilir.",
      en: "Heat-retaining 3-layer E-flute corrugated pizza boxes in white or natural kraft with custom restaurant branding.",
      ru: "Прочные трехслойные коробки из микрогофрокартона (белые или бурый крафт) с печатью логотипа вашей пиццерии.",
    },
    sizes: ["25 sm", "30 sm", "33 sm", "40 sm"],
    materialInfo: {
      az: "E-flute 3 qatlı mikroqofro karton",
      en: "E-flute 3-ply corrugated cardboard",
      ru: "Трехслойный микрогофрокартон марки Т-24",
    },
  },
  {
    id: "kraft-burger-box",
    code: "3740",
    price: 0.16,
    category: "cardboard-boxes",
    imageUrl: "/images/products/burger-box-white.jpg",
    illustration: "burger-box",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Yağburaxmayan",
      en: "Grease-Resistant",
      ru: "Жиростойкая",
    },
    title: {
      az: "Kraft Burger Qutusu - Loqolu",
      en: "Kraft Clamshell Burger Box - Custom Logo",
      ru: "Крафт-коробка для бургера - С логотипом",
    },
    description: {
      az: "Yağ və nəmə davamlı daxili qatlı, möhkəm kilidli burger qutuları. Fast-food şəbəkələri üçün fərdi çapla.",
      en: "Grease-resistant laminated interior with sturdy snap-lock closure. Custom printed for burger bars and fast-food brands.",
      ru: "Самосборные бургер-боксы с жиростойким внутренним слоем и надежным замком. Печать логотипа под заказ.",
    },
    sizes: ["10x10x8 sm", "12x12x9 sm", "14x14x10 sm"],
    materialInfo: {
      az: "Təbii Kraft karton (yağadavamlı)",
      en: "Virgin Kraft board (grease-proof)",
      ru: "Крафт-картон с жиростойкой барьерной защитой",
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
    id: "kraft-bag-flat-takeaway",
    code: "3744",
    price: 0.22,
    category: "kraft-bags",
    imageUrl: "/images/products/kraft-bag-flat-white.jpg",
    illustration: "kraft-bag-flat",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    title: {
      az: "Dibi Geniş Çatdırılma Kraft Paketi",
      en: "Wide-Gusset Takeaway Kraft Bag",
      ru: "Крафт-пакет с широким дном для доставки",
    },
    description: {
      az: "Burger, suşi və yemək konteynerlərinin üfüqi vəziyyətdə aşmadan daşınması üçün geniş dibli kraft paketlər.",
      en: "Extra-wide bottom gusset engineered to hold meal containers, burger boxes, and cup carriers completely flat during delivery.",
      ru: "Специальные крафт-пакеты с широким прямоугольным дном для устойчивой транспортировки контейнеров и ланч-боксов.",
    },
    sizes: ["24x18x28 sm", "28x20x32 sm", "32x22x35 sm"],
    materialInfo: {
      az: "Yüksək möhkəmlikli təbii kraft kağız",
      en: "High-tensile virgin kraft paper",
      ru: "Высокопрочная первичная крафт-бумага",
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
    id: "paper-cold-cocktail-cup",
    code: "3746",
    price: 0.09,
    category: "cocktail-cups",
    imageUrl: "/images/products/paper-cold-cup-white.jpg",
    illustration: "cocktail-paper-cup",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    title: {
      az: "Kağız Kokteyl və Milkşeyk Stəkanı - Loqolu",
      en: "Double-PE Paper Milkshake & Cocktail Cup",
      ru: "Бумажный стакан для коктейлей и милкшейков",
    },
    description: {
      az: "Kondensata qarşı ikiqat PE izolyasiyalı kağız stəkanlar. Soyuq qazlı içkilər və dondurmalı kokteyllər üçün.",
      en: "Double-sided PE coated paper cups preventing condensation softening. Perfect for milkshakes and cold fountain drinks.",
      ru: "Бумажные стаканы с двухсторонней ламинацией против конденсата. Отлично подходят для милкшейков и прохладительных напитков.",
    },
    sizes: ["300ml", "400ml", "500ml"],
    materialInfo: {
      az: "İkitərəfli PE laminasiyalı karton",
      en: "Double-PE laminated paperboard",
      ru: "Картон с двухсторонней PE ламинацией",
    },
  },
  {
    id: "cardboard-cup-holder",
    code: "3747",
    price: 0.14,
    category: "accessories",
    imageUrl: "/images/products/cup-holder-white.jpg",
    illustration: "cup-holder",
    accentTone: "kraft",
    customLogo: false,
    inStock: true,
    minOrder: 250,
    title: {
      az: "Karton Stəkan Tutacağı (Cup Holder)",
      en: "Molded Pulp & Cardboard Cup Carrier",
      ru: "Картонный держатель для стаканов (Капхолдер)",
    },
    description: {
      az: "2 və ya 4 ədəd kofe və kokteyl stəkanını təhlükəsiz daşımaq üçün möhkəm preslənmiş karton altlıqlar.",
      en: "Sturdy 2-cup and 4-cup carriers providing secure stability for takeaway hot and cold beverage orders.",
      ru: "Надежные картонные переноски-держатели на 2 и 4 стакана для удобной выдачи заказов навынос и доставки.",
    },
    sizes: ["2 Yerli", "4 Yerli"],
    materialInfo: {
      az: "Preslənmiş eko-karton / mikroqofro",
      en: "Recycled molded fiber / micro-flute",
      ru: "Формованное бумажное волокно / микрогофра",
    },
  },
  {
    id: "cup-lids-and-sleeves",
    code: "3748",
    price: 0.035,
    category: "accessories",
    imageUrl: "/images/products/cup-lids-white.jpg",
    illustration: "cup-lids",
    accentTone: "navy",
    customLogo: true,
    inStock: true,
    minOrder: 1000,
    title: {
      az: "Stəkan Qapaqları və Karton Manjetlər (Sleeve)",
      en: "Sip-Through Cup Lids & Branded Kraft Sleeves",
      ru: "Крышки для стаканов и картонные манжеты (Капсливы)",
    },
    description: {
      az: "Bütün standart stəkan ölçülərinə tam oturan sızdırmaz qapaqlar (ağ, qara) və loqolu kraft stəkan kəmərləri.",
      en: "Tight-fitting ergonomic sip lids (black, white) paired with custom-printed corrugated heat sleeves.",
      ru: "Плотно прилегающие крышки с питейником (черные, белые) и брендированные картонные термопояса на стаканы.",
    },
    sizes: ["Ø 70mm (4oz)", "Ø 80mm (8oz)", "Ø 90mm (12-16oz)"],
    materialInfo: {
      az: "Qida polistirolu (PS) & Kraft karton",
      en: "Food-grade PS & Corrugated Kraft",
      ru: "Пищевой полистирол (PS) и гофрокрафт",
    },
  },
];

export function getProductById(id: string): ProductItem | undefined {
  return products.find((p) => p.id === id);
}

export function getAllProductIds(): string[] {
  return products.map((p) => p.id);
}
