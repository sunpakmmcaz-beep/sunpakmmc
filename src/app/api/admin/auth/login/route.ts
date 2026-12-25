import { NextResponse } from "next/server";
import {
  checkRateLimit,
  clearRateLimit,
  createSessionToken,
  recordRateLimitHit,
  SESSION_COOKIE_NAME,
  verifyAdminPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const limitKey = `admin-login:${ip}`;
    const limit = checkRateLimit(limitKey, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Çox sayda uğursuz cəhd. ${limit.retryAfterSec} saniyə sonra yenidən cəhd edin.`,
        },
        { status: 429 }
      );
    }

    const { username, password } = await request.json();

    const valid = await verifyAdminPassword(String(username || ""), String(password || ""));
    if (!valid) {
      recordRateLimitHit(limitKey, 10 * 60 * 1000);
      return NextResponse.json(
        { error: "Yanlış istifadəçi adı və ya şifrə (Неверный логин или пароль)" },
        { status: 401 }
      );
    }

    clearRateLimit(limitKey);
    const token = createSessionToken(String(username));

    const response = NextResponse.json({ success: true, username });
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 14 * 24 * 60 * 60, // 14 days
    });

    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Sistem xətası baş verdi" }, { status: 500 });
  }
}
