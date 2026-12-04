import type { Kind, Project, ZoneId } from "../domain/project.ts";
import { catalog } from "../infrastructure/catalog.ts";

export const listProjects = (f: { kind?: Kind; zone?: ZoneId } = {}): Project[] =>
  catalog.filter((p) => (!f.kind || p.kind === f.kind) && (!f.zone || p.zone === f.zone));

export const findProject = (slug: string) => catalog.find((p) => p.slug === slug);
export const featuredProjects = () => ["la-joya", "casa-danta", "casa-marquard", "casa-mayo", "fishing-lodge", "cabinas-kytor"].map((s) => findProject(s)!);
