import type { MetadataRoute } from "next";
import { LANGS, absolute, allRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().flatMap((r) => LANGS.map((lang) => ({ url: absolute(r, lang), alternates: { languages: { es: absolute(r, "es"), en: absolute(r, "en") } } })));
}
