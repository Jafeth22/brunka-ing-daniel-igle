export const STAGES = ["nuevo", "contactado", "reunion", "propuesta", "ganado"] as const;
export type Stage = (typeof STAGES)[number];

export type LeadInput = { name: string; email: string; phone: string; country: string; location: string; budget: string; message: string; source: string };
export type Lead = LeadInput & { id: string; stage: Stage; createdAt: string };

export function validateLead(i: LeadInput): (keyof LeadInput)[] {
  const bad: (keyof LeadInput)[] = [];
  if (i.name.trim().length < 2) bad.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email.trim())) bad.push("email");
  if (i.phone.replace(/\D/g, "").length < 7) bad.push("phone");
  if (!i.location.trim()) bad.push("location");
  return bad;
}
export const nextStage = (s: Stage): Stage => STAGES[Math.min(STAGES.indexOf(s) + 1, STAGES.length - 1)]!;
