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
    "SUNPAK MMC — Karton Qutu Fabriki | Qablaşdırma və Loqolu Stəkan İstehsalı",
  description:
    "Bakıda kağız stəkanlar, pizza və burger qutuları, kraft çantalar və plastik qablaşdırma istehsalı. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "SUNPAK MMC — Karton Qutu Fabriki | Qablaşdırma və Loqolu Stəkan İstehsalı",
    description:
      "Bakıda kağız stəkanlar, pizza və burger qutuları, kraft çantalar və plastik qablaşdırma istehsalı. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
    url: "https://www.sunpakmmc.com",
    siteName: "SUNPAK MMC",
    type: "website",
    images: [
      {
        url: "/images/hero-banner-assortment.jpg",
        alt: "SUNPAK MMC — Karton Qutu Fabriki",
      },
    ],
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

