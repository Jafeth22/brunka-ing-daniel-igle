import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { client } from "@brunka/client-config";
import { dictionary, guides, services, zones } from "@brunka/content";
import type { Lang } from "@brunka/kernel";
import { findProject } from "@brunka/projects";
import { breadcrumbLd, faqLd, pageLd, safeJson } from "@brunka/seo";
import * as V from "@/components/views";
import { absoluteMedia } from "@/lib/media";
import { LANGS, absolute, allRoutes, resolve, segments, type Route } from "@/lib/routes";

type Props = { params: Promise<{ lang: string; path?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => allRoutes().map((r) => ({ lang, path: segments(r, lang) })));

function info(r: Route, lang: Lang) {
  const d = dictionary[lang];
  const base = { image: client.heroPoster as string, brand: `| ${client.shortName}` };
  if (r.page === "home") return { ...base, title: d.meta.homeTitle, name: d.nav.home, description: d.meta.homeDesc };
  const make = (name: string, description: string, image = base.image, title = name) => ({ ...base, name, title: `${title} ${base.brand}`, description, image });
  if (r.page === "projects") {
    if (!r.id) return make(d.nav.projects, d.projects.allDesc, base.image, d.projects.allTitle);
    const p = findProject(r.id)!;
    return make(p.name, p.summary[lang], p.cover, `${p.name}, ${p.place[lang]}`);
  }
  if (r.page === "services") { const s = services.find((x) => x.id === r.id); return s ? make(s.name[lang], s.summary[lang], base.image, `${s.name[lang]} ${lang === "es" ? "en" : "in"} Costa Rica`) : make(d.nav.services, d.services.desc); }
  if (r.page === "guides") { const g = guides.find((x) => x.id === r.id); return g ? make(g.title[lang], g.answer[lang]) : make(d.nav.guides, d.guides.desc, base.image, d.guides.title); }
  if (r.page === "zones") { const z = zones.find((x) => x.id === r.id)!; return make(z.title[lang], z.text[lang]); }
  if (r.page === "about") return make(d.nav.about, d.about.desc);
  return make(d.nav.contact, d.contact.desc);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, path } = (await params) as { lang: Lang; path?: string[] };
  const r = resolve(lang, path);
  if (!r) return {};
  const i = info(r, lang);
  const index = process.env.NEXT_PUBLIC_INDEXABLE === "1";
  return {
    title: i.title,
    description: i.description,
    alternates: { canonical: absolute(r, lang), languages: { es: absolute(r, "es"), en: absolute(r, "en"), "x-default": absolute(r, "en") } },
    robots: { index, follow: index },
    openGraph: { title: i.title, description: i.description, url: absolute(r, lang), siteName: client.name, locale: lang === "es" ? "es_CR" : "en_US", type: "website", images: [{ url: absoluteMedia(i.image), alt: i.name }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Page({ params }: Props) {
  const { lang, path } = (await params) as { lang: Lang; path?: string[] };
  const r = resolve(lang, path);
  if (!r) notFound();
  const i = info(r, lang);
  const d = dictionary[lang];
  const ld: unknown[] = [];
  if (r.page !== "home") {
    const trail: Route[] = [{ page: "home" }, ...(r.id && r.page !== "zones" ? [{ page: r.page }] : []), r];
    ld.push(breadcrumbLd(trail.map((t) => ({ name: info(t, lang).name, url: absolute(t, lang) }))));
    if (r.id) ld.push(pageLd(r.page === "projects" ? "CreativeWork" : r.page === "guides" ? "Article" : "Service", absolute(r, lang), i.name, i.description, absoluteMedia(i.image), client.url));
  }
  if (r.page === "home" || (r.page === "guides" && !r.id)) ld.push(faqLd(d.faq.items));

  const view =
    r.page === "home" ? <V.Home lang={lang} />
    : r.page === "projects" ? (r.id ? <V.ProjectPage lang={lang} id={r.id} /> : <V.Projects lang={lang} />)
    : r.page === "services" ? (r.id ? <V.ServicePage lang={lang} id={r.id} /> : <V.Services lang={lang} />)
    : r.page === "guides" ? (r.id ? <V.GuidePage lang={lang} id={r.id} /> : <V.Guides lang={lang} />)
    : r.page === "zones" ? <V.ZonePage lang={lang} id={r.id!} />
    : r.page === "about" ? <V.About lang={lang} />
    : <div className="pad-top"><V.Contact lang={lang} level={1} /><V.Faq lang={lang} /></div>;

  // La `key` por ruta hace que React anime la salida de una página y la entrada de la siguiente.
  return (
    <>
      <ViewTransition key={segments(r, lang).join("/")} enter="page-in" exit="page-out" default="none"><div>{view}</div></ViewTransition>
      {ld.map((x, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(x) }} />)}
    </>
  );
}
