import { client } from "@brunka/client-config";
import { guides, services, zones } from "@brunka/content";
import type { Lang } from "@brunka/kernel";
import { listProjects } from "@brunka/projects";

export const LANGS: Lang[] = ["es", "en"];
const section = {
  projects: { es: "proyectos", en: "projects" },
  services: { es: "servicios", en: "services" },
  about: { es: "nosotros", en: "about" },
  guides: { es: "guias", en: "guides" },
  contact: { es: "contacto", en: "contact" },
  zones: { es: "zonas", en: "areas" },
};
export type Section = keyof typeof section;
export type Route = { page: "home" } | { page: Section; id?: string };

const itemSlug = (page: Section, id: string, lang: Lang) =>
  page === "services" ? services.find((s) => s.id === id)!.slug[lang]
  : page === "guides" ? guides.find((g) => g.id === id)!.slug[lang]
  : id;

export const segments = (r: Route, lang: Lang): string[] =>
  r.page === "home" ? [] : [section[r.page][lang], ...(r.id ? [itemSlug(r.page, r.id, lang)] : [])];

export const href = (r: Route, lang: Lang) => `/${[lang, ...segments(r, lang)].join("/")}`;
export const absolute = (r: Route, lang: Lang) => client.url + href(r, lang);

export const allRoutes = (): Route[] => [
  { page: "home" }, { page: "projects" }, { page: "services" }, { page: "about" }, { page: "guides" }, { page: "contact" },
  ...listProjects().map((p) => ({ page: "projects" as const, id: p.slug })),
  ...services.map((s) => ({ page: "services" as const, id: s.id })),
  ...guides.map((g) => ({ page: "guides" as const, id: g.id })),
  ...zones.map((z) => ({ page: "zones" as const, id: z.id })),
];

export const resolve = (lang: Lang, path: string[] = []) => allRoutes().find((r) => segments(r, lang).join("/") === path.join("/"));
