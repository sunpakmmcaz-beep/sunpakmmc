import { Language } from "@/i18n/translations";

export type CategoryIconName =
  | "coffee"
  | "box"
  | "shopping-bag"
  | "cup-soda"
  | "layers"
  | "grid"
  | "sparkles"
  | "package";

export interface SubcategoryDefinition {
  id: string;
  name: Record<Language, string>;
}

export interface CategoryDefinition {
  id: string;
  canonicalCategory: string; // matches product.category
  iconName: CategoryIconName;
  imageUrl?: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  badge: Record<Language, string>;
  subcategories?: SubcategoryDefinition[];
}

export const CATEGORIES_CATALOG: CategoryDefinition[] = [
  {
    id: "all",
    canonicalCategory: "all",
    iconName: "grid",
    imageUrl: "/images/products/kraft-bag-twisted.jpg",
    name: {
      az: "Bütün Məhsullar",
      ru: "Все Товары",
      en: "All Products",
    },
    description: {
      az: "SUNPAK MMC fabrik istehsalı bütün qablaşdırma çeşidləri: kağız stəkanlar, karton qutular və kraft paketlər.",
      ru: "Полный ассортимент экологичной упаковки от фабрики SUNPAK MMC: стаканы, коробки и крафт пакеты.",
      en: "Full range of eco-friendly packaging from SUNPAK MMC factory: paper cups, boxes and kraft bags.",
    },
    badge: {
      az: "Tam Çeşid",
      ru: "Полный каталог",
      en: "Full Catalog",
    },
    subcategories: [],
  },
  {
    id: "coffee-cups",
    canonicalCategory: "coffee-cups",
    iconName: "coffee",
    imageUrl: "/images/products/hero-coffee-white.jpg",
    name: {
      az: "Kofe və Çay Stəkanları",
      ru: "Кофейные и Чайные Стаканы",
      en: "Coffee & Tea Paper Cups",
    },
    description: {
      az: "İsti içkilər üçün birqatlı və ikiqatlı (Double Wall) termo kağız stəkanlar, loqo çapı və sızdırmaz qapaqlar.",
      ru: "Однослойные и двухслойные термостаканы для горячих напитков с полноцветной печатью логотипа и крышками.",
      en: "Single and double wall thermal paper cups for hot beverages with custom branding and leak-proof lids.",
    },
    badge: {
      az: "120+ Çeşid",
      ru: "120+ Видов",
      en: "120+ Types",
    },
    subcategories: [],
  },
  {
    id: "cardboard-boxes",
    canonicalCategory: "cardboard-boxes",
    iconName: "box",
    imageUrl: "/images/products/hero-pizza-white.jpg",
    name: {
      az: "Fast-food və Karton Qutular",
      ru: "Коробки для Фаст-фуда и Пиццы",
      en: "Fast-Food & Cardboard Boxes",
    },
    description: {
      az: "Pizza, burger, kartof fri və naqqets üçün ekoloji təmiz, yağadavamlı xrom-erzats və kraft karton qutular.",
      ru: "Экологичные жиростойкие картонные коробки для пиццы, бургеров, картофеля фри и наггетсов.",
      en: "Eco-friendly grease-resistant cardboard boxes for pizza, burgers, French fries and takeout.",
    },
    badge: {
      az: "65+ Ölçü",
      ru: "65+ Размеров",
      en: "65+ Sizes",
    },
    subcategories: [],
  },
  {
    id: "kraft-bags",
    canonicalCategory: "kraft-bags",
    iconName: "shopping-bag",
    imageUrl: "/images/products/hero-bag-white.jpg",
    name: {
      az: "Kraft Çantalar və Paketlər",
      ru: "Крафт Пакеты с Ручками",
      en: "Kraft Bags & Packaging",
    },
    description: {
      az: "Bükmə və yastı qulplu, yüksək daşıma gücünə malik qəhvəyi və ağ kraft kağız paketlər, fərdi loqo çapı imkanı.",
      ru: "Крафт пакеты с кручеными и плоскими ручками для ресторанов, магазинов одежды и доставки.",
      en: "Kraft paper bags with twisted and flat handles for restaurants, takeaway and retail boutiques.",
    },
    badge: {
      az: "60+ Növ",
      ru: "60+ Видов",
      en: "60+ Styles",
    },
    subcategories: [],
  },
  {
    id: "cocktail-cups",
    canonicalCategory: "cocktail-cups",
    iconName: "cup-soda",
    imageUrl: "/images/products/hero-pet-white.jpg",
    name: {
      az: "Soyuq İçki və Kokteyl Qabları",
      ru: "Стаканы для Холодных Напитков",
      en: "Cold Drink & Cocktail Cups",
    },
    description: {
      az: "Soyuq kofe, limonad, smuzi və kokteyllər üçün şəffaf PET stəkanlar və günbəz/düz qapaqlar.",
      ru: "Кристально прозрачные ПЭТ стаканы и купольные крышки для холодного кофе, смузи, лимонадов и коктейлей.",
      en: "Crystal clear PET cups and dome/flat lids for iced coffee, smoothies, fresh juices and cocktails.",
    },
    badge: {
      az: "30+ Çeşid",
      ru: "30+ Видов",
      en: "30+ Options",
    },
    subcategories: [],
  },
  {
    id: "straws",
    canonicalCategory: "straws",
    iconName: "sparkles",
    imageUrl: "/images/products/straws-artistic-white.jpg",
    name: {
      az: "Pipetlər (İçki Çubuqları)",
      ru: "Трубочки для напитков (Пипеты)",
      en: "Drinking Straws",
    },
    description: {
      az: "Artistik, Frozen Moxito, Jumbo 10mm, körüklü elastik, kağızlı və OPP salafanlı gigiyenik pipet çeşidləri.",
      ru: "Трубочки Артистик, Мохито, Джамбо 10 мм, гофрированные, в бумажной и OPP-упаковке.",
      en: "Artistic, Frozen Mojito, Jumbo 10mm, bendy, paper-wrapped and OPP-wrapped hygienic drinking straws.",
    },
    badge: {
      az: "22+ Çeşid",
      ru: "22+ Вида",
      en: "22+ Options",
    },
    subcategories: [],
  },
  {
    id: "accessories",
    canonicalCategory: "accessories",
    iconName: "layers",
    imageUrl: "/images/products/cup-holder-white.jpg",
    name: {
      az: "Qapaqlar, Kağızlar və Tutacaqlar",
      ru: "Крышки, Бумага и Держатели",
      en: "Lids, Wrapping Paper & Holders",
    },
    description: {
      az: "Dönər və Velginski kağızları, stəkan daşıyıcı altlıqlar, termotutacaqlar, qapaqlar və kağız pipetlər.",
      ru: "Бумага для донера и Вельгинский, подстаканники на 2 и 4 стакана, крышки и бумажные трубочки.",
      en: "Doner & Velginski wrapping paper, 2- and 4-cup drink trays, lids, sleeves and paper straws.",
    },
    badge: {
      az: "40+ Çeşid",
      ru: "40+ Аксессуаров",
      en: "40+ Accessories",
    },
    subcategories: [],
  },
];

export const DEFAULT_ASSIGNABLE_CATEGORIES: CategoryDefinition[] =
  CATEGORIES_CATALOG.filter((c) => c.id !== "all");

export function getAllCategoryEntry(): CategoryDefinition {
  return CATEGORIES_CATALOG[0];
}

export function resolveCategory(
  slug: string,
  customCategories?: CategoryDefinition[]
): CategoryDefinition {
  const pool = [
    getAllCategoryEntry(),
    ...(customCategories && customCategories.length > 0
      ? customCategories.filter((c) => c.id !== "all")
      : DEFAULT_ASSIGNABLE_CATEGORIES),
  ];

  const normalized = (slug || "").toLowerCase().trim();
  if (normalized === "fast-food" || normalized === "pizza-boxes") {
    return pool.find((c) => c.id === "cardboard-boxes") || pool[0];
  }
  if (normalized === "cold-cups") {
    return pool.find((c) => c.id === "cocktail-cups") || pool[0];
  }
  const found = pool.find(
    (c) => c.id === normalized || c.canonicalCategory === normalized
  );
  return found || pool[0];
}

export function getLocalizedValue(
  record: Partial<Record<Language, string>> | string | undefined,
  language: Language,
  fallback: string = ""
): string {
  if (!record) return fallback;
  if (typeof record === "string") return record || fallback;
  return record[language] || record.az || record.ru || record.en || fallback;
}

const TRANSLIT_MAP: Record<string, string> = {
  ə: "e",
  ö: "o",
  ü: "u",
  ş: "s",
  ç: "c",
  ğ: "g",
  ı: "i",
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

export function slugifyCategory(input: string, prefix: string = "cat"): string {
  const normalized = (input || "")
    .toLowerCase()
    .split("")
    .map((ch) => TRANSLIT_MAP[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return normalized || `${prefix}-${Date.now().toString(36)}`;
}
