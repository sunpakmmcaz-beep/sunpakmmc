export interface FaqItem {
  question: Record<string, string>;
  answer: Record<string, string>;
}

export const faqs = [
  {
    question: {
      az: "Minimum sifariş miqdarı (MOQ) nə qədərdir?",
      en: "What is the minimum order quantity (MOQ)?",
      ru: "Каков минимальный объем заказа (MOQ)?",
    },
    answer: {
      az: "Anbarda hazır olan məhsulları topdan və pərakəndə olaraq cəmi 1 qutudan (məsələn, 500-1000 ədəd) əldə edə bilərsiniz. Böyük həcmli sifarişlər üçün xüsusi topdansatış endirimləri tətbiq olunur.",
      en: "Stock packaging is available in quantities starting from just 1 carton (e.g. 500–1,000 pcs). Special wholesale tier discounts apply to larger orders.",
      ru: "Готовую продукцию со склада можно приобрести от 1 коробки (500–1000 шт.). Для крупных партий действуют специальные оптовые скидки.",
    },
  },
  {
    question: {
      az: "Sifarişin hazırlanması və çatdırılma müddəti nə qədərdir?",
      en: "How fast is order preparation and dispatch?",
      ru: "Сколько времени занимает отгрузка и доставка?",
    },
    answer: {
      az: "Anbarda olan hazır çeşidlər sifariş təsdiqləndikdən sonra dərhal — eyni gün və ya maksimum 24 saat ərzində Bakı daxilində çatdırılır.",
      en: "In-stock packaging items are dispatched immediately — same day or within 24 hours across Baku upon order confirmation.",
      ru: "Готовая упаковка со склада отгружается сразу — день в день или максимум в течение 24 часов по Баку после подтверждения заказа.",
    },
  },
  {
    question: {
      az: "Məhsulların nümunələri ilə tanış olmaq mümkündürmü?",
      en: "Can we inspect product samples before ordering?",
      ru: "Можно ли ознакомиться с образцами перед заказом?",
    },
    answer: {
      az: "Bəli! Bakıdakı istehsalat və anbar mərkəzimizə yaxınlaşaraq bütün kağız stəkan, qutu və paketlərimizin keyfiyyət nümunələri ilə yerində tanış ola və ya çatdırılma ilə nümunə istəyə bilərsiniz.",
      en: "Yes! You are welcome to visit our Baku production and warehouse center to inspect packaging samples, or request a sample pack sent to your address.",
      ru: "Да! Вы можете посетить наше производство и склад в Баку, чтобы ознакомиться с образцами стаканов, коробок и пакетов, либо запросить образцы с доставкой.",
    },
  },
  {
    question: {
      az: "İstifadə olunan karton qida üçün təhlükəsizdirmi?",
      en: "Is the cardboard safe and certified for food contact?",
      ru: "Безопасен ли картон для прямого контакта с едой?",
    },
    answer: {
      az: "Bəli, bütün məhsullarımız 100% ilkin selülozdan hazırlanan, qoxusuz, qida ilə birbaşa təmas üçün beynəlxalq gigiyenik sertifikatlara malik materiallardan istehsal edilir. Həm isti (+90°C), həm soyuq içkilər və yağlı qidalar üçün tam təhlükəsizdir.",
      en: "Yes, all our packaging is produced from 100% virgin pulp, certified food-grade, odor-free cardboard. It is fully compliant with hygiene standards for both hot beverages (+90°C) and hot greasy foods.",
      ru: "Да, вся продукция изготавливается из 100% первичной целлюлозы с пищевой сертификацией. Картон абсолютно без запаха, термостоек (+90°C) и имеет надежную влаго- и жирозащиту.",
    },
  },
  {
    question: {
      az: "Bakı daxilində və rayonlara çatdırılma varmı?",
      en: "Do you deliver across Baku and to the regions?",
      ru: "Есть ли доставка по Баку и в регионы?",
    },
    answer: {
      az: "Bəli, Bakı şəhəri və Abşeron yarımadası üzrə öz kuryer və yük xidmətimizlə qapıya qədər sürətli çatdırılma mövcuddur. Həmçinin Azərbaycanın bütün rayonlarına poçt və ya yük daşıma xidməti ilə göndəriş edirik.",
      en: "Yes, we provide direct door-to-door delivery across Baku and the Absheron peninsula. We also dispatch bulk shipments to all regions of Azerbaijan via partner transport companies.",
      ru: "Да, мы осуществляем быструю доставку до дверей по Баку и Абшерону собственным транспортом. Также отправляем оптовые заказы в любые регионы Азербайджана.",
    },
  },
];

