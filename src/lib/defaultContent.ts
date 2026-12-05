import { ProductItem, products as initialProducts } from "@/data/products";
import { faqs as initialFaqs, FaqItem } from "@/data/faqs";
import {
  CategoryDefinition,
  DEFAULT_ASSIGNABLE_CATEGORIES,
} from "@/data/categories";
import { Language } from "@/i18n/translations";

export interface ContactSettings {
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  address: Record<Language, string>;
  locationDetail: Record<Language, string>;
  coordinates: string;
  mapsUrl: string;
  workingHours: Record<Language, string>;
}

export interface HeroSettings {
  badge: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  stats: {
    dailyProduction: { value: string; label: Record<Language, string> };
    corporateClients: { value: string; label: Record<Language, string> };
    deliveryHours: { value: string; label: Record<Language, string> };
    foodSafety: { value: string; label: Record<Language, string> };
  };
  catalogBtn: Record<Language, string>;
  calcBtn: Record<Language, string>;
}

export interface CalculatorCategory {
  id: string;
  name: Record<Language, string>;
  basePrice: number;
  minQty: number;
  sizes: string[];
}

export interface CalculatorPrintOption {
  id: string;
  name: Record<Language, string>;
  surcharge: number;
}

export interface CalculatorSettings {
  categories: CalculatorCategory[];
  printOptions: CalculatorPrintOption[];
  note: Record<Language, string>;
}

export interface BrandingStep {
  number: string;
  title: Record<Language, string>;
  desc: Record<Language, string>;
}

export interface BrandingSettings {
  badge: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  steps: BrandingStep[];
}

export interface VideoItem {
  id: string;
  url: string;
  title: Record<Language, string>;
  duration?: string;
}

export interface AboutSettings {
  badge: Record<Language, string>;
  title: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
  features: Array<{
    title: Record<Language, string>;
    desc: Record<Language, string>;
  }>;
  videos?: VideoItem[];
}

export interface PartnerItem {
  id: string;
  name: string;
  tag: Record<Language, string>;
  logoUrl?: string;
}

export interface PartnersSettings {
  badge: Record<Language, string>;
  title: Record<Language, string>;
  items: PartnerItem[];
}

export interface FooterSettings {
  companyTagline: Record<Language, string>;
  description: Record<Language, string>;
  copyright: string;
}

export interface SiteContent {
  contacts: ContactSettings;
  hero: HeroSettings;
  products: ProductItem[];
  categories: CategoryDefinition[];
  partners: PartnersSettings;
  faqs: FaqItem[];
  calculator: CalculatorSettings;
  branding: BrandingSettings;
  about: AboutSettings;
  footer: FooterSettings;
  adminPassword?: string;
  updatedAt: string;
}

export const defaultSiteContent: SiteContent = {
  contacts: {
    phonePrimary: "+994 50 795 17 87",
    phoneSecondary: "+994 55 395 17 87",
    whatsappNumber: "994507951787",
    email: "info@sunpak.az",
    address: {
      az: "Bakı şəhəri, Azərbaycan",
      en: "Baku city, Azerbaijan",
      ru: "г. Баку, Азербайджан",
    },
    locationDetail: {
      az: "Baş Ofis və Müştəri Xidmətləri Mərkəzi",
      en: "Head Office & Customer Service Center",
      ru: "Главный офис и отдел обслуживания клиентов",
    },
    coordinates: "40°24'55.8\"N 49°50'56.4\"E",
    mapsUrl:
      "https://www.google.com/maps/place/40%C2%B024'55.8%22N+49%C2%B050'56.4%22E/@40.4154985,49.8464176,17z/data=!3m1!4b1!4m4!3m3!8m2!3d40.4154985!4d49.8489925?hl=ru&entry=ttu",
    workingHours: {
      az: "Bazar ertəsi – Şənbə: 09:00 – 19:00",
      en: "Monday – Saturday: 09:00 – 19:00",
      ru: "Понедельник – Суббота: 09:00 – 19:00",
    },
  },
  hero: {
    badge: {
      az: "Birbaşa İstehsalçıdan · Bakı, Azərbaycan",
      en: "Direct Manufacturer · Baku, Azerbaijan",
      ru: "Прямой производитель · Баку, Азербайджан",
    },
    title: {
      az: "Markanızı bizimlə tanıdın — Keyfiyyətli qablaşdırma həlləri",
      en: "Elevate Your Brand — Premium Custom Packaging Solutions",
      ru: "Узнаваемость вашего бренда — качественная упаковка от производителя",
    },
    subtitle: {
      az: "Keyfiyyətli kağız stəkanlar, qutular və paketlər üzərində sizin loqotipiniz. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
      en: "Eco-friendly custom printed paper cups, boxes and packaging with your brand logo. Direct manufacturer prices for wholesale and retail.",
      ru: "Бумажные стаканы, коробки и крафт-пакеты с вашим логотипом. Прямые оптовые и розничные поставки от фабрики в Баку.",
    },
    stats: {
      dailyProduction: {
        value: "50,000+",
        label: {
          az: "Günlük istehsal gücü",
          en: "Daily production capacity",
          ru: "Суточный выпуск продукции",
        },
      },
      corporateClients: {
        value: "600+",
        label: {
          az: "Korporativ müştəri",
          en: "Corporate clients",
          ru: "Постоянных клиентов",
        },
      },
      deliveryHours: {
        value: "24 Saat",
        label: {
          az: "Bakı daxili sürətli çatdırılma",
          en: "Fast Baku delivery",
          ru: "Быстрая доставка по Баку",
        },
      },
      foodSafety: {
        value: "100%",
        label: {
          az: "Qida üçün təhlükəsiz xammal",
          en: "Certified food-grade materials",
          ru: "Пищевая сертификация",
        },
      },
    },
    catalogBtn: {
      az: "Məhsullara baxmaq",
      en: "Explore Catalog",
      ru: "Смотреть каталог",
    },
    calcBtn: {
      az: "Loqotip çapı sifariş et",
      en: "Order Custom Print",
      ru: "Заказать с печатью логотипа",
    },
  },
  products: initialProducts,
  categories: DEFAULT_ASSIGNABLE_CATEGORIES,
  partners: {
    badge: {
      az: "Etibarlı Tərəfdaşlar",
      ru: "Надежные партнеры",
      en: "Trusted Partners",
    },
    title: {
      az: "Bizi seçən aparıcı brendlər və şirkətlər",
      ru: "Ведущие бренды и компании, выбравшие нас",
      en: "Leading brands and companies who choose us",
    },
    items: [
      {
        id: "partner-1",
        name: "Şaurma N1",
        tag: { az: "Restoran və Kafe", ru: "Ресторан и фаст-фуд", en: "Restaurant & Fast-Food" },
        logoUrl: "/images/partners/shaurma-n1.png",
      },
      {
        id: "partner-2",
        name: "Take out",
        tag: { az: "Kafe və Keyterinq", ru: "Кафе и кейтеринг", en: "Cafe & Catering" },
        logoUrl: "/images/partners/take-out.jpg",
      },
      {
        id: "partner-3",
        name: "CTR Chicken",
        tag: { az: "Fast-food şəbəkəsi", ru: "Сеть фаст-фуда", en: "Fast-Food Chain" },
        logoUrl: "/images/partners/ctr-chicken.png",
      },
      {
        id: "partner-4",
        name: "McDonald’s",
        tag: { az: "Beynəlxalq şəbəkə", ru: "Международная сеть", en: "Global Restaurant Chain" },
        logoUrl: "/images/partners/mcdonalds.png",
      },
      {
        id: "partner-5",
        name: "Bridge Group",
        tag: { az: "Şirkətlər qrupu", ru: "Группа компаний", en: "Group of Companies" },
        logoUrl: "/images/partners/bridge-group.png",
      },
      {
        id: "partner-6",
        name: "Grabster Bakery",
        tag: { az: "Şirniyyat və Çörək", ru: "Пекарня и кондитерская", en: "Bakery & Cafe" },
        logoUrl: "/images/partners/grabster-bakery.jpg",
      },
      {
        id: "partner-7",
        name: "Sushizza",
        tag: { az: "Suşi və Pizza", ru: "Суши и пицца", en: "Sushi & Pizza" },
        logoUrl: "/images/partners/sushizza.png",
      },
      {
        id: "partner-8",
        name: "Chio-Chio San",
        tag: { az: "Asiya mətbəxi", ru: "Азиатская кухня", en: "Pan-Asian Cuisine" },
        logoUrl: "/images/partners/chio-chio-san.png",
      },
    ],
  },
  faqs: initialFaqs,
  calculator: {
    categories: initialProducts.map((p) => ({
      id: p.id,
      name: p.title,
      basePrice: p.price,
      minQty: p.minOrder || 100,
      sizes: p.sizes,
    })),
    printOptions: [
      {
        id: "no-logo",
        name: {
          az: "Loqosuz (Sadə)",
          en: "No Print (Plain)",
          ru: "Без печати",
        },
        surcharge: 0,
      },
      {
        id: "1-color",
        name: {
          az: "1 Rəng Loqo",
          en: "1-Color Logo",
          ru: "1 цвет логотипа",
        },
        surcharge: 0.018,
      },
      {
        id: "2-color",
        name: {
          az: "2 Rəng Loqo",
          en: "2-Color Logo",
          ru: "2 цвета логотипа",
        },
        surcharge: 0.026,
      },
      {
        id: "full-color",
        name: {
          az: "Tam Rəngli (CMYK)",
          en: "Full Color (CMYK)",
          ru: "Полноцвет (CMYK)",
        },
        surcharge: 0.04,
      },
    ],
    note: {
      az: "Göstərilən qiymətlər təqribi xarakter daşıyır. Yekun qiymət loqotipin örtük sahəsi, karton sıxlığı və sifariş tarixinə əsasən dəqiqləşdirilir.",
      en: "Estimates are approximate. Final prices depend on ink coverage, paperboard density, and production scheduling.",
      ru: "Расчет является ориентировочным. Точная стоимость утверждается менеджером после проверки площади заливки макета и плотности картона.",
    },
  },
  branding: {
    badge: {
      az: "FƏRDİ LOQOTİP ÇAPI",
      en: "CUSTOM BRANDING",
      ru: "БРЕНДИРОВАНИЕ И ПЕЧАТЬ",
    },
    title: {
      az: "Brendinizi Hər Qablaşdırmada Yaşadın",
      en: "Bring Your Brand to Life on Every Package",
      ru: "Ваш бренд на каждом стакане и коробке",
    },
    subtitle: {
      az: "Biznesinizi şəhərin hər nöqtəsində görünən edin. Müasir ofset və fleksopoliqrafiya avadanlıqlarımız sayəsində loqotipiniz qablaşdırma üzərində canlı, parlaq və peşəkar görünəcək.",
      en: "Make your business stand out everywhere in town. Our cutting-edge offset and flexographic printing tech guarantees vivid, food-safe and durable branding.",
      ru: "Сделайте ваш бизнес узнаваемым. Благодаря современному оборудованию флексо- и офсетной печати мы наносим четкие, яркие и стойкие логотипы на упаковку.",
    },
    steps: [
      {
        number: "01",
        title: {
          az: "Məhsul və Tiraj Seçimi",
          en: "Choose Packaging & Quantity",
          ru: "Выбор упаковки и тиража",
        },
        desc: {
          az: "İhtiyacınıza uyğun stəkan, qutu və ya paket növünü və tələb olunan sayını müəyyən edirik.",
          en: "Select cup sizes, box formats, or bags alongside your required volume.",
          ru: "Подбираем нужный тип стаканов, коробок или пакетов и согласовываем тираж.",
        },
      },
      {
        number: "02",
        title: {
          az: "Ödənişsiz Dizayn Maketi",
          en: "Complimentary 3D Mockup",
          ru: "Бесплатный дизайн-макет",
        },
        desc: {
          az: "Dizaynerlərimiz loqonuzu qablaşdırma üzərinə yerləşdirir və 3D vizual təsdiq göndərir.",
          en: "Our in-house design team creates free realistic 3D proofs with your branding.",
          ru: "Дизайнеры бесплатно адаптируют ваш логотип и готовят визуализацию к печати.",
        },
      },
      {
        number: "03",
        title: {
          az: "Yüksək Dəqiqlikli Çap",
          en: "High-Precision Printing",
          ru: "Высокоточная печать",
        },
        desc: {
          az: "Qida sertifikatlı, iysiz və tam zərərsiz boyalarla istehsal prosesinə başlayırıq.",
          en: "Produced using food-safe, certified, odorless water-based eco inks.",
          ru: "Печать на немецком оборудовании сертифицированными пищевыми красками.",
        },
      },
      {
        number: "04",
        title: {
          az: "Ünvana Çatdırılma",
          en: "Fast Delivery",
          ru: "Быстрая доставка",
        },
        desc: {
          az: "Hazır sifarişi qapınıza və ya anbarınıza təyin olunan vaxtda təhvil veririk.",
          en: "Carefully packed and delivered right to your restaurant door or warehouse.",
          ru: "Упаковываем заказ и доставляем прямо в ваше заведение или на склад точно в срок.",
        },
      },
    ],
  },
  about: {
    badge: {
      az: "HAQQIMIZDA",
      en: "ABOUT US",
      ru: "О КОМПАНИИ",
    },
    title: {
      az: "Azərbaycanın Etibarlı Qablaşdırma İstehsalçısı",
      en: "Azerbaijan's Reliable Packaging Manufacturer",
      ru: "Надежный производитель упаковки в Азербайджане",
    },
    paragraphs: {
      az: [
        "SUNPAK MMC şirkəti 2015-ci ildən Qafqaz regionunda fəaliyyətə başlamış ilk və tək pipet istehsalı müəssisəsidir. Şirkətin daxilində pipet istehsalı fabriki, karton qutu istehsalı fabriki, pambıqlı çubuq istehsal xətti, loqolu məhsul hazırlanması sahəsi və digər istehsalat sahələri mövcuddur.",
        "Birbaşa olaraq xarici ölkələrdən qeyri-qida məhsullarının — streç, folqa, digər «take-away» məhsulları və bir çox təmizlik vasitələrinin idxalı da mövcuddur.",
        "Əsasən otel, restoran, kafe və digər ictimai iaşə obyektlərinin qeyri-qida malları ilə təmin olunması üçün xidmət göstəririk. Bizimlə əməkdaşlıq etdiyiniz üçün sizə təşəkkür edirik!",
      ],
      en: [
        "Founded in 2015, SUNPAK MMC is the first and only drinking straw manufacturing enterprise operating in the Caucasus region. Our facility encompasses a straw manufacturing factory, a cardboard box factory, a cotton swab production line, a custom logo printing workshop, and additional production units.",
        "We also directly import non-food HoReCa supplies from abroad, including stretch film, aluminum foil, takeaway packaging items, and a wide range of cleaning products.",
        "We primarily serve hotels, restaurants, cafes, and other catering establishments with reliable non-food supply solutions. Thank you for partnering with us!",
      ],
      ru: [
        "Компания SUNPAK MMC, начавшая свою деятельность в 2015 году, является первым и единственным предприятием по производству трубочек (пипетов) в Кавказском регионе. В структуру компании входят фабрика по производству трубочек, фабрика по производству картонных коробок, линия по выпуску ватных палочек, участок изготовления брендированной продукции с логотипом и другие производственные цеха.",
        "Мы также осуществляем прямой импорт непродовольственных товаров из зарубежных стран: стретч-пленки, фольги, другой продукции формата «take-away» и широкого ассортимента чистящих средств.",
        "В основном мы обеспечиваем непродовольственными товарами отели, рестораны, кафе и другие объекты общественного питания. Благодарим вас за сотрудничество с нами!",
      ],
    },
    features: [
      {
        title: {
          az: "Birbaşa Fabrik Qiymətləri",
          en: "Direct Factory Pricing",
          ru: "Цены от производителя",
        },
        desc: {
          az: "Vasitəçisiz, birbaşa istehsalçıdan sərfəli topdan və pərakəndə qiymət siyasəti.",
          en: "Transparent wholesale tariffs without broker or intermediary commissions.",
          ru: "Выгодные оптовые и мелкооптовые тарифы без посреднических наценок.",
        },
      },
      {
        title: {
          az: "Daimi Anbar Qalığı",
          en: "Stock Availability",
          ru: "Постоянное наличие на складе",
        },
        desc: {
          az: "Standart məhsullarımız hər zaman anbarda mövcuddur və dərhal təhvil verilir.",
          en: "Popular items always in stock for same-day dispatch and pickup.",
          ru: "Популярные позиции всегда в наличии на складе в Баку для оперативной отгрузки.",
        },
      },
      {
        title: {
          az: "Fərdi Loqo və Dizayn Dəstəyi",
          en: "Custom Branding & Artwork",
          ru: "Индивидуальный дизайн",
        },
        desc: {
          az: "Brendinizə uyğun loqo çapı, peşəkar dizayn uyğunlaşdırması və 3D baxış.",
          en: "Free pre-press artwork adaptation and 3D visual mockups before printing.",
          ru: "Адаптация логотипа, подбор цветовой гаммы и 3D-макет перед запуском в печать.",
        },
      },
      {
        title: {
          az: "Ekoloji və Sertifikatlı Xammal",
          en: "Certified Food-Safe & Eco",
          ru: "Сертифицированное сырье",
        },
        desc: {
          az: "100% qida təhlükəsizliyi, zərərsiz su əsaslı boyalar və təbii sellüloz.",
          en: "100% food-grade virgin paperboard with eco-friendly odorless inks.",
          ru: "100% первичный картон высшего сорта, стойкий к жиру, влаге и высоким температурам.",
        },
      },
    ],
    videos: [],
  },
  footer: {
    companyTagline: {
      az: "Karton Qutu və Qablaşdırma Fabriki",
      en: "Cardboard Packaging & Paper Cups Manufacturer",
      ru: "Фабрика картонной упаковки и стаканов",
    },
    description: {
      az: "Bakı şəhərində kağız stəkanlar, karton qutular və paketlərin topdan və pərakəndə satışı və loqotip çapı.",
      en: "Manufacturer of custom printed paper cups, food boxes, and kraft bags in Baku, Azerbaijan.",
      ru: "Производство и оптовая продажа бумажных стаканов, коробок и крафт-пакетов с логотипом в Баку.",
    },
    copyright: "SUNPAK MMC. Bütün hüquqlar qorunur.",
  },
  updatedAt: new Date().toISOString(),
};

