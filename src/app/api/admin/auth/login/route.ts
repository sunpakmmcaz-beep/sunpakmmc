import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE_NAME, getDefaultAdminCredentials } from "@/lib/auth";
import { getSiteContent } from "@/lib/siteContent";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const defaults = getDefaultAdminCredentials();
    const content = await getSiteContent();

    const expectedUsername = defaults.username;
    const expectedPassword = content.adminPassword || defaults.password;

    if (username !== expectedUsername || password !== expectedPassword) {
      return NextResponse.json(
        { error: "Yanlış istifadəçi adı və ya şifrə (Неверный логин или пароль)" },
        { status: 401 }
      );
    }

    const token = createSessionToken(username);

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

