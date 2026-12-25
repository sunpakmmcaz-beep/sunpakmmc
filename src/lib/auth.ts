import { cookies } from "next/headers";
import crypto from "crypto";
import { getSupabaseAdminClient } from "./supabase";

const SESSION_COOKIE_NAME = "sunpak_admin_session";
const SESSION_SECRET = process.env.ADMIN_SECRET || "sunpak_secret_key_2026_packaging_az";
const ADMIN_AUTH_KEY = "admin_auth";

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxAttempts: number = 5,
  windowMs: number = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || now > entry.resetAt) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordRateLimitHit(
  key: string,
  windowMs: number = 10 * 60 * 1000
): void {
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
  } else {
    entry.count += 1;
  }
}

export function clearRateLimit(key: string): void {
  rateLimitStore.delete(key);
}

export function getDefaultAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "sunpak2026!",
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, stored: string): boolean {
  if (stored.startsWith("scrypt:")) {
    const [, salt, hashHex] = stored.split(":");
    if (!salt || !hashHex) return false;
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hashHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  }
  const a = Buffer.from(password);
  const b = Buffer.from(stored);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function verifyAdminPassword(username: string, password: string): Promise<boolean> {
  const defaults = getDefaultAdminCredentials();
  if (username !== defaults.username) return false;

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", ADMIN_AUTH_KEY)
        .maybeSingle();

      if (!error && data?.value && typeof (data.value as { passwordHash?: string }).passwordHash === "string") {
        return verifyPasswordHash(password, (data.value as { passwordHash: string }).passwordHash);
      }
    } catch {
      // Fall through to env/default check if table is not created yet
    }
  }

  return verifyPasswordHash(password, defaults.password);
}

export async function setAdminPasswordHash(newPassword: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { ok: false, error: "Supabase konfiqurasiya olunmayıb" };
  }

  const passwordHash = hashPassword(newPassword);
  const { error } = await supabase.from("admin_settings").upsert(
    {
      key: ADMIN_AUTH_KEY,
      value: { passwordHash },
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );

  if (error) {
    return {
      ok: false,
      error: `Supabase admin_settings cədvəlinə yazmaq mümkün olmadı: ${error.message}. Zəhmət olmasa supabase/schema.sql skriptini SQL Editor-da icra edin.`,
    };
  }

  return { ok: true };
}

export function createSessionToken(username: string): string {
  const timestamp = Date.now();
  const data = `${username}:${timestamp}`;
  const hmac = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("hex");
  return `${data}:${hmac}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const [username, timestampStr, hmac] = parts;
  const data = `${username}:${timestampStr}`;
  const expectedHmac = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("hex");

  const hmacBuf = Buffer.from(hmac);
  const expectedBuf = Buffer.from(expectedHmac);
  if (hmacBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(hmacBuf, expectedBuf)) {
    return false;
  }

  // Session valid for 14 days
  const timestamp = parseInt(timestampStr, 10);
  const maxAge = 14 * 24 * 60 * 60 * 1000;
  if (Number.isNaN(timestamp) || Date.now() - timestamp > maxAge) return false;

  return true;
}

export async function isAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}

export { SESSION_COOKIE_NAME };
