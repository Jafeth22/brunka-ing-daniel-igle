type Office = { city: string; region: string; street: string };
export type Business = { name: string; alternateNames: readonly string[]; url: string; phone: string; email: string; socials: readonly { url: string }[]; offices: readonly Office[] };

export const organizationLd = (b: Business, image: string, areas: string[]) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${b.url}/#organization`,
  name: b.name,
  alternateName: [...b.alternateNames],
  url: b.url,
  telephone: b.phone,
  email: b.email,
  image,
  sameAs: b.socials.map((s) => s.url),
  address: b.offices.map((o) => ({ "@type": "PostalAddress", streetAddress: o.street, addressLocality: o.city, addressRegion: o.region, addressCountry: "CR" })),
  areaServed: areas,
  knowsLanguage: ["es", "en"],
});

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: i.url })),
});

export const faqLd = (qa: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: qa.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
});

export const pageLd = (type: "CreativeWork" | "Article" | "Service", url: string, name: string, description: string, image: string, orgUrl: string) => ({
  "@context": "https://schema.org",
  "@type": type,
  url, name, headline: name, description, image,
  [type === "Service" ? "provider" : "author"]: { "@id": `${orgUrl}/#organization` },
});

export const safeJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
