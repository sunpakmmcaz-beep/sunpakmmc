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
    sitemap: "https://www.sunpakmmc.com/sitemap.xml",
    host: "https://www.sunpakmmc.com",
  };
}
