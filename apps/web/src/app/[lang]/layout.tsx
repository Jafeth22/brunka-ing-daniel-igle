import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@brunka/client-config";
import { dictionary, zones } from "@brunka/content";
import type { Lang } from "@brunka/kernel";
import { organizationLd, safeJson } from "@brunka/seo";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { Logo } from "@/components/Logo";
import { absoluteMedia } from "@/lib/media";
import { LANGS, allRoutes, href } from "@/lib/routes";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(client.url), applicationName: client.name };
export const viewport: Viewport = { themeColor: "#0d1621" };
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = (await params) as { lang: Lang };
  if (!LANGS.includes(lang)) notFound();
  const d = dictionary[lang];
  const other: Lang = lang === "es" ? "en" : "es";
  const alternates = Object.fromEntries(allRoutes().map((r) => [href(r, lang), href(r, other)]));
  const links = (["projects", "services", "about", "guides", "contact"] as const).map((page) => ({ href: href({ page }, lang), label: d.nav[page] }));
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>
        <Intro home={`/${lang}`}><div className="intro-logo"><Logo width={640} priority /><span className="intro-bar" /></div></Intro>
        <a className="skip" href="#contenido">{d.nav.skip}</a>
        <Header logo={<Logo width={132} />} home={`/${lang}`} links={links} cta={{ href: href({ page: "contact" }, lang), label: d.cta }} alternates={alternates} lang={lang} labels={d.nav} />
        <main id="contenido">{children}</main>
        <footer className="footer">
          <Logo width={240} />
          <p>{d.footer.tagline}</p>
          <ul>{client.socials.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
          <ul>{zones.map((z) => <li key={z.id}><Link href={href({ page: "zones", id: z.id }, lang)}>{z.name}</Link></li>)}</ul>
          <p className="fine">© 2026 {client.name}. {d.footer.rights}</p>
        </footer>
        <div className="dock">
          <a href={`tel:${client.phone}`}>{d.call}</a>
          <a href={client.whatsapp} target="_blank" rel="noopener">{d.whatsapp}</a>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(organizationLd(client, absoluteMedia(client.heroPoster), zones.map((z) => z.name))) }} />
      </body>
    </html>
  );
}
