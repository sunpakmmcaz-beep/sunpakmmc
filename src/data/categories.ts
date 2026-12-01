export interface CategoryDefinition {
  id: string;
  canonicalCategory: string; // matches product.category
  iconName: "coffee" | "box" | "shopping-bag" | "cup-soda" | "layers" | "grid";
  name: {
    az: string;
    ru: string;
    en: string;
  };
  description: {
    az: string;
    ru: string;
    en: string;
  };
  badge: {
    az: string;
    ru: string;
    en: string;
  };
}

export const CATEGORIES_CATALOG: CategoryDefinition[] = [
  {
    id: "all",
    canonicalCategory: "all",
    iconName: "grid",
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
  },
  {
    id: "coffee-cups",
    canonicalCategory: "coffee-cups",
    iconName: "coffee",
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
  },
  {
    id: "cardboard-boxes",
    canonicalCategory: "cardboard-boxes",
    iconName: "box",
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
  },
  {
    id: "kraft-bags",
    canonicalCategory: "kraft-bags",
    iconName: "shopping-bag",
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
  },
  {
    id: "cocktail-cups",
    canonicalCategory: "cocktail-cups",
    iconName: "cup-soda",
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
  },
  {
    id: "straws",
    canonicalCategory: "straws",
    iconName: "cup-soda",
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
  },
  {
    id: "accessories",
    canonicalCategory: "accessories",
    iconName: "layers",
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
  },
];

export function resolveCategory(slug: string): CategoryDefinition {
  const normalized = (slug || "").toLowerCase().trim();
  if (normalized === "fast-food" || normalized === "pizza-boxes") {
    return CATEGORIES_CATALOG.find((c) => c.id === "cardboard-boxes")!;
  }
  if (normalized === "cold-cups") {
    return CATEGORIES_CATALOG.find((c) => c.id === "cocktail-cups")!;
  }
  const found = CATEGORIES_CATALOG.find((c) => c.id === normalized);
  return found || CATEGORIES_CATALOG[0];
}

