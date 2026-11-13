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
      az: "Anbarda hazır olan sadə (loqosuz) məhsulları pərakəndə olaraq 1 qutudan (məsələn, 500-1000 ədəd) əldə edə bilərsiniz. Fərdi loqotip çapı üçün isə minimum tiraj məhsul növündən asılı olaraq 1000 - 3000 ədəddən başlayır.",
      en: "Stock unprinted items are available in retail quantities starting from just 1 carton (e.g. 500-1,000 pcs). For custom-printed logos, the minimum run starts at 1,000 to 3,000 pcs depending on the product type.",
      ru: "Готовую продукцию без печати со склада можно приобрести от 1 коробки (500–1000 шт.). Для индивидуальной печати логотипа минимальный тираж составляет от 1000 до 3000 шт. в зависимости от вида упаковки.",
    },
  },
  {
    question: {
      az: "Loqo çapı və istehsal neçə gün çəkir?",
      en: "How long does custom logo printing and production take?",
      ru: "Сколько времени занимает производство с печатью логотипа?",
    },
    answer: {
      az: "Standart loqolu istehsal müddəti dizayn təsdiqləndikdən sonra 5-10 iş günüdür. Təcili sifarişlər üçün xüsusi sürətləndirilmiş qrafik də təklif edirik. Loqosuz hazır məhsullar isə eyni gün və ya növbəti gün təhvil verilir.",
      en: "Standard branded production takes 5 to 10 business days after design approval. We also accommodate rush orders upon request. Plain stock items are dispatched same-day or within 24 hours.",
      ru: "Стандартный срок брендированного производства составляет 5–10 рабочих дней с момента утверждения макета. Для срочных заказов доступен экспресс-график. Готовая продукция без логотипа отгружается в течение 24 часов.",
    },
  },
  {
    question: {
      az: "Dizayn maketinin hazırlanması ödənişlidirmi?",
      en: "Is artwork and mockup preparation free?",
      ru: "Подготовка макета и дизайна бесплатна?",
    },
    answer: {
      az: "Xeyr! Peşəkar dizaynerlərimiz göndərdiyiniz loqo və korporativ rənglər əsasında 2D/3D vizual çap maketini sizə tamamilə ÖDƏNİŞSİZ hazırlayır və təsdiqinizə təqdim edir.",
      en: "No, it's completely FREE! Our pre-press designers prepare full 2D/3D print proofs based on your logo and corporate colors at no extra cost.",
      ru: "Нет, абсолютно БЕСПЛАТНО! Наши штатные дизайнеры бесплатно адаптируют ваш логотип и подготовят 2D/3D макет к печати перед запуском в тираж.",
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

