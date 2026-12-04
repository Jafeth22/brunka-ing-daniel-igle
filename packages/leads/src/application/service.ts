import { bus } from "@brunka/kernel";
import { nextStage, validateLead, type Lead, type LeadInput } from "../domain/lead.ts";

export type LeadRepository = { all(): Lead[]; save(leads: Lead[]): void };

export function createLeadService(repo: LeadRepository) {
  return {
    list: () => repo.all(),
    submit(input: LeadInput): { ok: true; lead: Lead } | { ok: false; fields: (keyof LeadInput)[] } {
      const fields = validateLead(input);
      if (fields.length) return { ok: false, fields };
      const lead: Lead = { ...input, id: `L${Date.now().toString(36)}`, stage: "nuevo", createdAt: new Date().toISOString() };
      repo.save([lead, ...repo.all()]);
      bus.emit("lead.created", { id: lead.id, location: lead.location, budget: lead.budget });
      return { ok: true, lead };
    },
    advance(id: string) {
      repo.save(repo.all().map((l) => (l.id === id ? { ...l, stage: nextStage(l.stage) } : l)));
    },
  };
}
