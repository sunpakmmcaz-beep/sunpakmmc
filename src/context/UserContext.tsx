"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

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

interface UserContextType {
  user: UserProfile | null;
  orders: UserOrder[];
  isAuthModalOpen: boolean;
  authModalTab: "login" | "register" | "profile";
  openAuthModal: (tab?: "login" | "register" | "profile") => void;
  closeAuthModal: () => void;
  login: (emailOrPhone: string, password?: string) => { success: boolean; error?: string };
  register: (data: {
    name: string;
    phone: string;
    email: string;
    password?: string;
    company?: string;
    address?: string;
  }) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addOrder: (orderData: {
    items: OrderItemSummary[];
    totalAmount: number;
    shippingAddress: string;
    paymentMethod: string;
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

  // Load user and orders from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (e) {
      console.warn("User storage load error:", e);
    }
  }, []);

  // Sync user changes to localStorage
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

  // Sync orders to localStorage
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

  const login = (emailOrPhone: string, _password?: string) => {
    const cleanIdentifier = emailOrPhone.trim();
    if (!cleanIdentifier) {
      return { success: false, error: "Zəhmət olmasa telefon nömrəsi və ya email daxil edin" };
    }

    // Check if there is an existing registered user or create a session
    let existingProfile: UserProfile | null = null;
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (
          parsed.email.toLowerCase() === cleanIdentifier.toLowerCase() ||
          parsed.phone.replace(/\s+/g, "") === cleanIdentifier.replace(/\s+/g, "")
        ) {
          existingProfile = parsed;
        }
      }
    } catch (e) {
      console.warn(e);
    }

    if (!existingProfile) {
      // Auto-detect or mock profile from login handle
      existingProfile = {
        id: `usr_${Date.now()}`,
        name: cleanIdentifier.includes("@")
          ? cleanIdentifier.split("@")[0]
          : "Müştəri",
        email: cleanIdentifier.includes("@") ? cleanIdentifier : `${cleanIdentifier.replace(/\D/g, "")}@sunpak.az`,
        phone: cleanIdentifier.includes("@") ? "+994 50 123 45 67" : cleanIdentifier,
        registeredAt: new Date().toISOString(),
      };
    }

    setUser(existingProfile);
    setAuthModalTab("profile");
    return { success: true };
  };

  const register = (data: {
    name: string;
    phone: string;
    email: string;
    password?: string;
    company?: string;
    address?: string;
  }) => {
    if (!data.name.trim()) {
      return { success: false, error: "Zəhmət olmasa ad və soyadınızı daxil edin" };
    }
    if (!data.phone.trim()) {
      return { success: false, error: "Zəhmət olmasa əlaqə nömrənizi daxil edin" };
    }

    const newProfile: UserProfile = {
      id: `usr_${Date.now()}`,
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim() || `${data.phone.replace(/\D/g, "")}@sunpak.az`,
      company: data.company?.trim(),
      address: data.address?.trim(),
      city: "Bakı",
      registeredAt: new Date().toISOString(),
    };

    setUser(newProfile);
    setAuthModalTab("profile");
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setAuthModalTab("login");
    setIsAuthModalOpen(false);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...data });
  };

  const addOrder = (orderData: {
    items: OrderItemSummary[];
    totalAmount: number;
    shippingAddress: string;
    paymentMethod: string;
    customerName: string;
    customerPhone: string;
  }): UserOrder => {
    const newOrder: UserOrder = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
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

