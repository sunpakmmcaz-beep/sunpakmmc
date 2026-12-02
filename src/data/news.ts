import { Language } from "@/i18n/translations";

export interface BlogPost {
  id: string;
  slug: string;
  title: Record<Language, string>;
  excerpt: Record<Language, string>;
  content: Record<Language, string>;
  imageUrl: string;
  category: string;
  publishedDate: string;
  isPublished: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "ferdi-loqolu-kofe-stekanlari",
    slug: "ferdi-loqolu-kofe-stekanlari",
    title: {
      az: "Fərdi loqolu kofe stəkanları brendinizi necə böyüdür?",
      ru: "Как кофейные стаканы с логотипом продвигают ваш бизнес?",
      en: "How Custom Logo Coffee Cups Elevate Your Brand Presence",
    },
    excerpt: {
      az: "Hər bir müştərinin əlində daşıdığı qəhvə stəkanı küçədə sizin canlı reklam lövhənizə çevrilir. Dizaynın və düzgün rəng seçiminin əhəmiyyəti.",
      ru: "Каждый стакан в руках клиента превращается в мобильную рекламу вашего заведения. Важность правильной цветопередачи и плотности картона.",
      en: "Every cup carried by a customer acts as a moving billboard for your brand. Why proper print density and food-grade lamination matter.",
    },
    content: {
      az: "Kafe və restoran biznesində qablaşdırma artıq sadəcə içki daşımaq vasitəsi deyil — bu, brendinizin küçədəki ən effektiv reklam daşıyıcısıdır. Müştəri əlində sizin loqonuz olan keyfiyyətli stəkanla gəzdikdə, ətrafdakı onlarla potensial müştəri brendinizi yadda saxlayır.\n\nSUNPAK MMC olaraq 8 oz, 12 oz və 16 oz ölçülərdə 100% qida sertifikatlı kağız stəkanlar üzərində qoxusuz, qida boyaları ilə yüksək keyfiyyətli çap təqdim edirik. Minimum 500 ədəddən başlayan sifarişlərlə hətta kiçik kofeşoplar da öz fərdi dizaynına sahib ola bilirlər.",
      ru: "В кофейном и ресторанном бизнесе упаковка давно перестала быть просто тарой — это мобильный рекламный носитель вашего бренда. Когда гость идет по улице со стаканчиком, на котором напечатан ваш логотип, десятки прохожих запоминают ваше заведение.\n\nSUNPAK MMC производит стаканы 8 oz, 12 oz и 16 oz из сертифицированного пищевого картона с качественной полноцветной печатью безопасными красками без запаха. Тираж от 500 штук позволяет даже небольшим кофейням выделиться среди конкурентов.",
      en: "In the cafe and hospitality industry, takeaway packaging is no longer just a container — it is your mobile billboard on the street. When a customer walks down the avenue holding a well-designed branded coffee cup, dozens of potential guests notice your logo.\n\nAt SUNPAK MMC, we print custom-branded 8 oz, 12 oz, and 16 oz paper cups using food-safe, odorless inks starting from 500 units per order.",
    },
    imageUrl: "/images/products/hero-coffee-white.jpg",
    category: "Brendinq",
    publishedDate: "12 Noyabr 2026",
    isPublished: true,
    sortOrder: 1,
  },
  {
    id: "fast-food-qablasdirmasinda-ventilyasiya",
    slug: "fast-food-qablasdirmasinda-ventilyasiya",
    title: {
      az: "Fast-food qablaşdırmasında ventilyasiya və istiliyin saxlanması",
      ru: "Вентиляция и сохранение тепла в современной упаковке для фаст-фуда",
      en: "Thermal Insulation & Ventilation in Modern Fast-Food Boxes",
    },
    excerpt: {
      az: "Pizzanın xırçıltısını və qızardılmış yeməklərin keyfiyyətini çatdırılma boyu qoruyan xüsusi mikro-dalğalı karton texnologiyaları.",
      ru: "Специальные технологии микрогофрокартона, сохраняющие хрустящую корочку пиццы и свежесть блюд при доставке по Баку.",
      en: "Special micro-corrugated cardboard engineering that preserves pizza crispness and heat during delivery across Baku.",
    },
    content: {
      az: "Çatdırılma xidməti zamanı ən böyük problem isti yeməklərin buxarlanıb yumşalmasıdır. Xüsusilə pizza, pide, burger və kartof fri qablaşdırılarkən kartonun tərkibi və ventilyasiya dəlikləri həlledici rol oynayır.\n\n3 qatlı mikroqofro karton istiliyi uzun müddət saxlayır, yan tərəflərdəki xüsusi hava kanalları isə artıq nəmi kənarlaşdıraraq xəmirin və qızardılmış məhsulun xırçıltılı qalmasını təmin edir.",
      ru: "Главная проблема при доставке горячих блюд — образование конденсата, из-за которого пицца и картофель фри теряют хрустящую корочку. Правильная конструкция вентиляции и плотность картона полностью решают эту задачу.\n\nТрехслойный микрогофрокартон удерживает тепло, а продуманные вентиляционные клапаны выводят лишний пар, сохраняя вкус и текстуру блюда как сразу из печи.",
      en: "The biggest challenge in hot food delivery is trapped steam softening crispy crusts and fries. Micro-corrugated cardboard combined with precision air vents keeps heat inside while letting excess moisture escape, ensuring oven-fresh texture on arrival.",
    },
    imageUrl: "/images/products/hero-pizza-white.jpg",
    category: "Texnologiya",
    publishedDate: "28 Oktyabr 2026",
    isPublished: true,
    sortOrder: 2,
  },
  {
    id: "ekoloji-temiz-kraft-paketler",
    slug: "ekoloji-temiz-kraft-paketler",
    title: {
      az: "100% Ekoloji təmiz kraft paketlər: Plastikə ən güclü alternativ",
      ru: "100% Эко-крафт пакеты: надежная и стильная замена пластику",
      en: "100% Eco Kraft Bags: The Most Durable Alternative to Plastic",
    },
    excerpt: {
      az: "Bərk burulmuş saplı və möhkəm dibli kraft paketlərin çəki davamlılığı və qida təhlükəsizliyi sertifikatları barədə məlumatlar.",
      ru: "Информация о прочности крученых ручек, грузоподъемности и сертификатах безопасности пищевых крафт пакетов SUNPAK.",
      en: "Load capacity tests and food safety standards for our reinforced twisted handle kraft shopping and delivery bags.",
    },
    content: {
      az: "Müasir müştərilər ekoloji təmiz qablaşdırmaya üstünlük verirlər. Yüksək sıxlıqlı (90–120 qr/m²) təbii kraft kağızdan hazırlanan paketlər 10-15 kq-a qədər yükə davam gətirir, qopmur və premium görünüş yaradır.\n\nSUNPAK MMC müxtəlif ölçülü burulmuş saplı kraft çantaların həm sadə, həm də fərdi loqo çapı ilə istehsalını həyata keçirir.",
      ru: "Современные покупатели все чаще выбирают экологичную упаковку. Крафт-пакеты из плотной бумаги 90–120 г/м² с кручеными ручками и усиленным дном выдерживают до 10–15 кг нагрузки и подчеркивают статус вашего бренда.\n\nSUNPAK MMC изготавливает крафт-пакеты разных размеров как без печати, так и с вашим фирменным логотипом.",
      en: "Modern consumers increasingly prefer eco-friendly packaging. High-density 90–120 gsm virgin kraft paper bags with twisted handles and reinforced gussets safely hold up to 10–15 kg while presenting an elevated brand image.",
    },
    imageUrl: "/images/products/hero-bag-white.jpg",
    category: "Ekologiya",
    publishedDate: "15 Oktyabr 2026",
    isPublished: true,
    sortOrder: 3,
  },
];
