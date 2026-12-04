import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { client } from "@brunka/client-config";
import { dictionary, guides, services, team, testimonials, zones } from "@brunka/content";
import type { Lang } from "@brunka/kernel";
import { LeadForm } from "@brunka/leads/ui";
import { featuredProjects, findProject, listProjects, type Project } from "@brunka/projects";
import { ProjectFilter, ProjectStack } from "@brunka/projects/ui";
import { media } from "@/lib/media";
import { href } from "@/lib/routes";
import { Gallery } from "./Gallery";
import { HeroVideo } from "./HeroMedia";
import { Odometer, Reveal } from "./Motion";
import { Photo } from "./Photo";
import { ServiceIcon } from "./ServiceIcon";

type P = { lang: Lang };
/** Posición dentro de una lista, para escalonar las animaciones. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;
const alt = (p: Project, lang: Lang) => `${p.name}: ${p.place[lang]} — ${lang === "es" ? "diseño de Brunka" : "design by Brunka"}`;

function Card({ p, lang }: P & { p: Project }) {
  const d = dictionary[lang].projects;
  return (
    <Link className="card" href={href({ page: "projects", id: p.slug }, lang)}>
      <span className="card-media"><Photo file={p.cover} alt={alt(p, lang)} sizes="(min-width: 900px) 33vw, 100vw" /></span>
      <strong>{p.name}</strong>
      <span>{d[p.kind]} · {p.place[lang]}</span>
    </Link>
  );
}

const Grid = ({ items, lang }: P & { items: Project[] }) => <ul className="grid">{items.map((p) => <li key={p.slug}><Card p={p} lang={lang} /></li>)}</ul>;

export function Contact({ lang, level = 2 }: P & { level?: 1 | 2 }) {
  const d = dictionary[lang];
  const H = `h${level}` as "h1" | "h2";
  return (
    <section className="section contact" id="consulta">
      <div>
        <H>{d.contact.title}</H>
        <p>{d.contact.lead}</p>
        <p className="direct">
          <a className="btn btn-ghost" href={client.whatsapp} target="_blank" rel="noopener">{d.whatsapp}</a>
          <a href={`tel:${client.phone}`}>{client.phoneDisplay}</a>
          <a href={`mailto:${client.email}`}>{client.email}</a>
        </p>
        <h3>{d.contact.offices}</h3>
        <ul className="offices">{client.offices.map((o) => <li key={o.city}><strong>{o.city}</strong><br />{o.street}, {o.region}</li>)}</ul>
      </div>
      <LeadForm copy={d.form} whatsappUrl={client.whatsapp} />
    </section>
  );
}

function Process({ lang }: P) {
  const d = dictionary[lang].process;
  return (
    <section className="section">
      <h2>{d.title}</h2>
      <Reveal>
        <ol className="timeline">{d.steps.map(([name, text, gets], i) => (
          <li key={name} style={order(i)}>
            <span className="node" aria-hidden="true">{i + 1}</span>
            <div className="step">
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="gets"><strong>{d.receive}</strong>{gets}</p>
            </div>
          </li>
        ))}</ol>
      </Reveal>
    </section>
  );
}

function Team({ lang }: P) {
  return (
    <section className="section">
      <h2>{dictionary[lang].team.title}</h2>
      <ul className="team">{team.map((m) => (
        <li key={m.name}><span className="team-photo"><Photo file={m.photo} alt={`${m.name}, ${m.role[lang]}`} sizes="(min-width: 900px) 25vw, 50vw" /></span><h3>{m.name}</h3><p>{m.role[lang]}</p></li>
      ))}</ul>
    </section>
  );
}

function ServiceList({ lang }: P) {
  const d = dictionary[lang].services;
  return (
    <Reveal>
      <ul className="services">{services.map((s, i) => (
        <li key={s.id} style={order(i)}>
          <Link className="service" href={href({ page: "services", id: s.id }, lang)}>
            <span className="service-media"><Photo file={s.cover} alt="" sizes="(min-width: 1000px) 50vw, 100vw" /></span>
            <span className="service-body">
              <ServiceIcon id={s.id} />
              <h3>{s.name[lang]}</h3>
              <p>{s.summary[lang]}</p>
              <ul className="service-items">{s.items.map((x) => <li key={x.es}>{x[lang]}</li>)}</ul>
              <span className="service-more">{d.more} <span aria-hidden="true">→</span></span>
            </span>
          </Link>
        </li>
      ))}</ul>
    </Reveal>
  );
}

function ZoneLinks({ lang }: P) {
  const d = dictionary[lang].zones;
  return (
    <section className="section">
      <h2>{d.title}</h2>
      <Reveal>
        <ul className="zone-cards">{zones.map((z, i) => {
          const p = z.project ? findProject(z.project)! : undefined;
          return (
            <li key={z.id} style={order(i)}>
              <Link href={href({ page: "zones", id: z.id }, lang)}>
                {p
                  ? <Photo file={p.cover} alt={alt(p, lang)} sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" />
                  : <Image src={z.photo!.src} alt={z.name} fill sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" style={{ objectFit: "cover" }} />}
                {p && <small>{d.render}: {p.name}</small>}
                <span><strong>{z.name}</strong>{z.title[lang]}</span>
              </Link>
            </li>
          );
        })}</ul>
      </Reveal>
      <p className="fine">{d.photos}: {zones.filter((z) => z.photo).map((z, i) => (
        <span key={z.id}>{i > 0 && " · "}<a href={z.photo!.source} target="_blank" rel="noopener">{z.name}, {z.photo!.author} ({z.photo!.license})</a></span>
      ))}</p>
    </section>
  );
}

function Testimonials({ lang }: P) {
  const d = dictionary[lang].testimonials;
  return (
    <section className="section">
      <h2>{d.title}</h2>
      <Reveal>
        <ul className="quotes">{testimonials.map((q, i) => (
          <li key={q.name} style={order(i)}>
            <figure>
              <blockquote><p>{q.text[lang]}</p></blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{q.photo ? <Image src={q.photo} alt="" fill sizes="72px" style={{ objectFit: "cover" }} /> : q.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}</span>
                <span><strong>{q.name}</strong>{q.project && <span>{q.project}</span>}{lang !== q.original && <small>{d.translated}</small>}</span>
              </figcaption>
            </figure>
          </li>
        ))}</ul>
      </Reveal>
    </section>
  );
}

export function Faq({ lang }: P) {
  const d = dictionary[lang].faq;
  return (
    <section className="section narrow">
      <h2>{d.title}</h2>
      {d.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
    </section>
  );
}

export function Home({ lang }: P) {
  const d = dictionary[lang];
  return (
    <>
      <section className="hero">
        <div className="hero-bg"><Photo file={client.heroPoster} alt={alt(findProject("la-joya")!, lang)} priority /><HeroVideo src={process.env.NEXT_PUBLIC_FOTOS_LOCALES === "1" ? "/photos/portada.mp4" : client.heroVideo} /></div>
        <div className="hero-copy">
          <p className="eyebrow">{d.hero.eyebrow}</p>
          <h1>{d.hero.title}</h1>
          <p>{d.hero.text}</p>
          <p className="actions"><Link className="btn" href={href({ page: "contact" }, lang)}>{d.cta}</Link><a className="btn btn-ghost" href="#proyectos">{d.hero.secondary}</a></p>
          <p className="fine">{d.hero.scroll} ↓</p>
        </div>
      </section>
      <div className="over">
        <section className="section">
          <Reveal><dl className="stats">{d.stats.map(([n, l], i) => <div key={l} style={order(i)}><dt>{l}</dt><dd><Odometer value={n} /></dd></div>)}</dl></Reveal>
          <h2 id="proyectos">{d.projects.title}</h2>
          <p className="fine">{d.projects.render}</p>
        </section>
        <ProjectStack items={featuredProjects().map((p) => ({ key: p.slug, title: p.name, place: p.place[lang], kind: d.projects[p.kind], action: <Link className="btn btn-ghost" href={href({ page: "projects", id: p.slug }, lang)}>{d.projects.view}<span className="sr-only"> {p.name}</span></Link>, media: <Photo file={p.cover} alt={alt(p, lang)} /> }))} />
        <div className="sheet">
          <p className="center"><Link className="btn btn-ghost" href={href({ page: "projects" }, lang)}>{d.projects.all}</Link></p>
          <section className="section"><h2>{d.remote.title}</h2><ul className="points">{d.remote.points.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ul></section>
        </div>
        <div className="sheet alt"><section className="section"><h2>{d.services.title}</h2><ServiceList lang={lang} /></section></div>
        <div className="sheet light"><Process lang={lang} /></div>
        <div className="sheet"><Team lang={lang} /></div>
        <div className="sheet alt">
          <Testimonials lang={lang} />
          <ZoneLinks lang={lang} />
          <Faq lang={lang} />
        </div>
        <div className="sheet"><Contact lang={lang} /></div>
      </div>
    </>
  );
}

function PageHead({ title, text, cover, coverAlt }: { title: string; text: string; cover: string; coverAlt: string }) {
  return (
    <section className="page-head">
      <div className="hero-bg"><Photo file={cover} alt={coverAlt} priority /></div>
      <div className="hero-copy"><h1>{title}</h1><p>{text}</p></div>
    </section>
  );
}

export function Projects({ lang }: P) {
  const d = dictionary[lang].projects;
  return (
    <>
      <PageHead title={d.allTitle} text={d.allDesc} cover="2024/10/CASA_DANTA_10.jpg" coverAlt={alt(findProject("casa-danta")!, lang)} />
      <section className="section">
        <h2 className="sr-only">{dictionary[lang].nav.projects}</h2>
        <ProjectFilter
          labels={{ kind: d.kind, zone: d.zone, all: d.any, empty: d.empty }}
          kinds={[{ value: "casa", label: d.casa }, { value: "hospedaje", label: d.hospedaje }]}
          zones={zones.map((z) => ({ value: z.id, label: z.name }))}
          cards={listProjects().map((p) => ({ key: p.slug, kind: p.kind, zone: p.zone, node: <Card p={p} lang={lang} /> }))}
        />
        <p className="fine">{d.render}</p>
      </section>
      <Contact lang={lang} />
    </>
  );
}

export function ProjectPage({ lang, id }: P & { id: string }) {
  const d = dictionary[lang].projects;
  const p = findProject(id)!;
  return (
    <>
      <PageHead title={p.name} text={`${d[p.kind]} · ${p.place[lang]}`} cover={p.cover} coverAlt={alt(p, lang)} />
      <section className="section narrow">
        <h2>{d.about}</h2><p className="lead">{p.summary[lang]}</p>
        <ul className="tags">{p.highlights.map((h) => <li key={h.es}>{h[lang]}</li>)}</ul>
        {p.zone && <p><Link href={href({ page: "zones", id: p.zone }, lang)}>{zones.find((z) => z.id === p.zone)!.title[lang]}</Link></p>}
      </section>
      <section className="section">
        <h2>{d.gallery}</h2>
        <Gallery labels={d.viewer} items={[p.cover, ...p.gallery].map((g, i) => ({ src: media(g), alt: `${alt(p, lang)} (${i + 1})` }))} />
        <p className="fine">{d.viewer.hint} {d.render}</p>
        <p><Link className="btn" href={href({ page: "contact" }, lang)}>{d.wants} {dictionary[lang].cta}</Link></p>
      </section>
    </>
  );
}

export function Services({ lang }: P) {
  const d = dictionary[lang].services;
  return (<><PageHead title={d.title} text={d.desc} cover="2021/07/CASA_MARQUARD_13.jpg" coverAlt={alt(findProject("casa-marquard")!, lang)} /><section className="section"><h2 className="sr-only">{dictionary[lang].nav.services}</h2><ServiceList lang={lang} /></section><Process lang={lang} /><Contact lang={lang} /></>);
}

export function ServicePage({ lang, id }: P & { id: string }) {
  const s = services.find((x) => x.id === id)!;
  return (<><PageHead title={`${s.name[lang]} ${lang === "es" ? "en Costa Rica" : "in Costa Rica"}`} text={s.summary[lang]} cover="2024/10/CDR4.png" coverAlt={alt(findProject("casa-mayo")!, lang)} /><section className="section narrow"><h2>{dictionary[lang].services.includes}</h2><ul className="tags">{s.items.map((i) => <li key={i.es}>{i[lang]}</li>)}</ul></section><Process lang={lang} /><Contact lang={lang} /></>);
}

export function About({ lang }: P) {
  const d = dictionary[lang].about;
  return (<><PageHead title={d.title} text={d.desc} cover="2024/10/CDR4.png" coverAlt={alt(findProject("casa-mayo")!, lang)} /><section className="section narrow"><p className="lead">{d.vision}</p></section><Team lang={lang} /><ZoneLinks lang={lang} /><Contact lang={lang} /></>);
}

export function Guides({ lang }: P) {
  const d = dictionary[lang].guides;
  return (<><PageHead title={d.title} text={d.desc} cover="2024/11/CABINAS_KYTOR_15-scaled.jpg" coverAlt={alt(findProject("cabinas-kytor")!, lang)} /><section className="section"><h2 className="sr-only">{dictionary[lang].nav.guides}</h2><ul className="rows">{guides.map((g) => <li key={g.id}><Link href={href({ page: "guides", id: g.id }, lang)}><h3>{g.title[lang]}</h3><p>{g.answer[lang]}</p><span>{d.read}</span></Link></li>)}</ul></section><Faq lang={lang} /></>);
}

export function GuidePage({ lang, id }: P & { id: string }) {
  const g = guides.find((x) => x.id === id)!;
  return (<><article className="section narrow article"><h1>{g.title[lang]}</h1><p className="notice">{dictionary[lang].guides.draft}</p><p className="lead">{g.answer[lang]}</p><ol>{g.sections.map((s) => <li key={s.es}>{s[lang]}</li>)}</ol></article><Contact lang={lang} /></>);
}

export function ZonePage({ lang, id }: P & { id: string }) {
  const z = zones.find((x) => x.id === id)!;
  const list = listProjects({ zone: z.id });
  const cover = list[0] ?? findProject("la-joya")!;
  return (<><PageHead title={z.title[lang]} text={z.text[lang]} cover={cover.cover} coverAlt={alt(cover, lang)} /><section className="section"><h2>{dictionary[lang].zones.projectsIn}</h2><Grid items={list} lang={lang} /></section><Contact lang={lang} /></>);
}
