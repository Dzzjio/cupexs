import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV.map(({ href }) => ({ url: new URL(href, SITE_URL).toString() }));
}
