export type Language = "az" | "en" | "ru";

export type CategoryId = string;

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  header: {
    companyName: string;
    companyTagline: string;
    nav: {
      home: string;
      products: string;
      about: string;
      branding: string;
      contacts: string;
    };
    whatsappCta: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    viewProductsBtn: string;
    orderLogoBtn: string;
    stats: {
      production: { value: string; label: string };
      clients: { value: string; label: string };
      delivery: { value: string; label: string };
      quality: { value: string; label: string };
    };
    visualCard: {
      factoryBadge: string;
      customPrintTitle: string;
      customPrintDesc: string;
      ecoLabel: string;
      wholesaleLabel: string;
    };
  };
  catalog: {
    sectionBadge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: Record<CategoryId, string>;
    sizeLabel: string;
    minOrderLabel: string;
    customLogoAvailable: string;
    inStockWholesaleRetail: string;
    orderBtn: string;
    whatsappOrderPrefix: string;
    showingCount: string;
  };
  branding: {
    sectionBadge: string;
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: {
      step1: {
        number: string;
        title: string;
        description: string;
      };
      step2: {
        number: string;
        title: string;
        description: string;
      };
      step3: {
        number: string;
        title: string;
        description: string;
      };
    };
    highlights: {
      directPrice: {
        title: string;
        description: string;
      };
      foodGrade: {
        title: string;
        description: string;
      };
      ecoFriendly: {
        title: string;
        description: string;
      };
      flexibleVolume: {
        title: string;
        description: string;
      };
    };
    simulator: {
      badge: string;
      title: string;
      description: string;
      brandNameLabel: string;
      brandNamePlaceholder: string;
      packageTypeLabel: string;
      packageTypes: {
        cup: string;
        box: string;
        bag: string;
      };
      finishLabel: string;
      finishes: {
        kraft: string;
        white: string;
        navy: string;
      };
      uploadLogoBtn: string;
      clearLogoBtn: string;
      requestQuoteBtn: string;
      previewCaption: string;
    };
  };
  about: {
    sectionBadge: string;
    title: string;
    description: string;
    secondaryDescription: string;
    features: string[];
    ctaText: string;
  };
  contacts: {
    sectionBadge: string;
    title: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    locationDetail: string;
    phoneLabel: string;
    workingHoursLabel: string;
    workingHoursValue: string;
    whatsappDirectBtn: string;
    callNowBtn: string;
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      productTypeLabel: string;
      quantityLabel: string;
      quantityPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitWhatsappBtn: string;
    };
  };
  footer: {
    description: string;
    quickLinks: string;
    categoriesTitle: string;
    contactTitle: string;
    rights: string;
    madeInBaku: string;
  };
  productDetail: {
    backToCatalog: string;
    viewDetails: string;
    specsTitle: string;
    materialLabel: string;
    minOrderLabel: string;
    minOrderValue: string;
    customLogoLabel: string;
    customLogoAvailable: string;
    customLogoNotAvailable: string;
    producerLabel: string;
    producerValue: string;
    deliveryLabel: string;
    deliveryValue: string;
    orderWhatsapp: string;
    callDirect: string;
    relatedTitle: string;
    brandingConsultationTitle: string;
    brandingConsultationDesc: string;
    inStockBadge: string;
    selectedSizePrefix: string;
    highlights: {
      foodGradeTitle: string;
      foodGradeDesc: string;
      ecoTitle: string;
      ecoDesc: string;
      factoryTitle: string;
      factoryDesc: string;
      deliveryTitle: string;
      deliveryDesc: string;
    };
  };
}

export const translations: Record<Language, TranslationContent> = {
  az: {
    meta: {
      title: "SUNPAK MMC — Karton Qutu Fabriki | Qablaşdırma və Loqolu Stəkan İstehsalı",
      description:
        "Bakıda kağız stəkanlar, pizza və burger qutuları, kraft çantalar və plastik qablaşdırma istehsalı. Loqotip çapı, topdan və pərakəndə satış.",
    },
    header: {
      companyName: "SUNPAK MMC",
      companyTagline: "Karton Qutu Fabriki",
      nav: {
        home: "Ana Səhifə",
        products: "Məhsullar",
        about: "Haqqımızda",
        branding: "Brendinq / Loqo Çapı",
        contacts: "Əlaqə",
      },
      whatsappCta: "WhatsApp",
    },
    hero: {
      badge: "BİRBAŞA İSTEHSALÇIDAN • BAKI, AZƏRBAYCAN",
      headline: "Markanızı bizimlə tanıdın — Keyfiyyətli qablaşdırma həlləri",
      subheadline:
        "Keyfiyyətli kağız stəkanlar, qutular və paketlər üzərində sizin loqotipiniz. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
      viewProductsBtn: "Məhsullara baxmaq",
      orderLogoBtn: "Loqotip çapı sifariş et",
      stats: {
        production: { value: "50,000+", label: "Günlük istehsal gücü" },
        clients: { value: "600+", label: "Korporativ müştəri" },
        delivery: { value: "24 Saat", label: "Bakı daxili sürətli çatdırılma" },
        quality: { value: "100%", label: "Qida üçün təhlükəsiz xammal" },
      },
      visualCard: {
        factoryBadge: "SUNPAK İstehsalat",
        customPrintTitle: "Fərdi Loqotip və Dizayn",
        customPrintDesc: "Tam rəngli fleksografik və ofset çap texnologiyası",
        ecoLabel: "Eko-Karton & Kraft",
        wholesaleLabel: "Topdan və Pərakəndə",
      },
    },
    catalog: {
      sectionBadge: "MƏHSUL KATALOQU",
      title: "İstehsal etdiyimiz qablaşdırma məhsulları",
      subtitle:
        "Kafelər, restoranlar, fast-food şəbəkələri və çatdırılma xidmətləri üçün standart və özəl loqotipli qablaşdırma çeşidləri.",
      searchPlaceholder: "Məhsul axtar (məs: kofe stəkanı, pizza qutusu, kraft)...",
      categories: {
        all: "Hamısı",
        "coffee-cups": "Kofe və Çay Stəkanları",
        "cardboard-boxes": "Pizza, Fast-Food və Qutular",
        "kraft-bags": "Çantalar, Qida Kağızları və Paketlər",
        "cocktail-cups": "Soyuq İçki və Kokteyl Qabları",
        straws: "Pipetlər (Plastik və Karton)",
        "cutlery-tableware": "Birdəfəlik Çəngəl-Bıçaq və Qablar",
        "horeca-accessories": "HoReCa Aksesuarları, Streç və Şişlər",
        accessories: "HoReCa Aksesuarları",
      },
      sizeLabel: "Ölçü / Həcm seçimi:",
      minOrderLabel: "Satış forması:",
      customLogoAvailable: "Loqolu / Sadə",
      inStockWholesaleRetail: "Topdan və Pərakəndə",
      orderBtn: "Sifariş et",
      whatsappOrderPrefix: "Salam SUNPAK MMC! Mən bu məhsulu sifariş etmək istəyirəm:",
      showingCount: "məhsul göstərilir",
    },
    branding: {
      sectionBadge: "NİYƏ BİZİ SEÇMƏLİ & ÖZƏL BRENDİNQ",
      title: "3 sadə addımda öz loqotipinizlə qablaşdırma",
      subtitle:
        "Biz yalnız qutu və stəkan istehsal etmirik — müştərilərinizin əlində gəzən brend imicinizi yaradırıq. Birbaşa fabrik qiymətləri və yüksək qida standartları.",
      stepsTitle: "Sifariş Prosesi",
      steps: {
        step1: {
          number: "01",
          title: "1. Məhsul seçimi",
          description:
            "Kataloqumuzdan biznesinizə uyğun stəkan, pizza/burger qutusu və ya kraft çanta ölçüsünü və miqdarını seçin.",
        },
        step2: {
          number: "02",
          title: "2. Loqotip yükləmə",
          description:
            "Loqotipinizi bizə göndərin və ya interaktiv önizləmədə yoxlayın. Dizaynerlərimiz çap maketini pulsuz hazırlayır.",
        },
        step3: {
          number: "03",
          title: "3. Çatdırılma",
          description:
            "Qısa müddətdə istehsal tamamlanır və Bakı şəhəri daxilində ünvanınıza sürətli çatdırılma həyata keçirilir.",
        },
      },
      highlights: {
        directPrice: {
          title: "Birbaşa İstehsalçı Qiymətləri",
          description:
            "Vasitəçisiz, birbaşa Bakıdakı fabrikimizdən topdan və pərakəndə ən sərfəli qiymətlərlə təchizat.",
        },
        foodGrade: {
          title: "Yüksək Keyfiyyətli Qida Kartonu",
          description:
            "İsti və soyuq qidalarla təmas üçün tam sertifikatlaşdırılmış, qoxusuz və sızdırmaz xammal.",
        },
        ecoFriendly: {
          title: "100% Ekoloji Təmiz Materiallar",
          description:
            "Təbiətə zərər verməyən, təkrar emal oluna bilən təbii kraft kağız və selüloz karton.",
        },
        flexibleVolume: {
          title: "Topdan və Pərakəndə Satış",
          description:
            "Həm kiçik kafelər üçün hazır pərakəndə paketlər, həm də böyük şəbəkələr üçün yüksək tirajlı özəl istehsal.",
        },
      },
      simulator: {
        badge: "İNTERAKTİV BREND ÖNİZLƏMƏSİ",
        title: "Loqotipinizi qablaşdırma üzərində sınayın",
        description:
          "Brendinizin adını yazın və ya loqo faylınızı seçərək stəkan, qutu və kraft çanta üzərində necə görünəcəyini dərhal görün.",
        brandNameLabel: "Brendinizin adı / şüarı",
        brandNamePlaceholder: "Məs: BAKU COFFEE ROASTERS",
        packageTypeLabel: "Qablaşdırma növü",
        packageTypes: {
          cup: "Kofe Stəkanı",
          box: "Burger / Pizza Qutusu",
          bag: "Kraft Çanta",
        },
        finishLabel: "Material rəngi",
        finishes: {
          kraft: "Təbii Kraft",
          white: "Ağ Premium",
          navy: "Tünd Göy (Navy)",
        },
        uploadLogoBtn: "Loqo Şəkli Yüklə",
        clearLogoBtn: "Loqonu sil",
        requestQuoteBtn: "Bu dizaynla WhatsApp-da qiymət al",
        previewCaption: "Təqribi maket görünüşü • Dəqiq 3D maket dizaynerimiz tərəfindən göndərilir",
      },
    },
    about: {
      sectionBadge: "HAQQIMIZDA • SUNPAK MMC",
      title: "Bakıda müasir karton qutu və kağız qablaşdırma fabriki",
      description:
        "SUNPAK MMC olaraq Azərbaycan bazarında HoReCa (otel, restoran, kafe), fast-food, şirniyyat evləri və pərakəndə satış şəbəkələri üçün yüksək keyfiyyətli birdəfəlik qablaşdırma məhsulları istehsal edirik.",
      secondaryDescription:
        "Müasir avadanlıqlarımız sayəsində birqatlı və ikiqatlı (Double Wall) kağız stəkanlar, müxtəlif ölçülü pizza və burger qutuları, kartof fri qabları, PET soyuq içki stəkanları və burulmuş qulplu kraft çantaları yüksək dəqiqliklə hazırlayırıq.",
      features: [
        "Yüksək sıxlıqlı sızdırmaz kağız və mikroqofro karton",
        "1-dən 4 rəngə qədər kəskin və solmayan loqo çapı",
        "Standart məhsulların anbardan dərhal təhvili",
        "Bakı və Abşeron üzrə operativ çatdırılma xidməti",
      ],
      ctaText: "Fabrikimizlə əməkdaşlığa başlayın",
    },
    contacts: {
      sectionBadge: "ƏLAQƏ VƏ SİFARİŞ",
      title: "Bizimlə əlaqə saxlayın",
      subtitle:
        "Topdan qiymət təklifi almaq, loqotip çapı barədə məsləhətləşmək və ya pərakəndə sifariş vermək üçün birbaşa zəng edin və ya WhatsApp-a yazın.",
      locationLabel: "Baş Ofis",
      locationValue: "Bakı şəhəri, Azərbaycan",
      locationDetail: "Baş Ofis və Müştəri Xidmətləri Mərkəzi",
      phoneLabel: "Telefon nömrələrimiz",
      workingHoursLabel: "İş saatları",
      workingHoursValue: "Bazar ertəsi – Şənbə: 09:00 – 19:00",
      whatsappDirectBtn: "WhatsApp",
      callNowBtn: "İndi zəng et",
      form: {
        title: "Sürətli Sifariş və Qiymət Sorğusu",
        subtitle: "Məlumatları doldurun, sorğunuz dərhal WhatsApp üzərindən satış menecerimizə yönləndirilsin.",
        nameLabel: "Adınız və ya Şirkət adı",
        namePlaceholder: "Məs: Əli Məmmədov / Cafe Aroma",
        phoneLabel: "Əlaqə nömrəsi",
        phonePlaceholder: "+994 50 000 00 00",
        productTypeLabel: "Maraqlandığınız məhsul kateqoriyası",
        quantityLabel: "Təxmini miqdar (ədəd)",
        quantityPlaceholder: "Məs: 3000 ədəd loqolu / 500 ədəd sadə",
        notesLabel: "Əlavə qeydlər (ölçü, loqo çapı və s.)",
        notesPlaceholder: "Məs: 12 oz ikiqatlı stəkan üzərində 2 rəngli loqo çapı istəyirik...",
        submitWhatsappBtn: "Sorğunu WhatsApp-a göndər",
      },
    },
    footer: {
      description:
        "SUNPAK MMC — Karton Qutu Fabriki. Kağız stəkanlar, pizza və burger qutuları, kraft çantalar və fərdi loqotipli qablaşdırma istehsalçısı.",
      quickLinks: "Bölmələr",
      categoriesTitle: "Məhsul Kateqoriyaları",
      contactTitle: "Əlaqə Məlumatları",
      rights: "Bütün hüquqlar qorunur.",
      madeInBaku: "Bakı, Azərbaycan — Yüksək Keyfiyyətli Yerli İstehsal",
    },
    productDetail: {
      backToCatalog: "Bütün məhsullara qayıt",
      viewDetails: "Məhsula baxış",
      specsTitle: "Texniki Göstəricilər və Xüsusiyyətlər",
      materialLabel: "Xammal və Material",
      minOrderLabel: "Sifariş Həcmi",
      minOrderValue: "Topdan və pərakəndə satış mümkündür",
      customLogoLabel: "Loqo Çapı",
      customLogoAvailable: "Fərdi loqo və dizayn çapı mövcuddur",
      customLogoNotAvailable: "Standart fabri̇k dizaynı",
      producerLabel: "İstehsalçı Zavod",
      producerValue: "SUNPAK MMC — Bakı, Azərbaycan",
      deliveryLabel: "Çatdırılma",
      deliveryValue: "Bakı daxili 24 saat ərzində sürətli çatdırılma",
      orderWhatsapp: "WhatsApp ilə Sifariş Et",
      callDirect: "Zəng et",
      relatedTitle: "Digər Qablaşdırma Məhsullarımız",
      brandingConsultationTitle: "Öz brendinizin loqotipi ilə istəyirsiniz?",
      brandingConsultationDesc: "Loqotipinizi WhatsApp-la bizə göndərin, dizaynerlərimiz qablaşdırma üzərində pulsuz 3D vizual maketini hazırlayıb sizə təqdim etsin.",
      inStockBadge: "Anbarda mövcuddur",
      selectedSizePrefix: "Seçilmiş ölçü",
      highlights: {
        foodGradeTitle: "Food-Grade",
        foodGradeDesc: "Qida təhlükəsiz PE örtük",
        ecoTitle: "100% Eko",
        ecoDesc: "Təkrar emala yararlı kağız",
        factoryTitle: "Birbaşa Fabrik",
        factoryDesc: "İstehsalçı topdan qiymətləri",
        deliveryTitle: "24 Saat",
        deliveryDesc: "Bakı daxili sürətli çatdırılma",
      },
    },
  },
  en: {
    meta: {
      title: "SUNPAK MMC — Cardboard Box Factory | Custom Packaging & Cup Manufacturing in Baku",
      description:
        "Manufacturer of custom paper cups, pizza boxes, burger boxes, kraft bags, and disposable packaging in Baku. Custom logo printing, wholesale and retail.",
    },
    header: {
      companyName: "SUNPAK MMC",
      companyTagline: "Cardboard Box Factory",
      nav: {
        home: "Home",
        products: "Products",
        about: "About Us",
        branding: "Branding / Custom Logo",
        contacts: "Contacts",
      },
      whatsappCta: "WhatsApp",
    },
    hero: {
      badge: "DIRECT FROM MANUFACTURER • BAKU, AZERBAIJAN",
      headline: "Promote your brand with us — High-quality packaging solutions",
      subheadline:
        "Your custom logo on high-quality paper cups, boxes, and bags. Wholesale and retail sales directly from the manufacturer.",
      viewProductsBtn: "View Products",
      orderLogoBtn: "Order Custom Logo Print",
      stats: {
        production: { value: "50,000+", label: "Daily production capacity" },
        clients: { value: "600+", label: "B2B hospitality clients" },
        delivery: { value: "24 Hours", label: "Fast delivery across Baku" },
        quality: { value: "100%", label: "Certified food-grade materials" },
      },
      visualCard: {
        factoryBadge: "SUNPAK Manufacturing",
        customPrintTitle: "Custom Logo & Brand Printing",
        customPrintDesc: "Full-color flexographic and offset printing technology",
        ecoLabel: "Eco-Kraft & Paperboard",
        wholesaleLabel: "Wholesale & Retail",
      },
    },
    catalog: {
      sectionBadge: "PRODUCT CATALOG",
      title: "Our Manufactured Packaging Solutions",
      subtitle:
        "Standard and custom-branded disposable packaging tailored for coffee shops, restaurants, fast-food chains, and delivery businesses.",
      searchPlaceholder: "Search products (e.g. coffee cup, pizza box, kraft bag)...",
      categories: {
        all: "All",
        "coffee-cups": "Coffee & Tea Paper Cups",
        "cardboard-boxes": "Pizza, Fast-Food & Boxes",
        "kraft-bags": "Kraft Bags, Food Paper & Pouches",
        "cocktail-cups": "Cold Drink & Cocktail Cups",
        straws: "Drinking Straws (Plastic & Paper)",
        "cutlery-tableware": "Disposable Cutlery & Tableware",
        "horeca-accessories": "HoReCa Accessories, Film & Skewers",
        accessories: "HoReCa Accessories",
      },
      sizeLabel: "Select Size / Volume:",
      minOrderLabel: "Sales Type:",
      customLogoAvailable: "Custom Logo / Plain",
      inStockWholesaleRetail: "Wholesale & Retail",
      orderBtn: "Order Now",
      whatsappOrderPrefix: "Hello SUNPAK MMC! I would like to order this product:",
      showingCount: "products shown",
    },
    branding: {
      sectionBadge: "WHY CHOOSE US & CUSTOM BRANDING",
      title: "Custom-branded packaging in 3 simple steps",
      subtitle:
        "We don't just manufacture cups and boxes — we craft a portable billboard for your business. Direct factory pricing and certified food-grade materials.",
      stepsTitle: "How Ordering Works",
      steps: {
        step1: {
          number: "01",
          title: "1. Product Selection",
          description:
            "Choose the right cup volume, pizza/burger box dimension, or kraft bag style and quantity from our catalog.",
        },
        step2: {
          number: "02",
          title: "2. Logo Upload",
          description:
            "Send us your logo or test it in our interactive previewer. Our design team prepares your print-ready mockup for free.",
        },
        step3: {
          number: "03",
          title: "3. Fast Delivery",
          description:
            "We complete manufacturing on schedule and deliver directly to your venue anywhere in Baku.",
        },
      },
      highlights: {
        directPrice: {
          title: "Direct Manufacturer Prices",
          description:
            "Zero middlemen — get the most competitive wholesale and retail rates straight from our Baku production plant.",
        },
        foodGrade: {
          title: "High-Quality Food-Grade Cardboard",
          description:
            "Certified odor-free, leak-proof paperboard safe for both hot beverages and fresh food items.",
        },
        ecoFriendly: {
          title: "100% Eco-Friendly Materials",
          description:
            "Sustainable, recyclable virgin kraft paper and biodegradable cardboard packaging options.",
        },
        flexibleVolume: {
          title: "Wholesale & Retail Flexibility",
          description:
            "Ready-to-ship retail packs for independent cafes as well as high-volume custom runs for major chains.",
        },
      },
      simulator: {
        badge: "INTERACTIVE BRAND PREVIEWER",
        title: "Test your logo on our packaging",
        description:
          "Type your brand name or upload your logo file to see an instant visual concept on a coffee cup, food box, or kraft bag.",
        brandNameLabel: "Your Brand Name / Tagline",
        brandNamePlaceholder: "e.g., BAKU COFFEE ROASTERS",
        packageTypeLabel: "Packaging Type",
        packageTypes: {
          cup: "Coffee Cup",
          box: "Burger / Pizza Box",
          bag: "Kraft Bag",
        },
        finishLabel: "Material Finish",
        finishes: {
          kraft: "Natural Eco Kraft",
          white: "Clean White",
          navy: "Signature Dark Blue",
        },
        uploadLogoBtn: "Upload Logo Image",
        clearLogoBtn: "Remove Logo",
        requestQuoteBtn: "Get Quote for This Design on WhatsApp",
        previewCaption: "Live concept preview • Exact print proof provided free by our pre-press team",
      },
    },
    about: {
      sectionBadge: "ABOUT US • SUNPAK MMC",
      title: "Modern cardboard box & paper packaging factory in Baku",
      description:
        "SUNPAK MMC is a premier Baku-based manufacturer supplying the HoReCa sector, fast-food chains, bakeries, and retail stores with reliable disposable packaging.",
      secondaryDescription:
        "Equipped with high-speed automated forming and printing lines, we produce single-wall, double-wall, and ripple coffee cups, corrugated pizza boxes, clamshell burger boxes, french fry scoops, clear PET cocktail cups, and twisted-handle kraft bags.",
      features: [
        "Heavy-duty leak-resistant paperboard & micro-flute corrugated cardboard",
        "Crisp 1-to-4 color custom logo printing with food-safe inks",
        "Immediate warehouse dispatch for unbranded stock items",
        "Dedicated logistics and fast delivery across Baku & Absheron",
      ],
      ctaText: "Partner with our factory today",
    },
    contacts: {
      sectionBadge: "CONTACTS & ORDERS",
      title: "Get in Touch With Us",
      subtitle:
        "Call us directly or message us on WhatsApp for wholesale price lists, custom logo printing consultations, or immediate retail orders.",
      locationLabel: "Head Office",
      locationValue: "Baku city, Azerbaijan",
      locationDetail: "Head Office & Customer Service Center",
      phoneLabel: "Phone Numbers",
      workingHoursLabel: "Working Hours",
      workingHoursValue: "Monday – Saturday: 09:00 – 19:00",
      whatsappDirectBtn: "WhatsApp",
      callNowBtn: "Call Now",
      form: {
        title: "Quick Order & Custom Quote Request",
        subtitle: "Fill out the details below to send a formatted inquiry directly to our sales team via WhatsApp.",
        nameLabel: "Your Name or Company",
        namePlaceholder: "e.g., Ali Mammadov / Cafe Aroma",
        phoneLabel: "Phone Number",
        phonePlaceholder: "+994 50 000 00 00",
        productTypeLabel: "Product Category of Interest",
        quantityLabel: "Estimated Quantity (pcs)",
        quantityPlaceholder: "e.g., 3,000 pcs custom logo / 500 pcs plain",
        notesLabel: "Additional Details (sizes, colors, printing notes)",
        notesPlaceholder: "e.g., Looking for 12 oz double-wall cups with a 2-color logo...",
        submitWhatsappBtn: "Send Inquiry via WhatsApp",
      },
    },
    footer: {
      description:
        "SUNPAK MMC — Cardboard Box Factory. Manufacturer of paper cups, pizza & burger boxes, kraft bags, and custom-branded packaging in Baku.",
      quickLinks: "Quick Links",
      categoriesTitle: "Product Categories",
      contactTitle: "Contact Information",
      rights: "All rights reserved.",
      madeInBaku: "Baku, Azerbaijan — Premium Local Manufacturing",
    },
    productDetail: {
      backToCatalog: "Back to Products",
      viewDetails: "View details",
      specsTitle: "Technical Specifications & Details",
      materialLabel: "Raw Material",
      minOrderLabel: "Order Volumes",
      minOrderValue: "Available for both wholesale and retail orders",
      customLogoLabel: "Custom Logo Printing",
      customLogoAvailable: "Custom logo printing & full-color branding available",
      customLogoNotAvailable: "Standard factory plain design",
      producerLabel: "Manufacturing Plant",
      producerValue: "SUNPAK MMC — Baku, Azerbaijan",
      deliveryLabel: "Delivery",
      deliveryValue: "Fast 24-hour delivery across Baku & warehouse pickup",
      orderWhatsapp: "Order on WhatsApp",
      callDirect: "Call Factory",
      relatedTitle: "Related Packaging Products",
      brandingConsultationTitle: "Want this product with your custom logo?",
      brandingConsultationDesc: "Send your logo file via WhatsApp. Our design team will prepare a free 3D mockup visual for your packaging within 1 hour.",
      inStockBadge: "In Stock",
      selectedSizePrefix: "Selected size",
      highlights: {
        foodGradeTitle: "Food-Grade",
        foodGradeDesc: "Certified food-safe lining",
        ecoTitle: "100% Eco",
        ecoDesc: "Fully recyclable material",
        factoryTitle: "Direct Factory",
        factoryDesc: "Wholesale manufacturer prices",
        deliveryTitle: "24 Hours",
        deliveryDesc: "Fast delivery across Baku",
      },
    },
  },
  ru: {
    meta: {
      title: "SUNPAK MMC — Фабрика Картонных Коробок | Производство Упаковки и Стаканов в Баку",
      description:
        "Производство бумажных стаканов, коробок для пиццы и бургеров, крафт-пакетов и упаковки с логотипом в Баку. Оптовая и розничная продажа от производителя.",
    },
    header: {
      companyName: "SUNPAK MMC",
      companyTagline: "Фабрика Картонных Коробок",
      nav: {
        home: "Главная",
        products: "Продукция",
        about: "О нас",
        branding: "Брендинг / Печать лого",
        contacts: "Контакты",
      },
      whatsappCta: "WhatsApp",
    },
    hero: {
      badge: "НАПРЯМУЮ ОТ ПРОИЗВОДИТЕЛЯ • БАКУ, АЗЕРБАЙДЖАН",
      headline: "Продвигайте свой бренд вместе с нами — Качественные упаковочные решения",
      subheadline:
        "Ваш логотип на качественных бумажных стаканах, коробках и пакетах. Оптовая и розничная продажа напрямую от производителя.",
      viewProductsBtn: "Смотреть продукцию",
      orderLogoBtn: "Заказать печать логотипа",
      stats: {
        production: { value: "50,000+", label: "Производство в день" },
        clients: { value: "600+", label: "Корпоративных клиентов" },
        delivery: { value: "24 Часа", label: "Быстрая доставка по Баку" },
        quality: { value: "100%", label: "Пищевое сертифицированное сырье" },
      },
      visualCard: {
        factoryBadge: "Производство SUNPAK",
        customPrintTitle: "Индивидуальный Логотип и Дизайн",
        customPrintDesc: "Полноцветная флексографическая и офсетная печать",
        ecoLabel: "Эко-Крафт и Картон",
        wholesaleLabel: "Оптом и в розницу",
      },
    },
    catalog: {
      sectionBadge: "КАТАЛОГ ПРОДУКЦИИ",
      title: "Производимая нами упаковочная продукция",
      subtitle:
        "Стандартная и брендированная одноразовая упаковка для кофеен, ресторанов, сетей фаст-фуда и служб доставки.",
      searchPlaceholder: "Поиск товара (напр.: стакан для кофе, коробка для пиццы, крафт)...",
      categories: {
        all: "Все",
        "coffee-cups": "Кофейные и Чайные Стаканы",
        "cardboard-boxes": "Коробки для Пиццы и Фаст-фуда",
        "kraft-bags": "Крафт-Пакеты, Бумага и Зип-Пакеты",
        "cocktail-cups": "Стаканы для Холодных Напитков",
        straws: "Трубочки (Пластиковые и Картонные)",
        "cutlery-tableware": "Одноразовые Приборы и Посуда",
        "horeca-accessories": "HoReCa Аксессуары, Пленка и Шпажки",
        accessories: "HoReCa Аксессуары",
      },
      sizeLabel: "Выбор размера / объема:",
      minOrderLabel: "Форма продажи:",
      customLogoAvailable: "С лого / Без печати",
      inStockWholesaleRetail: "Оптом и в розницу",
      orderBtn: "Заказать",
      whatsappOrderPrefix: "Здравствуйте, SUNPAK MMC! Я хочу заказать этот товар:",
      showingCount: "товаров показано",
    },
    branding: {
      sectionBadge: "ПОЧЕМУ МЫ & ИНДИВИДУАЛЬНЫЙ БРЕНДИНГ",
      title: "Упаковка с вашим логотипом за 3 простых шага",
      subtitle:
        "Мы не просто производим коробки и стаканы — мы создаем эффективную рекламу вашего бренда в руках каждого гостя. Прямые цены фабрики и пищевой стандарт качества.",
      stepsTitle: "Процесс заказа",
      steps: {
        step1: {
          number: "01",
          title: "1. Выбор продукции",
          description:
            "Выберите подходящий объем стаканов, размер коробок для пиццы/бургеров или крафт-пакетов в нашем каталоге.",
        },
        step2: {
          number: "02",
          title: "2. Загрузка логотипа",
          description:
            "Отправьте нам логотип или примерьте его в конструкторе ниже. Наши дизайнеры бесплатно подготовят макет к печати.",
        },
        step3: {
          number: "03",
          title: "3. Быстрая доставка",
          description:
            "Оперативно изготавливаем тираж на нашей фабрике и осуществляем быструю доставку по всему городу Баку.",
        },
      },
      highlights: {
        directPrice: {
          title: "Цены напрямую от производителя",
          description:
            "Работаем без посредников — самые выгодные оптовые и розничные цены напрямую с фабрики в Баку.",
        },
        foodGrade: {
          title: "Пищевой картон высокого качества",
          description:
            "Сертифицированное термостойкое и влагопрочное сырье без запаха, безопасное для горячих напитков и еды.",
        },
        ecoFriendly: {
          title: "100% Экологичные материалы",
          description:
            "Безопасная для окружающей среды перерабатываемая крафт-бумага и натуральный целлюлозный картон.",
        },
        flexibleVolume: {
          title: "Оптовая и розничная продажа",
          description:
            "Готовые розничные партии со склада для небольших кафе и крупные брендированные тиражи для сетей.",
        },
      },
      simulator: {
        badge: "ИНТЕРАКТИВНЫЙ ПРЕДПРОСМОТР БРЕНДА",
        title: "Примерьте ваш логотип на упаковке",
        description:
          "Введите название вашего бренда или загрузите файл логотипа, чтобы сразу увидеть концепт на стакане, коробке или крафт-пакете.",
        brandNameLabel: "Название бренда / слоган",
        brandNamePlaceholder: "Напр.: BAKU COFFEE ROASTERS",
        packageTypeLabel: "Тип упаковки",
        packageTypes: {
          cup: "Кофейный стакан",
          box: "Коробка для бургера / пиццы",
          bag: "Крафт-пакет",
        },
        finishLabel: "Цвет материала",
        finishes: {
          kraft: "Натуральный Крафт",
          white: "Белый Премиум",
          navy: "Темно-синий (Navy)",
        },
        uploadLogoBtn: "Загрузить логотип",
        clearLogoBtn: "Удалить лого",
        requestQuoteBtn: "Рассчитать стоимость в WhatsApp",
        previewCaption: "Предварительный концепт • Точный макет бесплатно подготовит наш дизайнер",
      },
    },
    about: {
      sectionBadge: "О НАС • SUNPAK MMC",
      title: "Современная фабрика картонных коробок и бумажной упаковки в Баку",
      description:
        "Компания SUNPAK MMC — ведущий производитель одноразовой пищевой упаковки в Баку для сегмента HoReCa (отели, рестораны, кофейни), фаст-фуда, кондитерских и ритейла.",
      secondaryDescription:
        "На собственном производственном комплексе мы выпускаем однослойные, двухслойные (Double Wall) и гофрированные бумажные стаканы, коробки для пиццы и бургеров, упаковку для картофеля фри, прозрачные купольные стаканы для коктейлей и прочные крафт-пакеты.",
      features: [
        "Плотный жиро- и влагостойкий картон и микрогофрокартон",
        "Четкая печать логотипа от 1 до 4 цветов пищевыми красками",
        "Отгрузка стандартной продукции со склада в день обращения",
        "Быстрая доставка собственной службой логистики по Баку и Абшерону",
      ],
      ctaText: "Начните сотрудничество с фабрикой",
    },
    contacts: {
      sectionBadge: "КОНТАКТЫ И ЗАКАЗ",
      title: "Свяжитесь с нами",
      subtitle:
        "Позвоните нам или напишите в WhatsApp для получения оптового прайс-листа, консультации по печати логотипа или оформления розничного заказа.",
      locationLabel: "Главный офис",
      locationValue: "г. Баку, Азербайджан",
      locationDetail: "Главный офис и отдел обслуживания клиентов",
      phoneLabel: "Контактные телефоны",
      workingHoursLabel: "Режим работы",
      workingHoursValue: "Понедельник – Суббота: 09:00 – 19:00",
      whatsappDirectBtn: "WhatsApp",
      callNowBtn: "Позвонить сейчас",
      form: {
        title: "Быстрый заказ и расчет стоимости",
        subtitle: "Заполните форму, и ваша заявка сразу отправится менеджеру отдела продаж в WhatsApp.",
        nameLabel: "Ваше имя или название компании",
        namePlaceholder: "Напр.: Али Мамедов / Cafe Aroma",
        phoneLabel: "Номер телефона",
        phonePlaceholder: "+994 50 000 00 00",
        productTypeLabel: "Интересующая категория продукции",
        quantityLabel: "Ориентировочный тираж (шт.)",
        quantityPlaceholder: "Напр.: 3000 шт. с логотипом / 500 шт. без печати",
        notesLabel: "Дополнительные пожелания (размер, печать логотипа)",
        notesPlaceholder: "Напр.: Интересуют двухслойные стаканы 12 oz с печатью лого в 2 цвета...",
        submitWhatsappBtn: "Отправить запрос в WhatsApp",
      },
    },
    footer: {
      description:
        "SUNPAK MMC — Фабрика Картонных Коробок. Производитель бумажных стаканов, коробок для пиццы и бургеров, крафт-пакетов и упаковки с логотипом в Баку.",
      quickLinks: "Навигация",
      categoriesTitle: "Категории продукции",
      contactTitle: "Контактная информация",
      rights: "Все права защищены.",
      madeInBaku: "Баку, Азербайджан — Качественное Местное Производство",
    },
    productDetail: {
      backToCatalog: "Вернуться ко всем товарам",
      viewDetails: "Подробнее",
      specsTitle: "Технические характеристики и параметры",
      materialLabel: "Сырье и материал",
      minOrderLabel: "Объем заказа",
      minOrderValue: "Доступно оптом и в розницу со склада",
      customLogoLabel: "Печать логотипа",
      customLogoAvailable: "Нанесение индивидуального логотипа и полноцветная печать",
      customLogoNotAvailable: "Стандартное фабричное исполнение",
      producerLabel: "Завод-производитель",
      producerValue: "SUNPAK MMC — Баку, Азербайджан",
      deliveryLabel: "Доставка",
      deliveryValue: "Быстрая доставка по Баку в течение 24 часов или самовывоз",
      orderWhatsapp: "Заказать в WhatsApp",
      callDirect: "Позвонить",
      relatedTitle: "Другая упаковочная продукция",
      brandingConsultationTitle: "Хотите заказать этот товар со своим логотипом?",
      brandingConsultationDesc: "Отправьте ваш логотип нам в WhatsApp — наши дизайнеры бесплатно подготовят реалистичный 3D-макет вашей фирменной упаковки.",
      inStockBadge: "В наличии на складе",
      selectedSizePrefix: "Выбранный размер",
      highlights: {
        foodGradeTitle: "Food-Grade",
        foodGradeDesc: "Сертифицированный пищевой слой",
        ecoTitle: "100% Эко",
        ecoDesc: "Перерабатываемый картон",
        factoryTitle: "Прямой производитель",
        factoryDesc: "Оптовые фабричные цены",
        deliveryTitle: "24 Часа",
        deliveryDesc: "Быстрая доставка по Баку",
      },
    },
  },
};

