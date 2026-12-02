import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE_NAME, verifyAdminPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const valid = await verifyAdminPassword(String(username || ""), String(password || ""));
    if (!valid) {
      return NextResponse.json(
        { error: "Yanlış istifadəçi adı və ya şifrə (Неверный логин или пароль)" },
        { status: 401 }
      );
    }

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
