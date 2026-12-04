"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

type Props = { logo: ReactNode; home: string; links: { href: string; label: string }[]; cta: { href: string; label: string }; alternates: Record<string, string>; lang: "es" | "en"; labels: { menu: string; close: string; lang: string } };

export function Header({ logo, home, links, cta, alternates, lang, labels }: Props) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  const other = lang === "es" ? "en" : "es";
  return (
    <header className={`header${open ? " is-open" : ""}`}>
      <Link href={home} className="brand">{logo}</Link>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? labels.close : labels.menu}</button>
      <nav id="nav" aria-label={labels.menu}>
        {links.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>)}
        <span className="langs" role="group" aria-label={labels.lang}>
          <span aria-current="true">{lang.toUpperCase()}</span>
          <a href={alternates[path] ?? `/${other}`} hrefLang={other} lang={other}>{other.toUpperCase()}</a>
        </span>
        <Link className="btn btn-small" href={cta.href}>{cta.label}</Link>
      </nav>
    </header>
  );
}
