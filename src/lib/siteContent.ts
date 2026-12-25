import fs from "fs";
import path from "path";
import { unstable_cache, revalidateTag } from "next/cache";
import { defaultSiteContent, SiteContent } from "./defaultContent";
import { getSupabaseAdminClient } from "./supabase";

const LOCAL_DATA_PATH = path.join(process.cwd(), "src", "data", "siteContent.json");
const SITE_CONTENT_ROW_ID = "main";
export const SITE_CONTENT_TAG = "site-content";

// In-memory cache (60s warm serverless TTL; invalidated immediately on save/reset)
let cachedContent: SiteContent | null = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 60_000;

async function fetchSiteContentFromOrigin(): Promise<SiteContent> {
  // 1. Try reading from Supabase Postgres (site_content table)
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("site_content")
        .select("data, updated_at")
        .eq("id", SITE_CONTENT_ROW_ID)
        .maybeSingle();

      if (!error && data?.data && typeof data.data === "object") {
        return mergeWithDefault(data.data as Partial<SiteContent>);
      }
      if (error) {
        console.warn("Supabase site_content read fallback:", error.message);
      }
    } catch (err) {
      console.warn("Could not fetch site content from Supabase:", err);
    }
  }

  // 2. Try reading from local file if exists (local dev override)
  try {
    if (fs.existsSync(LOCAL_DATA_PATH)) {
      const raw = fs.readFileSync(LOCAL_DATA_PATH, "utf-8");
      if (raw && raw.trim().startsWith("{")) {
        const parsed = JSON.parse(raw);
        return mergeWithDefault(parsed);
      }
    }
  } catch (err) {
    console.warn("Could not read local siteContent.json:", err);
  }

  // 3. Fallback to default
  return defaultSiteContent;
}

const getCachedSiteContent = unstable_cache(
  async () => fetchSiteContentFromOrigin(),
  ["site-content-main"],
  { revalidate: 300, tags: [SITE_CONTENT_TAG] }
);

export async function getSiteContent(): Promise<SiteContent> {
  const now = Date.now();
  if (cachedContent && now - lastFetchTime < CACHE_TTL_MS) {
    return cachedContent;
  }

  const content = await getCachedSiteContent();
  cachedContent = content;
  lastFetchTime = now;
  return content;
}

export async function getFreshSiteContent(): Promise<SiteContent> {
  const full = await fetchSiteContentFromOrigin();
  cachedContent = full;
  lastFetchTime = Date.now();
  return full;
}

export async function getPublicSiteContent(): Promise<Omit<SiteContent, "adminPassword">> {
  const full = await getFreshSiteContent();
  const { adminPassword: _omit, ...safeContent } = full;
  return safeContent;
}

export async function saveSiteContent(newContent: Partial<SiteContent>): Promise<SiteContent> {
  const current = await fetchSiteContentFromOrigin();
  const { adminPassword: _dropNew, ...safeNew } = newContent;
  const { adminPassword: _dropCurr, ...safeCurrent } = current;
  const merged: SiteContent = {
    ...safeCurrent,
    ...safeNew,
    updatedAt: new Date().toISOString(),
  };

  // 1. Save to Supabase Postgres (site_content table) — fail loudly if configured & fails
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { error } = await supabase.from("site_content").upsert(
      {
        id: SITE_CONTENT_ROW_ID,
        data: merged,
        updated_at: merged.updatedAt,
      },
      { onConflict: "id" }
    );
    if (error) {
      throw new Error(
        `Supabase bazasına yazmaq mümkün olmadı (${error.message}). Zəhmət olmasa supabase/schema.sql skriptini Supabase SQL Editor-da icra edin.`
      );
    }
  }

  // 2. Save to local disk if writable (dev convenience)
  try {
    const dir = path.dirname(LOCAL_DATA_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DATA_PATH, JSON.stringify(merged, null, 2), "utf-8");
  } catch {
    // Expected on read-only serverless filesystems
  }

  cachedContent = merged;
  lastFetchTime = Date.now();
  try {
    revalidateTag(SITE_CONTENT_TAG);
  } catch {
    // Ignore outside request context
  }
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
    categories:
      Array.isArray(saved.categories) && saved.categories.length > 0
        ? saved.categories
        : defaultSiteContent.categories,
    partners: {
      badge: {
        ...defaultSiteContent.partners.badge,
        ...(saved.partners?.badge || {}),
      },
      title: {
        ...defaultSiteContent.partners.title,
        ...(saved.partners?.title || {}),
      },
      items: Array.isArray(saved.partners?.items)
        ? saved.partners.items
        : defaultSiteContent.partners.items,
    },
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
      videos: Array.isArray(saved.about?.videos)
        ? saved.about.videos
        : defaultSiteContent.about.videos || [],
    },
    footer: {
      ...defaultSiteContent.footer,
      ...(saved.footer || {}),
    },
    updatedAt: saved.updatedAt || new Date().toISOString(),
  };
}
