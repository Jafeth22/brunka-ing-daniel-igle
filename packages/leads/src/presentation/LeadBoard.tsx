"use client";
import { useEffect, useState } from "react";
import { createLeadService } from "../application/service.ts";
import { browserRepository } from "../infrastructure/browserRepository.ts";
import { STAGES, type Lead } from "../domain/lead.ts";

const label = { nuevo: "Nuevo", contactado: "Contactado", reunion: "Reunión", propuesta: "Propuesta", ganado: "Ganado" };

export function LeadBoard() {
  const service = createLeadService(browserRepository);
  const [leads, setLeads] = useState<Lead[]>([]);
  useEffect(() => { setLeads(service.list()); /* eslint-disable-next-line */ }, []);
  const advance = (id: string) => { service.advance(id); setLeads(service.list()); };
  return (
    <div className="board">
      {STAGES.map((s) => {
        const col = leads.filter((l) => l.stage === s);
        return (
          <section key={s} aria-label={label[s]}>
            <h2>{label[s]} <span>{col.length}</span></h2>
            {col.map((l) => (
              <article key={l.id}>
                <h3>{l.name}</h3>
                <p>{l.location} · {l.budget || "Sin presupuesto"}</p>
                <p>{l.country} · {l.source}</p>
                <p><a href={`mailto:${l.email}`}>{l.email}</a></p>
                {s !== "ganado" && <button type="button" onClick={() => advance(l.id)}>Avanzar etapa<span className="sr-only"> de {l.name}</span></button>}
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}
