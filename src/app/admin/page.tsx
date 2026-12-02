"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { defaultSiteContent, SiteContent } from "@/lib/defaultContent";
import { Language } from "@/i18n/translations";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DashboardTab, OrdersStatsSummary } from "@/components/admin/tabs/DashboardTab";
import { ProductsTab } from "@/components/admin/tabs/ProductsTab";
import { ContactsTab } from "@/components/admin/tabs/ContactsTab";
import { HeroTab } from "@/components/admin/tabs/HeroTab";
import { CalculatorTab } from "@/components/admin/tabs/CalculatorTab";
import { BrandingTab } from "@/components/admin/tabs/BrandingTab";
import { AboutTab } from "@/components/admin/tabs/AboutTab";
import { PartnersTab } from "@/components/admin/tabs/PartnersTab";
import { FaqsTab } from "@/components/admin/tabs/FaqsTab";
import { MediaTab } from "@/components/admin/tabs/MediaTab";
import { SettingsTab } from "@/components/admin/tabs/SettingsTab";
import { OrdersTab } from "@/components/admin/tabs/OrdersTab";
import { BlogTab } from "@/components/admin/tabs/BlogTab";
import { useSiteData } from "@/context/SiteDataContext";
import { CheckCircle2, AlertTriangle, X, Save } from "lucide-react";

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
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [ordersStats, setOrdersStats] = useState<OrdersStatsSummary>({
    total: 0,
    pending: 0,
    revenue: 0,
    dbReady: false,
  });

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  }, []);

  const updateStatsFromOrders = useCallback(
    (list: Array<{ status: string; total_amount: number }>, dbReady: boolean = true) => {
      const pending = list.filter((o) => o.status === "Gözləmədə").length;
      const revenue = list.reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
      setOrdersStats({
        total: list.length,
        pending,
        revenue,
        dbReady,
      });
    },
    []
  );

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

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

        const [contentRes, ordersRes] = await Promise.all([
          fetch("/api/admin/content"),
          fetch("/api/orders?scope=admin"),
        ]);

        if (contentRes.ok) {
          const data = await contentRes.json();
          if (data && data.contacts) {
            setContent(data);
          }
        }

        if (ordersRes.ok) {
          const ordData = await ordersRes.json();
          const hasErr = Boolean(ordData.error);
          const list = Array.isArray(ordData.orders) ? ordData.orders : [];
          updateStatsFromOrders(list, !hasErr);
        }
      } catch (err) {
        console.error("Initialization error:", err);
      } finally {
        setIsLoadingAuth(false);
      }
    }

    init();
  }, [router, updateStatsFromOrders]);

  // Handle Save
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      const data = await res.json();
      if (res.ok) {
        setHasUnsavedChanges(false);
        await refreshContent();
        showToast("success", "Bütün dəyişikliklər Supabase bazasında uğurla saxlanıldı!");
      } else {
        showToast("error", data.error || "Dəyişiklikləri saxlamaq mümkün olmadı.");
      }
    } catch {
      showToast("error", "Bağlantı xətası baş verdi. Zəhmət olmasa yenidən cəhd edin.");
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

      const data = await res.json();
      if (res.ok) {
        setContent(data.content);
        setHasUnsavedChanges(false);
        await refreshContent();
        showToast("success", "Zavod parametrləri uğurla bərpa olundu!");
      } else {
        showToast("error", data.error || "Sıfırlama zamanı xəta baş verdi.");
      }
    } catch {
      showToast("error", "Sıfırlama zamanı xəta baş verdi.");
    }
  };

  const tabTitles: Record<AdminTab, { title: string; subtitle: string }> = {
    dashboard: {
      title: "İcmal Paneli",
      subtitle: "Saytın ümumi statistikası, sifarişlər və sürətli əməliyyatlar",
    },
    products: {
      title: "Məhsullar Kataloqu",
      subtitle: "Məhsullar, ölçülər üzrə qiymətlər, SKU kodları və stok idarəetməsi",
    },
    orders: {
      title: "Müştəri Sifarişləri",
      subtitle: "Supabase bazasında saxlanılan sifarişlər və status idarəetməsi",
    },
    blog: {
      title: "Bloq və Xəbərlər",
      subtitle: "Saytın «Son xəbərlər» bölməsi və /blog məqalələrinin idarə edilməsi",
    },
    contacts: {
      title: "Əlaqə, Ünvan və Footer",
      subtitle: "Telefon nömrələri, WhatsApp, xəritə koordinatları və alt hissə mətnləri",
    },
    hero: {
      title: "Əsas Başlıqlar (Hero)",
      subtitle: "Ana səhifənin ən üstündəki şüarlar, mətnlər və statistika",
    },
    calculator: {
      title: "Qiymət Kalkulyatoru",
      subtitle: "Real məhsullar ilə sinxron loqo çapı əlavə qiymətləri və qeyd mətni",
    },
    branding: {
      title: "Brendinq və İstehsal",
      subtitle: "Loqotip çapı xidmətləri və 4 mərhələli istehsal prosesi",
    },
    about: {
      title: "Haqqımızda",
      subtitle: "Fabrik haqqında məlumat, 4 əsas üstünlük kartı və video karusel",
    },
    partners: {
      title: "Etibarlı Tərəfdaşlar",
      subtitle: "Tərəfdaş şirkətlərin adları, sahələri və loqotiplərinin idarə edilməsi",
    },
    faqs: {
      title: "Tez-tez Verilən Suallar (FAQ)",
      subtitle: "Müştərilərin ən çox verdiyi suallar və cavablar",
    },
    media: {
      title: "Media Qalereyası",
      subtitle: "Supabase Storage və kataloq şəkillərinin idarə edilməsi",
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
        pendingOrdersCount={ordersStats.pending}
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

        {/* Non-blocking Toast Banner */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-[90] max-w-md animate-in fade-in slide-in-from-bottom-3 duration-200">
            <div
              className={`flex items-start gap-3 p-4 rounded-2xl shadow-2xl border-2 ${
                toast.type === "success"
                  ? "bg-[#1E2B3A] text-white border-[#1FA65D]"
                  : "bg-red-950 text-white border-red-400"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-[#1FA65D] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              )}
              <p className="text-xs font-bold leading-relaxed flex-1">{toast.text}</p>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {currentTab === "dashboard" && (
            <DashboardTab
              content={content}
              ordersStats={ordersStats}
              onNavigate={(tab) => setCurrentTab(tab)}
            />
          )}

          {currentTab === "products" && (
            <ProductsTab
              products={content.products || []}
              categories={content.categories || defaultSiteContent.categories}
              editLang={editLang}
              onUpdateProducts={(prods) => {
                setContent({ ...content, products: prods });
                setHasUnsavedChanges(true);
              }}
              onUpdateCategories={(cats) => {
                setContent({ ...content, categories: cats });
                setHasUnsavedChanges(true);
              }}
            />
          )}

          {currentTab === "orders" && (
            <OrdersTab onOrdersUpdated={(list) => updateStatsFromOrders(list, true)} />
          )}

          {currentTab === "blog" && (
            <BlogTab editLang={editLang} onToast={showToast} />
          )}

          {currentTab === "contacts" && (
            <ContactsTab
              contacts={content.contacts}
              footer={content.footer}
              editLang={editLang}
              onUpdateContacts={(contacts) => {
                setContent({ ...content, contacts });
                setHasUnsavedChanges(true);
              }}
              onUpdateFooter={(footer) => {
                setContent({ ...content, footer });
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
              products={content.products || []}
              editLang={editLang}
              onUpdateCalculator={(calc) => {
                setContent({ ...content, calculator: calc });
                setHasUnsavedChanges(true);
              }}
              onGoToProducts={() => setCurrentTab("products")}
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

          {currentTab === "partners" && (
            <PartnersTab
              partners={content.partners || defaultSiteContent.partners}
              editLang={editLang}
              onUpdatePartners={(partners) => {
                setContent({ ...content, partners });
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

        {/* Floating Unsaved Changes Bar (Always visible when scrolling inside any tab) */}
        {hasUnsavedChanges && (
          <div className="sticky bottom-4 z-40 px-4 sm:px-8 pb-2 pointer-events-none">
            <div className="max-w-3xl mx-auto bg-[#1E2B3A] text-white rounded-2xl px-4 py-3 shadow-2xl border-2 border-[#E5A83B] flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1FA65D] animate-pulse shrink-0" />
                <span className="text-xs sm:text-sm font-bold truncate">
                  Saxlanılmamış dəyişikliklər var · Несохранённые изменения
                </span>
              </div>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1FA65D] hover:bg-[#178C4D] text-white text-xs sm:text-sm font-black shadow-md transition-all cursor-pointer active:scale-[0.98] disabled:opacity-60 shrink-0"
              >
                <Save className="w-4 h-4 text-[#E5A83B]" />
                <span>{isSaving ? "Saxlanılır..." : "Dəyişiklikləri Saxla"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
