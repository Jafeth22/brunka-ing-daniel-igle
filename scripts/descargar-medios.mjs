// Descarga las fotos del sitio actual a apps/web/public/photos (ejecutar con `pnpm fotos`).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const base = "https://architectengineer.cr/wp-content/uploads/";
const { listProjects } = await import("../packages/projects/src/index.ts");
const people = readFileSync("packages/content/src/people.ts", "utf8").matchAll(/photo: "([^"]+)"/g);
const files = new Set(["2021/09/logo-blanco.png", ...listProjects().flatMap((p) => [p.cover, ...p.gallery]), ...[...people].map((m) => m[1])]);
const out = "apps/web/public/photos";
mkdirSync(out, { recursive: true });
for (const f of files) {
  const r = await fetch(base + f);
  if (!r.ok) { console.error("Falló", f, r.status); continue; }
  writeFileSync(`${out}/${f.replace(/\//g, "_")}`, Buffer.from(await r.arrayBuffer()));
  console.log("ok", f);
}
const { client } = await import("../packages/client-config/src/index.ts");
const v = await fetch(client.heroVideo);
if (v.ok) writeFileSync(`${out}/portada.mp4`, Buffer.from(await v.arrayBuffer()));
console.log("Listo. Inicie con NEXT_PUBLIC_FOTOS_LOCALES=1 (archivo apps/web/.env.local).");
