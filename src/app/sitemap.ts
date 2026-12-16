import type { MetadataRoute } from "next";
import { CHANNELS, INDUSTRIES } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://backifytech.com";

  const staticRoutes = [
    "",
    "/services",
    "/features",
    "/industries",
    "/pricing",
    "/about",
    "/contact",
    "/book-a-demo",
  ];

  const serviceRoutes = CHANNELS.map((c) => c.href);
  const industryRoutes = INDUSTRIES.map((i) => i.href);

  return [...staticRoutes, ...serviceRoutes, ...industryRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
