import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://backifytech.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/thank-you", "/privacy-policy", "/terms"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
