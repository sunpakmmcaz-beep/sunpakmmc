import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title:
    "SUNPAK MMC — Karton Qutu Fabriki | Qablaşdırma və Loqolu Stəkan İstehsalı",
  description:
    "Bakıda kağız stəkanlar, pizza və burger qutuları, kraft çantalar və plastik qablaşdırma istehsalı. Birbaşa istehsalçıdan topdan və pərakəndə satış.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className="antialiased min-h-screen flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

