import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "/" },
    { url: "/services" },
    { url: "/gallery" },
    { url: "/studio" },
    { url: "/process" },
    { url: "/journal" },
    { url: "/contact" },
  ];
}