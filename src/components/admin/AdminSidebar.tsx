"use client";

import React from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  PhoneCall,
  Sparkles,
  Calculator,
  Layers,
  Building2,
  HelpCircle,
  Image as ImageIcon,
  Settings,
  ShieldCheck,
  ChevronRight,
  Newspaper,
  Handshake,
} from "lucide-react";

export type AdminTab =
  | "dashboard"
  | "products"
  | "orders"
  | "blog"
  | "contacts"
  | "hero"
  | "calculator"
  | "branding"
  | "about"
  | "partners"
  | "faqs"
  | "media"
  | "settings";

interface AdminSidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  productsCount: number;
  pendingOrdersCount?: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  currentTab,
  onSelectTab,
  productsCount,
  pendingOrdersCount = 0,
  isOpenMobile,
  onCloseMobile,
}: AdminSidebarProps) {
  const menuItems: Array<{
    id: AdminTab;
    label: string;
    labelRu: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
  }> = [
    {
      id: "dashboard",
      label: "İcmal Paneli",
      labelRu: "Обзор",
      icon: LayoutDashboard,
    },
    {
      id: "products",
      label: "Məhsullar",
      labelRu: "Товары и каталог",
      icon: Package,
      badge: productsCount,
    },
    {
      id: "orders",
      label: "Sifarişlər",
      labelRu: "Заказы (Supabase)",
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    {
      id: "blog",
      label: "Bloq və Xəbərlər",
      labelRu: "Блог и статьи",
      icon: Newspaper,
    },
    {
      id: "contacts",
      label: "Əlaqə və Ünvan",
      labelRu: "Контакты и карта",
      icon: PhoneCall,
    },
    {
      id: "hero",
      label: "Əsas Başlıqlar (Hero)",
      labelRu: "Главный экран",
      icon: Sparkles,
    },
    {
      id: "calculator",
      label: "Qiymət Kalkulyatoru",
      labelRu: "Калькулятор цен",
      icon: Calculator,
    },
    {
      id: "branding",
      label: "Brendinq və Çap",
      labelRu: "Брендирование",
      icon: Layers,
    },
    {
      id: "about",
      label: "Haqqımızda",
      labelRu: "О компании",
      icon: Building2,
    },
    {
      id: "partners",
      label: "Tərəfdaşlar",
      labelRu: "Партнёры и бренды",
      icon: Handshake,
    },
    {
      id: "faqs",
      label: "Suallar (FAQ)",
      labelRu: "Вопрос-ответ",
      icon: HelpCircle,
    },
    {
      id: "media",
      label: "Media Qalereyası",
      labelRu: "Медиатека",
      icon: ImageIcon,
    },
    {
      id: "settings",
      label: "Tənzimləmələr / Backup",
      labelRu: "Настройки и бэкап",
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 shrink-0 bg-[#1E2B3A] text-white border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Logo */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E5A83B] to-[#C88D25] text-[#1E2B3A] flex items-center justify-center font-black shadow-md shadow-[#E5A83B]/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>SUNPAK</span>
                <span className="text-[#E5A83B] text-xs px-1.5 py-0.5 rounded-sm bg-[#E5A83B]/20 border border-[#E5A83B]/30">
                  ADMIN
                </span>
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                İdarəetmə Paneli
              </div>
            </div>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-xs font-bold transition-all cursor-pointer group ${
                  isActive
                    ? "bg-[#E5A83B] text-[#1E2B3A] shadow-md shadow-[#E5A83B]/25 font-black"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4.5 h-4.5 shrink-0 ${
                      isActive ? "text-[#1E2B3A]" : "text-[#E5A83B] group-hover:scale-110 transition-transform"
                    }`}
                  />
                  <div className="truncate">
                    <div>{item.label}</div>
                    <div
                      className={`text-[10px] font-medium leading-none mt-0.5 ${
                        isActive ? "text-[#1E2B3A]/80" : "text-slate-400"
                      }`}
                    >
                      {item.labelRu}
                    </div>
                  </div>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                      isActive
                        ? "bg-[#1E2B3A] text-white"
                        : "bg-white/15 text-[#E5A83B]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {!item.badge && isActive && (
                  <ChevronRight className="w-4 h-4 text-[#1E2B3A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom system status */}
        <div className="p-4 border-t border-white/10 bg-[#16212D]/60">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <div className="text-[11px] font-semibold text-slate-300">
              Sistem aktivdir · Онлайн
            </div>
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            Versiya: v2.5.0 Pro
          </div>
        </div>
      </aside>
    </>
  );
}

