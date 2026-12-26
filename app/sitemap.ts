import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.baglamukhihawanpandit.com";
  const now = new Date();

  const routes = [
    "",
    "/pandit-ji",
    "/mandir",
    "/puja-havan",
    "/anubhav",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}