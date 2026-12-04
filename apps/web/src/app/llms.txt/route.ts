import { client } from "@brunka/client-config";
import { dictionary, guides, services, team, zones } from "@brunka/content";
import { listProjects } from "@brunka/projects";
import { absolute } from "@/lib/routes";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${client.name}`, "", dictionary.en.meta.homeDesc, "",
    `Phone/WhatsApp: ${client.phoneDisplay} · Email: ${client.email}`, "",
    "## Services", ...services.map((s) => `- [${s.name.en}](${absolute({ page: "services", id: s.id }, "en")}): ${s.summary.en}`), "",
    "## Areas", ...zones.map((z) => `- [${z.name}](${absolute({ page: "zones", id: z.id }, "en")}): ${z.text.en}`), "",
    "## Projects", ...listProjects().map((p) => `- [${p.name}](${absolute({ page: "projects", id: p.slug }, "en")}): ${p.place.en}. ${p.summary.en}`), "",
    "## Guides", ...guides.map((g) => `- [${g.title.en}](${absolute({ page: "guides", id: g.id }, "en")}): ${g.answer.en}`), "",
    "## Team", ...team.map((m) => `- ${m.name}, ${m.role.en}`), "",
    "## Offices", ...client.offices.map((o) => `- ${o.city}: ${o.street}, ${o.region}`),
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
