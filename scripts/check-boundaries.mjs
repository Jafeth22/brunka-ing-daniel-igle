// Los módulos no se importan entre sí; solo @brunka/kernel es compartido.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const modules = ["projects", "leads", "seo", "content"];
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? (f === "node_modules" ? [] : walk(p)) : [p];
});
const errors = [];
for (const m of modules) {
  for (const file of walk(`packages/${m}/src`)) {
    const code = readFileSync(file, "utf8");
    for (const [, spec] of code.matchAll(/from\s+["']([^"']+)["']/g)) {
      if (spec.startsWith("@brunka/") && spec !== "@brunka/kernel") errors.push(`${file}: importa ${spec}`);
      if (file.includes("/domain/") && /(application|infrastructure|presentation)\//.test(spec)) errors.push(`${file}: domain depende de ${spec}`);
    }
  }
}
for (const file of walk("apps/web/src")) {
  if (/from\s+["']@brunka\/[a-z-]+\/src/.test(readFileSync(file, "utf8"))) errors.push(`${file}: usa un import interno de un módulo`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Fronteras entre módulos: correctas");
