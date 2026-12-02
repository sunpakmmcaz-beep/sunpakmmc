"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  city?: string;
  registeredAt: string;
}

export interface OrderItemSummary {
  title: string;
  price: number;
  quantity: number;
  size?: string;
}

export interface UserOrder {
  id: string;
  date: string;
  items: OrderItemSummary[];
  totalAmount: number;
  status: "Gözləmədə" | "Hazırlanır" | "Yoldadır" | "Çatdırıldı";
  shippingAddress: string;
  paymentMethod: string;
  customerName: string;
  customerPhone: string;
}

interface AuthResult {
  success: boolean;
  error?: string;
}

interface UserContextType {
  user: UserProfile | null;
  orders: UserOrder[];
  isAuthModalOpen: boolean;
  authModalTab: "login" | "register" | "profile";
  openAuthModal: (tab?: "login" | "register" | "profile") => void;
  closeAuthModal: () => void;
  login: (emailOrPhone: string, password?: string) => Promise<AuthResult>;
  register: (data: {
    name: string;
    phone: string;
    email: string;
    password?: string;
    company?: string;
    address?: string;
  }) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => void;
  addOrder: (orderData: {
    orderCode?: string;
    items: OrderItemSummary[];
    totalAmount: number;
    shippingAddress: string;
    deliveryMethod?: "delivery" | "pickup";
    paymentMethod: string;
    notes?: string;
    customerName: string;
    customerPhone: string;
  }) => UserOrder;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const USER_STORAGE_KEY = "sunpak_user_v1";
const ORDERS_STORAGE_KEY = "sunpak_orders_v1";

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "register" | "profile">("login");

  const loadAuthenticatedData = useCallback(async (accessToken: string) => {
    try {
      const [profRes, ordRes] = await Promise.all([
        fetch("/api/customer/profile", {
          headers: { Authorization: `Bearer ${accessToken}` },
        }),
        fetch("/api/orders", {
          headers: { Authorization: `Bearer ${accessToken}` },
        }),
      ]);

      if (profRes.ok) {
        const profData = await profRes.json();
        if (profData?.profile) {
          setUser(profData.profile);
        }
      }

      if (ordRes.ok) {
        const ordData = await ordRes.json();
        if (Array.isArray(ordData?.orders)) {
          setOrders(ordData.orders);
        }
      }
    } catch (err) {
      console.warn("Supabase customer sync error:", err);
    }
  }, []);

  // Load cached local data and bind Supabase Auth session
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch (e) {
      console.warn("User storage load error:", e);
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.access_token) {
        loadAuthenticatedData(data.session.access_token);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.access_token) {
        loadAuthenticatedData(session.access_token);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadAuthenticatedData]);

  // Sync user cache to localStorage
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (e) {
      console.warn("User storage save error:", e);
    }
  }, [user]);

  // Sync orders cache to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.warn("Orders storage save error:", e);
    }
  }, [orders]);

  const openAuthModal = (tab?: "login" | "register" | "profile") => {
    if (tab) {
      setAuthModalTab(tab);
    } else {
      setAuthModalTab(user ? "profile" : "register");
    }
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (emailOrPhone: string, password?: string): Promise<AuthResult> => {
    const cleanIdentifier = emailOrPhone.trim();
    const pwd = password || "";
    if (!cleanIdentifier) {
      return { success: false, error: "Zəhmət olmasa telefon nömrəsi və ya email daxil edin" };
    }
    if (!pwd) {
      return { success: false, error: "Zəhmət olmasa şifrənizi daxil edin" };
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return { success: false, error: "Sistem bağlantısı aktiv deyil" };
    }

    try {
      const resolveRes = await fetch("/api/customer/resolve-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: cleanIdentifier }),
      });
      const resolved = await resolveRes.json();
      const loginEmail = resolved.email || cleanIdentifier;

      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: pwd,
      });

      if (error || !data.session) {
        return {
          success: false,
          error: "Telefon nömrəsi/email və ya şifrə yanlışdır",
        };
      }

      await loadAuthenticatedData(data.session.access_token);
      setAuthModalTab("profile");
      return { success: true };
    } catch {
      return { success: false, error: "Giriş zamanı bağlantı xətası baş verdi" };
    }
  };

  const register = async (data: {
    name: string;
    phone: string;
    email: string;
    password?: string;
    company?: string;
    address?: string;
  }): Promise<AuthResult> => {
    if (!data.name.trim()) {
      return { success: false, error: "Zəhmət olmasa ad və soyadınızı daxil edin" };
    }
    if (!data.phone.trim()) {
      return { success: false, error: "Zəhmət olmasa əlaqə nömrənizi daxil edin" };
    }
    if (!data.password || data.password.length < 6) {
      return { success: false, error: "Şifrə ən azı 6 simvoldan ibarət olmalıdır" };
    }

    try {
      const res = await fetch("/api/customer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (!res.ok) {
        return { success: false, error: result.error || "Qeydiyyat uğursuz oldu" };
      }

      const supabase = getSupabaseBrowserClient();
      if (supabase && result.email) {
        const { data: signed } = await supabase.auth.signInWithPassword({
          email: result.email,
          password: data.password,
        });
        if (signed.session?.access_token) {
          await loadAuthenticatedData(signed.session.access_token);
        }
      }

      if (result.profile) {
        setUser(result.profile);
      }
      setAuthModalTab("profile");
      return { success: true };
    } catch {
      return { success: false, error: "Qeydiyyat zamanı xəta baş verdi" };
    }
  };

  const logout = async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    setUser(null);
    setOrders([]);
    setAuthModalTab("login");
    setIsAuthModalOpen(false);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);

    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      supabase.auth.getSession().then(({ data: sessionData }) => {
        const token = sessionData.session?.access_token;
        if (!token) return;
        fetch("/api/customer/profile", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }).catch(() => {});
      });
    }
  };

  const addOrder = (orderData: {
    orderCode?: string;
    items: OrderItemSummary[];
    totalAmount: number;
    shippingAddress: string;
    deliveryMethod?: "delivery" | "pickup";
    paymentMethod: string;
    notes?: string;
    customerName: string;
    customerPhone: string;
  }): UserOrder => {
    const orderCode =
      orderData.orderCode || `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: UserOrder = {
      id: orderCode,
      date: new Date().toLocaleDateString("az-AZ", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      status: "Gözləmədə",
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Persist to Supabase in background (attached to customer session if logged in)
    const persistOrder = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (supabase) {
          const { data } = await supabase.auth.getSession();
          if (data.session?.access_token) {
            headers.Authorization = `Bearer ${data.session.access_token}`;
          }
        }
        await fetch("/api/orders", {
          method: "POST",
          headers,
          body: JSON.stringify({
            orderCode,
            customerName: orderData.customerName,
            customerPhone: orderData.customerPhone,
            shippingAddress: orderData.shippingAddress,
            deliveryMethod: orderData.deliveryMethod || "delivery",
            paymentMethod: orderData.paymentMethod,
            notes: orderData.notes,
            items: orderData.items,
            totalAmount: orderData.totalAmount,
          }),
        });
      } catch (err) {
        console.warn("Order persist warning:", err);
      }
    };
    persistOrder();

    return newOrder;
  };

  return (
    <UserContext.Provider
      value={{
        user,
        orders,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        updateProfile,
        addOrder,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
