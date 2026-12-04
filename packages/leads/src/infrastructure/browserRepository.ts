import type { Lead } from "../domain/lead.ts";
import type { LeadRepository } from "../application/service.ts";

const KEY = "brunka.leads";
const base = { phone: "+1 555 0100", message: "", createdAt: "2026-11-30T15:00:00.000Z" };
const demo: Lead[] = [
  { ...base, id: "d1", name: "Ejemplo: Sarah M.", email: "sarah@example.com", country: "Estados Unidos", location: "Pavones", budget: "USD 250k–400k", source: "Google", stage: "nuevo" },
  { ...base, id: "d2", name: "Ejemplo: Lukas B.", email: "lukas@example.com", country: "Alemania", location: "Puerto Jiménez", budget: "USD 400k+", source: "Instagram", stage: "reunion" },
  { ...base, id: "d3", name: "Ejemplo: Familia Rojas", email: "rojas@example.com", country: "Costa Rica", location: "Ciudad Neily", budget: "USD 100k–250k", source: "Google Maps", stage: "propuesta" },
];
let memory: Lead[] | null = null;

/** Almacén de demostración: en producción se reemplaza por un adaptador de base de datos. */
export const browserRepository: LeadRepository = {
  all() {
    try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw) as Lead[]; } catch { /* sin almacenamiento */ }
    return memory ?? demo;
  },
  save(leads) {
    memory = leads;
    try { localStorage.setItem(KEY, JSON.stringify(leads)); } catch { /* sin almacenamiento */ }
  },
};
