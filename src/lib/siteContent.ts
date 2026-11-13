import fs from "fs";
import path from "path";
import { defaultSiteContent, SiteContent } from "./defaultContent";

const LOCAL_DATA_PATH = path.join(process.cwd(), "src", "data", "siteContent.json");
const BLOB_CONTENT_KEY = "site-content.json";

// In-memory cache
let cachedContent: SiteContent | null = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 1000; // 1 second cache for instant reactivity

export async function getSiteContent(): Promise<SiteContent> {
  const now = Date.now();
  if (cachedContent && now - lastFetchTime < CACHE_TTL_MS) {
    return cachedContent;
  }

  // 1. Try reading from local file if exists
  try {
    if (fs.existsSync(LOCAL_DATA_PATH)) {
      const raw = fs.readFileSync(LOCAL_DATA_PATH, "utf-8");
      if (raw && raw.trim().startsWith("{")) {
        const parsed = JSON.parse(raw);
        cachedContent = mergeWithDefault(parsed);
        lastFetchTime = now;
        return cachedContent;
      }
    }
  } catch (err) {
    console.warn("Could not read local siteContent.json:", err);
  }

  // 2. Try reading from Vercel Blob if in production
  if (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { list } = await import("@vercel/blob");
      const { blobs } = await list({ prefix: BLOB_CONTENT_KEY });
      const found = blobs.find((b) => b.pathname === BLOB_CONTENT_KEY);
      if (found) {
        const res = await fetch(found.url, { cache: "no-store" });
        if (res.ok) {
          const remoteJson = await res.json();
          cachedContent = mergeWithDefault(remoteJson);
          lastFetchTime = now;
          return cachedContent;
        }
      }
    } catch (err) {
      console.warn("Could not fetch remote content from Blob:", err);
    }
  }

  // 3. Fallback to default
  cachedContent = defaultSiteContent;
  lastFetchTime = now;
  return cachedContent;
}

export async function saveSiteContent(newContent: Partial<SiteContent>): Promise<SiteContent> {
  const current = await getSiteContent();
  const merged: SiteContent = {
    ...current,
    ...newContent,
    updatedAt: new Date().toISOString(),
  };

  // 1. Save to local disk if writable
  try {
    const dir = path.dirname(LOCAL_DATA_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DATA_PATH, JSON.stringify(merged, null, 2), "utf-8");
  } catch (err) {
    console.warn("Local disk write error (expected on serverless):", err);
  }

  // 2. Save to Vercel Blob if configured
  if (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { put } = await import("@vercel/blob");
      await put(BLOB_CONTENT_KEY, JSON.stringify(merged), {
        access: "public",
        addRandomSuffix: false,
      });
    } catch (err) {
      console.warn("Remote Blob save error:", err);
    }
  }

  cachedContent = merged;
  lastFetchTime = Date.now();
  return merged;
}

export async function resetSiteContent(): Promise<SiteContent> {
  return await saveSiteContent(defaultSiteContent);
}

function mergeWithDefault(saved: Partial<SiteContent>): SiteContent {
  return {
    ...defaultSiteContent,
    ...saved,
    contacts: {
      ...defaultSiteContent.contacts,
      ...(saved.contacts || {}),
    },
    hero: {
      ...defaultSiteContent.hero,
      ...(saved.hero || {}),
      stats: {
        ...defaultSiteContent.hero.stats,
        ...(saved.hero?.stats || {}),
      },
    },
    products: Array.isArray(saved.products) && saved.products.length > 0 ? saved.products : defaultSiteContent.products,
    faqs: Array.isArray(saved.faqs) && saved.faqs.length > 0 ? saved.faqs : defaultSiteContent.faqs,
    calculator: {
      ...defaultSiteContent.calculator,
      ...(saved.calculator || {}),
      categories:
        Array.isArray(saved.calculator?.categories) && saved.calculator.categories.length > 0
          ? saved.calculator.categories
          : defaultSiteContent.calculator.categories,
      printOptions:
        Array.isArray(saved.calculator?.printOptions) && saved.calculator.printOptions.length > 0
          ? saved.calculator.printOptions
          : defaultSiteContent.calculator.printOptions,
    },
    branding: {
      ...defaultSiteContent.branding,
      ...(saved.branding || {}),
      steps:
        Array.isArray(saved.branding?.steps) && saved.branding.steps.length > 0
          ? saved.branding.steps
          : defaultSiteContent.branding.steps,
    },
    about: {
      ...defaultSiteContent.about,
      ...(saved.about || {}),
      features:
        Array.isArray(saved.about?.features) && saved.about.features.length > 0
          ? saved.about.features
          : defaultSiteContent.about.features,
    },
    footer: {
      ...defaultSiteContent.footer,
      ...(saved.footer || {}),
    },
    updatedAt: saved.updatedAt || new Date().toISOString(),
  };
}

