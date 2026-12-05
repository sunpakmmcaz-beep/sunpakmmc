"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  defaultSiteContent,
  PartnersSettings,
  SiteContent,
} from "@/lib/defaultContent";
import { ProductItem } from "@/data/products";
import { FaqItem } from "@/data/faqs";
import { CategoryDefinition } from "@/data/categories";

const SESSION_CACHE_KEY = "sunpak_site_content_v3";

interface SiteDataContextType {
  content: SiteContent;
  products: ProductItem[];
  categories: CategoryDefinition[];
  partners: PartnersSettings;
  faqs: FaqItem[];
  isLoading: boolean;
  refreshContent: () => Promise<void>;
  updateLocalContent: (newContent: Partial<SiteContent>) => void;
}

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [isLoading, setIsLoading] = useState(false);

  const fetchContent = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.contacts) {
          setContent(data);
          try {
            sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(data));
          } catch {
            // Ignore storage quota errors
          }
        }
      }
    } catch (err) {
      console.warn("Could not fetch remote content, using defaults:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.contacts) {
          setContent(parsed);
        }
      }
    } catch {
      // Ignore parse/storage errors
    }
    fetchContent();
  }, []);

  const updateLocalContent = (newContent: Partial<SiteContent>) => {
    setContent((prev) => ({
      ...prev,
      ...newContent,
    }));
  };

  return (
    <SiteDataContext.Provider
      value={{
        content,
        products: content.products || defaultSiteContent.products,
        categories:
          content.categories && content.categories.length > 0
            ? content.categories
            : defaultSiteContent.categories,
        partners: content.partners || defaultSiteContent.partners,
        faqs: content.faqs || defaultSiteContent.faqs,
        isLoading,
        refreshContent: fetchContent,
        updateLocalContent,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used within a SiteDataProvider");
  }
  return ctx;
}
