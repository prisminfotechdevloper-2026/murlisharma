import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const LAST_REVIEWED = new Date("2026-12-27");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_REVIEWED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/opengraph-image`,
        `${SITE_URL}/images/gal-pandit-profile.jpg`,
        `${SITE_URL}/images/hero-havan-1.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/puja-havan`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE_URL}/puja-havan/opengraph-image`,
        `${SITE_URL}/images/hero-havan-1.jpg`,
        `${SITE_URL}/images/havan-vishesh.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/pandit-ji`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        `${SITE_URL}/pandit-ji/opengraph-image`,
        `${SITE_URL}/images/pandit-about.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/mandir`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        `${SITE_URL}/mandir/opengraph-image`,
        `${SITE_URL}/images/dham-hero-nalkheda.jpg`,
        `${SITE_URL}/images/dham-mukhya-mandir.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/anubhav`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${SITE_URL}/anubhav/opengraph-image`],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.75,
      images: [`${SITE_URL}/gallery/opengraph-image`],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/contact/opengraph-image`],
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LAST_REVIEWED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
