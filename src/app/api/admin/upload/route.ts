import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdminClient, SUPABASE_MEDIA_BUCKET } from "@/lib/supabase";
import { products as initialProducts } from "@/data/products";
import fs from "fs";
import path from "path";

export interface MediaAssetItem {
  url: string;
  name: string;
  source: "supabase" | "local";
  storagePath?: string;
}

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  const assets: MediaAssetItem[] = [];
  const seenUrls = new Set<string>();

  const pushAsset = (asset: MediaAssetItem) => {
    if (!asset.url || seenUrls.has(asset.url)) return;
    seenUrls.add(asset.url);
    assets.push(asset);
  };

  // 1. List uploaded images from Supabase Storage bucket (media/uploads)
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .list("uploads", { limit: 200, sortBy: { column: "created_at", order: "desc" } });

      if (!error && data) {
        for (const f of data) {
          if (!f.name || f.name.startsWith(".")) continue;
          const storagePath = `uploads/${f.name}`;
          const { data: pub } = supabase.storage
            .from(SUPABASE_MEDIA_BUCKET)
            .getPublicUrl(storagePath);
          pushAsset({
            url: pub.publicUrl,
            name: f.name,
            source: "supabase",
            storagePath,
          });
        }
      }
    } catch {
      // ignore storage list error
    }
  }

  // 2. Collect all bundled static product images (guaranteed available on Vercel serverless)
  for (const prod of initialProducts) {
    if (prod.imageUrl) {
      pushAsset({
        url: prod.imageUrl,
        name: prod.imageUrl.split("/").pop() || prod.imageUrl,
        source: "local",
      });
    }
    if (prod.sizeImages) {
      for (const imgUrl of Object.values(prod.sizeImages)) {
        if (imgUrl) {
          pushAsset({
            url: imgUrl,
            name: imgUrl.split("/").pop() || imgUrl,
            source: "local",
          });
        }
      }
    }
  }

  // 3. Also scan public/images/products on disk if available
  try {
    const productsDir = path.join(process.cwd(), "public", "images", "products");
    if (fs.existsSync(productsDir)) {
      const files = fs
        .readdirSync(productsDir)
        .filter((f) => /\.(jpg|jpeg|png|webp|svg|avif|gif)$/i.test(f))
        .sort();
      for (const f of files) {
        pushAsset({
          url: `/images/products/${f}`,
          name: f,
          source: "local",
        });
      }
    }
  } catch {
    // ignore fs read error
  }

  return NextResponse.json({
    urls: assets.map((a) => a.url),
    assets,
  });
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
        return NextResponse.json({
          success: true,
          url: pub.publicUrl,
          asset: {
            url: pub.publicUrl,
            name: safeFilename,
            source: "supabase",
            storagePath,
          },
        });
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
    return NextResponse.json({
      success: true,
      url: publicUrl,
      asset: { url: publicUrl, name: safeFilename, source: "local" },
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Faylı yükləmək mümkün olmadı" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "İcazə verilmədi (Unauthorized)" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const storagePath = searchParams.get("path") || "";

    if (!storagePath || !storagePath.startsWith("uploads/") || storagePath.includes("..")) {
      return NextResponse.json({ error: "Yanlış fayl yolu" }, { status: 400 });
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase konfiqurasiya olunmayıb" }, { status: 500 });
    }

    const { error } = await supabase.storage
      .from(SUPABASE_MEDIA_BUCKET)
      .remove([storagePath]);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Faylı silmək mümkün olmadı" }, { status: 500 });
  }
}
