import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/account", "/api/"],
      },
    ],
    sitemap: "https://sunpak.az/sitemap.xml",
    host: "https://sunpak.az",
  };
}
