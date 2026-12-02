-- ============================================================================
-- SUNPAK MMC — Supabase Schema, Permissions & Blog Setup
-- Run this script in Supabase Dashboard -> SQL Editor -> Run
-- Safe to run multiple times (idempotent)
-- ============================================================================

-- 0. Ensure API roles can access public schema
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- 1. Site CMS Content (products, banners, contacts, FAQ, calculator, about)
CREATE TABLE IF NOT EXISTS public.site_content (
  id TEXT PRIMARY KEY DEFAULT 'main',
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read site_content" ON public.site_content;
CREATE POLICY "Public read site_content"
  ON public.site_content
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.site_content TO anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.site_content TO service_role;

-- 2. Customer Profiles (linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.customer_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  address TEXT,
  city TEXT NOT NULL DEFAULT 'Bakı',
  wishlist JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_customer_profiles_phone
  ON public.customer_profiles (phone);

CREATE INDEX IF NOT EXISTS idx_customer_profiles_email
  ON public.customer_profiles (LOWER(email));

ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.customer_profiles;
CREATE POLICY "Users can view own profile"
  ON public.customer_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.customer_profiles;
CREATE POLICY "Users can insert own profile"
  ON public.customer_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.customer_profiles;
CREATE POLICY "Users can update own profile"
  ON public.customer_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

GRANT SELECT, INSERT, UPDATE ON TABLE public.customer_profiles TO authenticated;
GRANT ALL PRIVILEGES ON TABLE public.customer_profiles TO service_role;

-- 3. Customer Orders (from CheckoutModal / WhatsApp checkout)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  delivery_method TEXT NOT NULL DEFAULT 'delivery',
  payment_method TEXT NOT NULL DEFAULT 'Nağd / Köçürmə (Qaimə-faktura)',
  notes TEXT,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Gözləmədə',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_user_created
  ON public.orders (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_orders_created
  ON public.orders (created_at DESC);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own orders" ON public.orders;
CREATE POLICY "Users can view own orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

GRANT SELECT ON TABLE public.orders TO authenticated;
GRANT ALL PRIVILEGES ON TABLE public.orders TO service_role;

-- 4. Public Media Bucket for Admin Uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public read media objects" ON storage.objects;
CREATE POLICY "Public read media objects"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'media');

-- 5. Private Admin Settings (password hash etc., service_role only - NO public policies)
CREATE TABLE IF NOT EXISTS public.admin_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.admin_settings FROM anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.admin_settings TO service_role;

-- 6. Blog / News Posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_az TEXT NOT NULL,
  title_ru TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  excerpt_az TEXT NOT NULL DEFAULT '',
  excerpt_ru TEXT NOT NULL DEFAULT '',
  excerpt_en TEXT NOT NULL DEFAULT '',
  content_az TEXT NOT NULL DEFAULT '',
  content_ru TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '/images/products/hero-coffee-white.jpg',
  category TEXT NOT NULL DEFAULT 'Xəbərlər',
  published_date TEXT NOT NULL DEFAULT '12 Noyabr 2026',
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_published_sort
  ON public.blog_posts (is_published, sort_order ASC, created_at DESC);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published blog posts" ON public.blog_posts;
CREATE POLICY "Public read published blog posts"
  ON public.blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

GRANT SELECT ON TABLE public.blog_posts TO anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.blog_posts TO service_role;

-- Sequences grants (for any serials)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- Seed initial 3 blog posts if not yet inserted
INSERT INTO public.blog_posts (
  slug,
  title_az, title_ru, title_en,
  excerpt_az, excerpt_ru, excerpt_en,
  content_az, content_ru, content_en,
  image_url, category, published_date, is_published, sort_order
)
VALUES
(
  'ferdi-loqolu-kofe-stekanlari',
  'Fərdi loqolu kofe stəkanları brendinizi necə böyüdür?',
  'Как кофейные стаканы с логотипом продвигают ваш бизнес?',
  'How Custom Logo Coffee Cups Elevate Your Brand Presence',
  'Hər bir müştərinin əlində daşıdığı qəhvə stəkanı küçədə sizin canlı reklam lövhənizə çevrilir. Dizaynın və düzgün rəng seçiminin əhəmiyyəti.',
  'Каждый стакан в руках клиента превращается в мобильную рекламу вашего заведения. Важность правильной цветопередачи и плотности картона.',
  'Every cup carried by a customer acts as a moving billboard for your brand. Why proper print density and food-grade lamination matter.',
  'Kafe və restoran biznesində qablaşdırma artıq sadəcə içki daşımaq vasitəsi deyil — bu, brendinizin küçədəki ən effektiv reklam daşıyıcısıdır. Müştəri əlində sizin loqonuz olan keyfiyyətli stəkanla gəzdikdə, ətrafdakı onlarla potensial müştəri brendinizi yadda saxlayır.\n\nSUNPAK MMC olaraq 8 oz, 12 oz və 16 oz ölçülərdə 100% qida sertifikatlı kağız stəkanlar üzərində qoxusuz, qida boyaları ilə yüksək keyfiyyətli çap təqdim edirik. Minimum 500 ədəddən başlayan sifarişlərlə hətta kiçik kofeşoplar da öz fərdi dizaynına sahib ola bilirlər.',
  'В кофейном и ресторанном бизнесе упаковка давно перестала быть просто тарой — это мобильный рекламный носитель вашего бренда. Когда гость идет по улице со стаканчиком, на котором напечатан ваш логотип, десятки прохожих запоминают ваше заведение.\n\nSUNPAK MMC производит стаканы 8 oz, 12 oz и 16 oz из сертифицированного пищевого картона с качественной полноцветной печатью безопасными красками без запаха. Тираж от 500 штук позволяет даже небольшим кофейням выделиться среди конкурентов.',
  'In the cafe and hospitality industry, takeaway packaging is no longer just a container — it is your mobile billboard on the street. When a customer walks down the avenue holding a well-designed branded coffee cup, dozens of potential guests notice your logo.\n\nAt SUNPAK MMC, we print custom-branded 8 oz, 12 oz, and 16 oz paper cups using food-safe, odorless inks starting from 500 units per order.',
  '/images/products/hero-coffee-white.jpg',
  'Brendinq',
  '12 Noyabr 2026',
  true,
  1
),
(
  'fast-food-qablasdirmasinda-ventilyasiya',
  'Fast-food qablaşdırmasında ventilyasiya və istiliyin saxlanması',
  'Вентиляция и сохранение тепла в современной упаковке для фаст-фуда',
  'Thermal Insulation & Ventilation in Modern Fast-Food Boxes',
  'Pizzanın xırçıltısını və qızardılmış yeməklərin keyfiyyətini çatdırılma boyu qoruyan xüsusi mikro-dalğalı karton texnologiyaları.',
  'Специальные технологии микрогофрокартона, сохраняющие хрустящую корочку пиццы и свежесть блюд при доставке по Баку.',
  'Special micro-corrugated cardboard engineering that preserves pizza crispness and heat during delivery across Baku.',
  'Çatdırılma xidməti zamanı ən böyük problem isti yeməklərin buxarlanıb yumşalmasıdır. Xüsusilə pizza, pide, burger və kartof fri qablaşdırılarkən kartonun tərkibi və ventilyasiya dəlikləri həlledici rol oynayır.\n\n3 qatlı mikroqofro karton istiliyi uzun müddət saxlayır, yan tərəflərdəki xüsusi hava kanalları isə artıq nəmi kənarlaşdıraraq xəmirin və qızardılmış məhsulun xırçıltılı qalmasını təmin edir.',
  'Главная проблема при доставке горячих блюд — образование конденсата, из-за которого пицца и картофель фри теряют хрустящую корочку. Правильная конструкция вентиляции и плотность картона полностью решают эту задачу.\n\nТрехслойный микрогофрокартон удерживает тепло, а продуманные вентиляционные клапаны выводят лишний пар, сохраняя вкус и текстуру блюда как сразу из печи.',
  'The biggest challenge in hot food delivery is trapped steam softening crispy crusts and fries. Micro-corrugated cardboard combined with precision air vents keeps heat inside while letting excess moisture escape, ensuring oven-fresh texture on arrival.',
  '/images/products/hero-pizza-white.jpg',
  'Texnologiya',
  '28 Oktyabr 2026',
  true,
  2
),
(
  'ekoloji-temiz-kraft-paketler',
  '100% Ekoloji təmiz kraft paketlər: Plastikə ən güclü alternativ',
  '100% Эко-крафт пакеты: надежная и стильная замена пластику',
  '100% Eco Kraft Bags: The Most Durable Alternative to Plastic',
  'Bərk burulmuş saplı və möhkəm dibli kraft paketlərin çəki davamlılığı və qida təhlükəsizliyi sertifikatları barədə məlumatlar.',
  'Информация о прочности крученых ручек, грузоподъемности и сертификатах безопасности пищевых крафт пакетов SUNPAK.',
  'Load capacity tests and food safety standards for our reinforced twisted handle kraft shopping and delivery bags.',
  'Müasir müştərilər ekoloji təmiz qablaşdırmaya üstünlük verirlər. Yüksək sıxlıqlı (90–120 qr/m²) təbii kraft kağızdan hazırlanan paketlər 10-15 kq-a qədər yükə davam gətirir, qopmur və premium görünüş yaradır.\n\nSUNPAK MMC müxtəlif ölçülü burulmuş saplı kraft çantaların həm sadə, həm də fərdi loqo çapı ilə istehsalını həyata keçirir.',
  'Современные покупатели все чаще выбирают экологичную упаковку. Крафт-пакеты из плотной бумаги 90–120 г/м² с кручеными ручками и усиленным дном выдерживают до 10–15 кг нагрузки и подчеркивают статус вашего бренда.\n\nSUNPAK MMC изготавливает крафт-пакеты разных размеров как без печати, так и с вашим фирменным логотипом.',
  'Modern consumers increasingly prefer eco-friendly packaging. High-density 90–120 gsm virgin kraft paper bags with twisted handles and reinforced gussets safely hold up to 10–15 kg while presenting an elevated brand image.',
  '/images/products/hero-bag-white.jpg',
  'Ekologiya',
  '15 Oktyabr 2026',
  true,
  3
)
ON CONFLICT (slug) DO NOTHING;
