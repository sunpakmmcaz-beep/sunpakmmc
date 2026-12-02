import { NextResponse } from "next/server";
import { isAuthenticated, setAdminPasswordHash } from "@/lib/auth";

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  try {
    const { newPassword } = await request.json();
    const pwd = String(newPassword || "");

    if (pwd.length < 6) {
      return NextResponse.json(
        { error: "Şifrə ən azı 6 simvoldan ibarət olmalıdır" },
        { status: 400 }
      );
    }

    const result = await setAdminPasswordHash(pwd);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Şifrə yenilənə bilmədi" }, { status: 500 });
  }
}
