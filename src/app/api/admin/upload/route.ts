import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdminClient, SUPABASE_MEDIA_BUCKET } from "@/lib/supabase";
import fs from "fs";
import path from "path";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ urls: [] });
  }

  try {
    const { data, error } = await supabase.storage
      .from(SUPABASE_MEDIA_BUCKET)
      .list("uploads", { limit: 100, sortBy: { column: "created_at", order: "desc" } });

    if (error || !data) {
      return NextResponse.json({ urls: [] });
    }

    const urls = data
      .filter((f) => f.name && !f.name.startsWith("."))
      .map((f) => {
        const { data: pub } = supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .getPublicUrl(`uploads/${f.name}`);
        return pub.publicUrl;
      });

    return NextResponse.json({ urls });
  } catch {
    return NextResponse.json({ urls: [] });
  }
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Fayl tapılmadı (Файл не найден)" }, { status: 400 });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
      "image/avif",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Yalnız şəkil formatları dəstəklənir (JPG, PNG, WEBP, SVG)" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const safeFilename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    // 1. Upload to Supabase Storage
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const storagePath = `uploads/${safeFilename}`;
      let { error } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .upload(storagePath, buffer, {
          contentType: file.type,
          upsert: false,
        });

      // Ensure bucket exists if not yet created
      if (error && error.message?.toLowerCase().includes("bucket")) {
        await supabase.storage.createBucket(SUPABASE_MEDIA_BUCKET, { public: true });
        const retry = await supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .upload(storagePath, buffer, {
            contentType: file.type,
            upsert: false,
          });
        error = retry.error;
      }

      if (!error) {
        const { data: pub } = supabase.storage
          .from(SUPABASE_MEDIA_BUCKET)
          .getPublicUrl(storagePath);
        return NextResponse.json({ success: true, url: pub.publicUrl });
      }
      console.warn("Supabase storage upload error, falling back to local:", error.message);
    }

    // 2. Local fallback save in public/images/uploads
    const uploadDir = path.join(process.cwd(), "public", "images", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, safeFilename);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/images/uploads/${safeFilename}`;
    return NextResponse.json({ success: true, url: publicUrl });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Faylı yükləmək mümkün olmadı" }, { status: 500 });
  }
}

