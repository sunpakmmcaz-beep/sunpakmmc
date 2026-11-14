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

export const products: ProductItem[] = [
  {
    id: "12oz-coffee-cup-logo",
    code: "3738",
    price: 0.065,
    category: "coffee-cups",
    imageUrl: "/images/products/hero-coffee-white.jpg",
    illustration: "coffee-cup-logo",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Ən Çox Satılan",
      en: "Best Seller",
      ru: "Хит продаж",
    },
    title: {
      az: "12 oz Kofe Stəkanı - Loqolu",
      en: "12 oz Coffee Cup - Custom Logo",
      ru: "Кофейный стакан 12 oz - С логотипом",
    },
    description: {
      az: "İsti içkilər üçün sızdırmaz yüksək sıxlıqlı kağız stəkan. Sizin brendinizin tam rəngli loqotipi ilə istehsal olunur.",
      en: "Leak-proof high-density paper cup for hot beverages. Manufactured with full-color custom printing of your brand logo.",
      ru: "Герметичный плотный бумажный стакан для горячих напитков. Производится с полноцветной печатью вашего логотипа.",
    },
    sizes: ["250ml", "300ml", "400ml"],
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
    price: 0.12,
    category: "cardboard-boxes",
    imageUrl: "/images/products/french-fries-white.jpg",
    illustration: "fries-box",
    accentTone: "white",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    title: {
      az: "Kartof Fri və Naggets Qutusu",
      en: "French Fries & Nuggets Scoop Box",
      ru: "Упаковка для картофеля фри и наггетсов",
    },
    description: {
      az: "Rahat tutulan erqonomik dizaynlı kartof fri cibləri və naggets qutuları. Parlaq rəngli loqo çapı mümkündür.",
      en: "Ergonomic stand-up fry scoops and nugget boxes engineered for crispness and vibrant full-color brand printing.",
      ru: "Удобные картонные кармашки для картофеля фри и боксы для наггетсов с возможностью яркой брендированной печати.",
    },
    sizes: ["Kiçik (90q)", "Orta (130q)", "Böyük (170q)"],
    materialInfo: {
      az: "250-280 qr/m² xrom-erzats / kraft",
      en: "250-280 gsm food-safe paperboard",
      ru: "250-280 г/м² целлюлозный пищевой картон",
    },
  },
  {
    id: "kraft-bag-twisted",
    code: "3743",
    price: 0.28,
    category: "kraft-bags",
    imageUrl: "/images/products/hero-bag-white.jpg",
    illustration: "kraft-bag-twisted",
    accentTone: "kraft",
    customLogo: true,
    inStock: true,
    minOrder: 250,
    featuredBadge: {
      az: "Eko Seçim",
      en: "Eco Choice",
      ru: "Эко Выбор",
    },
    title: {
      az: "Burulmuş Qulplu Kraft Çanta - Loqolu",
      en: "Twisted-Handle Kraft Bag - Custom Logo",
      ru: "Крафт-пакет с кручеными ручками - С логотипом",
    },
    description: {
      az: "Yüksək ağırlığa davamlı burulmuş kağız qulplu kraft çantalar. Restoran çatdırılması və butiklər üçün idealdır.",
      en: "Heavy-duty kraft paper bags with reinforced twisted handles. Ideal for restaurant takeaway, bakeries, and retail boutiques.",
      ru: "Прочные крафт-пакеты с укрепленными кручеными ручками. Идеальны для доставки из ресторанов, пекарен и магазинов.",
    },
    sizes: ["22x12x28 sm", "26x14x32 sm", "32x18x40 sm"],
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
    price: 0.12,
    category: "cocktail-cups",
    imageUrl: "/images/products/hero-pet-white.jpg",
    illustration: "cocktail-pet-cup",
    accentTone: "navy",
    customLogo: true,
    inStock: true,
    minOrder: 500,
    featuredBadge: {
      az: "Yay Mövsümü",
      en: "Cold Drinks",
      ru: "Холодные напитки",
    },
    title: {
      az: "Şəffaf PET Kokteyl və Айс-Kofe Stəkanı",
      en: "Crystal Clear PET Cocktail & Iced Coffee Cup",
      ru: "Прозрачный PET стакан для коктейлей и айс-кофе",
    },
    description: {
      az: "Limonad, smuzi, milkşeyk və soyuq kofe üçün kristal şəffaf plastik stəkanlar (qübbə və ya düz qapaqla).",
      en: "Ultra-clear shatterproof PET cups with dome or flat straw-slot lids for iced lattes, smoothies, and lemonades.",
      ru: "Кристально прозрачные плотные ПЭТ-стаканы с купольной или плоской крышкой для смузи, лимонадов и айс-кофе.",
    },
    sizes: ["300ml", "400ml", "500ml"],
    materialInfo: {
      az: "Qida üçün 100% təmiz PET plastik",
      en: "100% Virgin food-grade PET plastic",
      ru: "100% Первичный пищевой ПЭТ пластик",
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
