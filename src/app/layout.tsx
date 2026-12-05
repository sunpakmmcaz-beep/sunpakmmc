import type { Metadata } from "next";
import { Montserrat, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteDataProvider } from "@/context/SiteDataContext";
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@/context/UserContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { WishlistModal } from "@/components/cart/WishlistModal";
import { AuthModal } from "@/components/auth/AuthModal";
import { ToastNotification } from "@/components/ui/ToastNotification";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sunpakmmc.com"),
  title:
    "SUNPAK MMC — Pipet, Karton Qutu Fabriki | Kağız Stəkan və HoReCa Qablaşdırma",
  description:
    "2015-ci ildən fəaliyyət göstərən SUNPAK MMC: Bakıda pipet, karton qutu, pizza və burger qutuları, kağız stəkan, kraft çanta, pambıqlı çubuq və loqolu qablaşdırma istehsalı. Бумажные стаканы, коробки для пиццы и трубочки оптом в Баку.",
  keywords: [
    "SUNPAK MMC",
    "karton qutu fabriki",
    "pipet istehsalı Bakı",
    "kağız stəkanlar",
    "pizza qutusu",
    "burger qutusu",
    "kraft çanta",
    "loqolu stəkan çapı",
    "dönər kağızı",
    "HoReCa qablaşdırma Azərbaycan",
    "qida streçi",
    "бумажные стаканы Баку",
    "коробки для пиццы Баку",
    "трубочки для напитков оптом",
    "крафт пакеты Азербайджан",
    "упаковка с логотипом Баку",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
  openGraph: {
    title:
      "SUNPAK MMC — Karton Qutu Fabriki | Qablaşdırma və Loqolu Stəkan İstehsalı",
    description:
      "Bakıda kağız stəkanlar, pizza və burger qutuları, kraft çantalar, pipetlər və plastik qablaşdırma istehsalı. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
    url: "https://www.sunpakmmc.com",
    siteName: "SUNPAK MMC",
    locale: "az_AZ",
    alternateLocale: ["ru_RU", "en_US"],
    type: "website",
    images: [
      {
        url: "/images/hero-banner-assortment.jpg",
        width: 1200,
        height: 630,
        alt: "SUNPAK MMC — Karton Qutu və Qablaşdırma Fabriki",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "SUNPAK MMC — Karton Qutu Fabriki | Kağız Stəkan və Qablaşdırma İstehsalı",
    description:
      "Bakıda pipet, karton qutu, kağız stəkan, kraft çanta və loqolu qablaşdırma istehsalı.",
    images: ["/images/hero-banner-assortment.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className={`${montserrat.variable} ${manrope.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <LanguageProvider>
          <SiteDataProvider>
            <UserProvider>
              <CartProvider>
                {children}
                <CartDrawer />
                <CheckoutModal />
                <WishlistModal />
                <AuthModal />
                <ToastNotification />
              </CartProvider>
            </UserProvider>
          </SiteDataProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

