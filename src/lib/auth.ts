import { cookies } from "next/headers";
import crypto from "crypto";

const SESSION_COOKIE_NAME = "sunpak_admin_session";
const SESSION_SECRET = process.env.ADMIN_SECRET || "sunpak_secret_key_2026_packaging_az";

export function getDefaultAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "sunpak2026!",
  };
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

  if (hmac !== expectedHmac) return false;

  // Session valid for 14 days
  const timestamp = parseInt(timestampStr, 10);
  const maxAge = 14 * 24 * 60 * 60 * 1000;
  if (Date.now() - timestamp > maxAge) return false;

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

