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
      az: "SUNPAK MMC tam qablaşdırma və HoReCa kataloqu: stəkanlar, qutular, kraft paketlər, pipetlər və birdəfəlik qablar.",
      ru: "Полный каталог упаковки и HoReCa товаров SUNPAK MMC: стаканы, коробки, пакеты, трубочки и одноразовая посуда.",
      en: "Full SUNPAK MMC packaging & HoReCa catalog: cups, boxes, kraft bags, straws and disposable tableware.",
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
      az: "İsti içkilər üçün birqatlı və ikiqatlı (Double Wall) karton stəkanlar, qapaqlar və stəkan tutacaqları (holder).",
      ru: "Однослойные и двухслойные (Double Wall) бумажные стаканы для горячих напитков, крышки и держатели (холдеры).",
      en: "Single and double wall paper cups for hot drinks, leak-proof lids and cup holders.",
    },
    badge: {
      az: "Stəkan & Qapaq",
      ru: "Стаканы и крышки",
      en: "Cups & Lids",
    },
    subcategories: [
      {
        id: "paper-cups",
        name: {
          az: "Kağız Stəkanlar (8–16 oz)",
          ru: "Бумажные стаканы (8–16 oz)",
          en: "Paper Cups (8–16 oz)",
        },
      },
      {
        id: "lids-holders",
        name: {
          az: "Qapaqlar və Stəkan Tutacaqları",
          ru: "Крышки и держатели (Холдеры)",
          en: "Lids & Cup Holders",
        },
      },
    ],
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
      az: "Soyuq kofe, limonad, smuzi və kokteyllər üçün şəffaf PET stəkanlar, qapaqlı kokteyl qabları və Fuje stəkanlar.",
      ru: "Прозрачные ПЭТ стаканы, коктейльные стаканы с крышками и бокалы Фуже для холодного кофе и напитков.",
      en: "Crystal clear PET cups, lidded cocktail cups and Fuje tumblers for iced coffee, juices and smoothies.",
    },
    badge: {
      az: "PET & Fuje",
      ru: "ПЭТ и Фуже",
      en: "PET & Cold Cups",
    },
    subcategories: [
      {
        id: "pet-cups",
        name: {
          az: "PET və Kokteyl Stəkanları",
          ru: "ПЭТ и коктейльные стаканы",
          en: "PET & Cocktail Cups",
        },
      },
      {
        id: "fuje-cups",
        name: {
          az: "Fuje Stəkanlar (300 / 500 ml)",
          ru: "Стаканы Фуже (Fuje)",
          en: "Fuje Tumblers",
        },
      },
    ],
  },
  {
    id: "cardboard-boxes",
    canonicalCategory: "cardboard-boxes",
    iconName: "box",
    imageUrl: "/images/products/hero-pizza-white.jpg",
    name: {
      az: "Pizza, Fast-Food və Qutular",
      ru: "Коробки для Пиццы и Фаст-фуда",
      en: "Pizza, Fast-Food & Boxes",
    },
    description: {
      az: "İtalyan və standart pizza qutuları, pide, burger, kartof fri, naqqets, tort, paxlava və qida karobkaları.",
      ru: "Коробки для пиццы, пиде, бургеров, картофеля фри, наггетсов, тортов, пахлавы и пищевые боксы.",
      en: "Pizza and pide boxes, burger, fries and nuggets cartons, cake, baklava and food packaging boxes.",
    },
    badge: {
      az: "Qutular & Fast-food",
      ru: "Коробки и фаст-фуд",
      en: "Food Boxes",
    },
    subcategories: [
      {
        id: "pizza-pide",
        name: {
          az: "Pizza və Pide Qutuları",
          ru: "Коробки для пиццы и пиде",
          en: "Pizza & Pide Boxes",
        },
      },
      {
        id: "burger-fries",
        name: {
          az: "Burger, Fri və Naqqets Qutuları",
          ru: "Коробки для бургеров, фри и наггетсов",
          en: "Burger, Fries & Nuggets",
        },
      },
      {
        id: "cake-dessert-boxes",
        name: {
          az: "Tort, Paxlava və Qida Karobkaları",
          ru: "Коробки для тортов, пахлавы и упаковки",
          en: "Cake, Baklava & Food Cartons",
        },
      },
    ],
  },
  {
    id: "kraft-bags",
    canonicalCategory: "kraft-bags",
    iconName: "shopping-bag",
    imageUrl: "/images/products/hero-bag-white.jpg",
    name: {
      az: "Çantalar, Qida Kağızları və Paketlər",
      ru: "Крафт-Пакеты, Бумага и Зип-Пакеты",
      en: "Kraft Bags, Food Paper & Pouches",
    },
    description: {
      az: "Kraft və tort çantaları, dönər, lavaş və təndir üçün Velginski kağızları, perqament, jelatin və Zipper paketlər.",
      ru: "Крафт-пакеты и сумки для тортов, бумага для донера/лаваша/выпечки, целлофановые и зип-пакеты.",
      en: "Kraft & cake carry bags, doner/lavash/bakery wrapping paper, cellophane & zipper pouches.",
    },
    badge: {
      az: "Çanta & Kağız",
      ru: "Пакеты и бумага",
      en: "Bags & Paper",
    },
    subcategories: [
      {
        id: "bags",
        name: {
          az: "Kraft və Tort Çantaları",
          ru: "Крафт и тортовые пакеты",
          en: "Kraft & Cake Bags",
        },
      },
      {
        id: "food-papers",
        name: {
          az: "Dönər, Lavaş və Velginski Kağızları",
          ru: "Бумага для донера, лаваша и выпечки",
          en: "Doner, Lavash & Baking Paper",
        },
      },
      {
        id: "jelly-zipper",
        name: {
          az: "Jelatin və Zipper Paketlər",
          ru: "Целлофановые и зип-пакеты",
          en: "Cellophane & Zipper Bags",
        },
      },
    ],
  },
  {
    id: "straws",
    canonicalCategory: "straws",
    iconName: "sparkles",
    imageUrl: "/images/products/straws-artistic-white.jpg",
    name: {
      az: "Pipetlər (Plastik və Karton)",
      ru: "Трубочки (Пластиковые и Картонные)",
      en: "Drinking Straws (Plastic & Paper)",
    },
    description: {
      az: "Artistik, Frozen Moxito, Jumbo 10mm, körüklü, fərdi kağızlı, OPP salafanlı plastik və ekoloji karton pipetlər.",
      ru: "Трубочки Артистик, Мохито, Джамбо 10 мм, гофрированные, в бумажной и OPP-упаковке, картонные эко-трубочки.",
      en: "Artistic, Mojito, Jumbo 10mm, bendy, paper-wrapped, OPP-wrapped plastic straws and eco paper straws.",
    },
    badge: {
      az: "35+ Çeşid",
      ru: "35+ Видов",
      en: "35+ Options",
    },
    subcategories: [
      {
        id: "plastic-straws",
        name: {
          az: "Plastik Pipetlər (Moxito, Artistik, OPP)",
          ru: "Пластиковые трубочки",
          en: "Plastic Straws",
        },
      },
      {
        id: "paper-straws",
        name: {
          az: "Ekoloji Karton Pipetlər",
          ru: "Эко картонные трубочки",
          en: "Eco Paper Straws",
        },
      },
    ],
  },
  {
    id: "cutlery-tableware",
    canonicalCategory: "cutlery-tableware",
    iconName: "layers",
    imageUrl: "/images/products/cup-holder-white.jpg",
    name: {
      az: "Birdəfəlik Çəngəl-Bıçaq və Qablar",
      ru: "Одноразовые Приборы и Посуда",
      en: "Disposable Cutlery & Tableware",
    },
    description: {
      az: "Restoran və çatdırılma üçün Bio, Eko və Kristal birdəfəlik çəngəl, qaşıq, bıçaqlar, tort qabları və stendlər.",
      ru: "Одноразовые вилки, ложки, ножи (Bio / Eko / Kristal), кондитерские подставки и контейнеры для тортов.",
      en: "Disposable forks, spoons, knives (Bio / Eco / Crystal), cake containers and pastry stands.",
    },
    badge: {
      az: "Qab-Qacaq & Bio",
      ru: "Приборы и Bio",
      en: "Cutlery & Trays",
    },
    subcategories: [
      {
        id: "cutlery",
        name: {
          az: "Çəngəl, Qaşıq və Bıçaqlar",
          ru: "Вилки, ложки и ножи",
          en: "Forks, Spoons & Knives",
        },
      },
      {
        id: "dessert-trays",
        name: {
          az: "Tort Qabları və Stendlər",
          ru: "Контейнеры и подставки для тортов",
          en: "Cake Containers & Stands",
        },
      },
    ],
  },
  {
    id: "horeca-accessories",
    canonicalCategory: "horeca-accessories",
    iconName: "package",
    imageUrl: "/images/products/pizza-parchment-white.jpg",
    name: {
      az: "HoReCa Aksesuarları, Streç və Şişlər",
      ru: "HoReCa Аксессуары, Пленка и Шпажки",
      en: "HoReCa Accessories, Film & Skewers",
    },
    description: {
      az: "Taxta çöp şişlər, adana və burger çubuqları, bambuk dekorlar, qida streçi, əlcəklər, şar/lolipop çubuqları.",
      ru: "Деревянные шпажки и палочки для бургеров, бамбуковый декор, пищевая стретч-пленка, перчатки, палочки для шаров.",
      en: "Wooden skewers, burger picks, bamboo decor, food stretch film, gloves, balloon & lollipop sticks.",
    },
    badge: {
      az: "HoReCa & Mətbəx",
      ru: "HoReCa и кухня",
      en: "HoReCa Supply",
    },
    subcategories: [
      {
        id: "skewers-decor",
        name: {
          az: "Çöp Şiş, Burger Çubuqları və Dekor",
          ru: "Шпажки, палочки для бургеров и декор",
          en: "Skewers, Burger Picks & Decor",
        },
      },
      {
        id: "stretch-film",
        name: {
          az: "Qida Streçi (Stretch Film)",
          ru: "Пищевая стретч-пленка",
          en: "Food Stretch Film",
        },
      },
      {
        id: "balloon-lollipop",
        name: {
          az: "Şar və Lolipop Çubuqları",
          ru: "Палочки для шаров и леденцов",
          en: "Balloon & Lollipop Sticks",
        },
      },
      {
        id: "horeca-hygiene",
        name: {
          az: "Əlcək, Nəm Salfet, Qəhvə Çubuğu və S.",
          ru: "Перчатки, салфетки, размешиватели и др.",
          en: "Gloves, Wipes, Stirrers & Misc",
        },
      },
      {
        id: "horeca-spices",
        name: {
          az: "Ədviyyatlar (HoReCa)",
          ru: "Специи (HoReCa)",
          en: "Spices (HoReCa)",
        },
      },
    ],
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
  if (normalized === "accessories") {
    return pool.find((c) => c.id === "horeca-accessories") || pool[0];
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
