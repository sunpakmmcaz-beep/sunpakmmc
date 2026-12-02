"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { defaultSiteContent, SiteContent } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DashboardTab } from "@/components/admin/tabs/DashboardTab";
import { ProductsTab } from "@/components/admin/tabs/ProductsTab";
import { ContactsTab } from "@/components/admin/tabs/ContactsTab";
import { HeroTab } from "@/components/admin/tabs/HeroTab";
import { CalculatorTab } from "@/components/admin/tabs/CalculatorTab";
import { BrandingTab } from "@/components/admin/tabs/BrandingTab";
import { AboutTab } from "@/components/admin/tabs/AboutTab";
import { FaqsTab } from "@/components/admin/tabs/FaqsTab";
import { MediaTab } from "@/components/admin/tabs/MediaTab";
import { SettingsTab } from "@/components/admin/tabs/SettingsTab";
import { OrdersTab } from "@/components/admin/tabs/OrdersTab";
import { useSiteData } from "@/context/SiteDataContext";

export default function AdminPage() {
  const router = useRouter();
  const { refreshContent } = useSiteData();

  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [currentTab, setCurrentTab] = useState<AdminTab>("dashboard");
  const [editLang, setEditLang] = useState<Language>("az");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check authentication & load initial data
  useEffect(() => {
    async function init() {
      try {
        const authRes = await fetch("/api/admin/auth/check");
        const authData = await authRes.json();

        if (!authData.authenticated) {
          router.push("/admin/login");
          return;
        }

        const contentRes = await fetch("/api/admin/content");
        if (contentRes.ok) {
          const data = await contentRes.json();
          if (data && data.contacts) {
            setContent(data);
          }
        }
      } catch (err) {
        console.error("Initialization error:", err);
      } finally {
        setIsLoadingAuth(false);
      }
    }

    init();
  }, [router]);

  // Handle Save
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      if (res.ok) {
        setHasUnsavedChanges(false);
        await refreshContent();
        alert("Bütün dəyişikliklər uğurla saxlanıldı və saytda aktivləşdirildi! (Все изменения сохранены)");
      } else {
        alert("Dəyişiklikləri saxlamaq mümkün olmadı.");
      }
    } catch {
      alert("Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    if (hasUnsavedChanges) {
      if (!confirm("Saxlanılmamış dəyişiklikləriniz var. Çıxmaq istədiyinizdən əminsiniz?")) {
        return;
      }
    }

    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Handle Reset to Defaults
  const handleReset = async () => {
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });

      if (res.ok) {
        const data = await res.json();
        setContent(data.content);
        setHasUnsavedChanges(false);
        await refreshContent();
        alert("Zavod parametrləri uğurla bərpa olundu!");
      }
    } catch {
      alert("Sıfırlama zamanı xəta baş verdi.");
    }
  };

  // Tab titles
  const tabTitles: Record<AdminTab, { title: string; subtitle: string }> = {
    dashboard: {
      title: "İcmal Paneli",
      subtitle: "Saytın ümumi statistikası və sürətli əməliyyatlar",
    },
    products: {
      title: "Məhsullar Kataloqu",
      subtitle: "Karton qutular, stəkanlar və digər qablaşdırma çeşidləri",
    },
    orders: {
      title: "Müştəri Sifarişləri",
      subtitle: "Supabase bazasında saxlanılan sifarişlər və status idarəetməsi",
    },
    contacts: {
      title: "Əlaqə və Ünvan",
      subtitle: "Telefon nömrələri, WhatsApp, iş qrafiki və xəritə koordinatları",
    },
    hero: {
      title: "Əsas Başlıqlar (Hero)",
      subtitle: "Ana səhifənin ən üstündəki şüarlar, mətnlər və statistika",
    },
    calculator: {
      title: "Qiymət Kalkulyatoru",
      subtitle: "Baza tariflər, minimum tirajlar və loqo çapı qiymətləri",
    },
    branding: {
      title: "Brendinq və İstehsal",
      subtitle: "Loqotip çapı xidmətləri və 4 mərhələli istehsal prosesi",
    },
    about: {
      title: "Haqqımızda",
      subtitle: "Fabrik haqqında məlumat və 4 əsas üstünlük kartı",
    },
    faqs: {
      title: "Tez-tez Verilən Suallar (FAQ)",
      subtitle: "Müştərilərin ən çox verdiyi suallar və cavablar",
    },
    media: {
      title: "Media Qalereyası",
      subtitle: "Şəkillərin yüklənməsi və idarə edilməsi",
    },
    settings: {
      title: "Tənzimləmələr və Backup",
      subtitle: "Şifrə dəyişimi, verilənlər bazasının yedəklənməsi və bərpası",
    },
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-[#1E2B3A] flex flex-col items-center justify-center text-white space-y-3">
        <div className="w-10 h-10 border-4 border-[#E5A83B] border-t-transparent rounded-full animate-spin" />
        <div className="text-xs font-bold text-slate-300">
          İdarəetmə paneli yüklənir...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex selection:bg-[#E5A83B] selection:text-[#1E2B3A]">
      {/* Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        productsCount={content.products?.length || 0}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          tabTitle={tabTitles[currentTab].title}
          tabSubtitle={tabTitles[currentTab].subtitle}
          editLang={editLang}
          onSetEditLang={setEditLang}
          isSaving={isSaving}
          hasUnsavedChanges={hasUnsavedChanges}
          onSave={handleSave}
          onLogout={handleLogout}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {currentTab === "dashboard" && (
            <DashboardTab
              content={content}
              onNavigate={(tab) => setCurrentTab(tab)}
            />
          )}

          {currentTab === "products" && (
            <ProductsTab
              products={content.products || []}
              editLang={editLang}
              onUpdateProducts={(prods) => {
                setContent({ ...content, products: prods });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "orders" && <OrdersTab />}

          {currentTab === "contacts" && (
            <ContactsTab
              contacts={content.contacts}
              editLang={editLang}
              onUpdateContacts={(contacts) => {
                setContent({ ...content, contacts });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "hero" && (
            <HeroTab
              hero={content.hero}
              editLang={editLang}
              onUpdateHero={(hero) => {
                setContent({ ...content, hero });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "calculator" && (
            <CalculatorTab
              calculator={content.calculator}
              editLang={editLang}
              onUpdateCalculator={(calc) => {
                setContent({ ...content, calculator: calc });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "branding" && (
            <BrandingTab
              branding={content.branding}
              editLang={editLang}
              onUpdateBranding={(branding) => {
                setContent({ ...content, branding });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "about" && (
            <AboutTab
              about={content.about}
              editLang={editLang}
              onUpdateAbout={(about) => {
                setContent({ ...content, about });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "faqs" && (
            <FaqsTab
              faqs={content.faqs}
              editLang={editLang}
              onUpdateFaqs={(faqs) => {
                setContent({ ...content, faqs });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "media" && <MediaTab />}

          {currentTab === "settings" && (
            <SettingsTab
              content={content}
              onUpdateContent={(updated) => {
                setContent(updated);
                setHasUnsavedChanges(true);
              }}
              onResetContent={handleReset}
            />
          )}
        </main>
      </div>
    </div>
  );
}

