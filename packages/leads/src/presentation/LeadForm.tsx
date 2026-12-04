"use client";
import { useState, type FormEvent } from "react";
import { createLeadService } from "../application/service.ts";
import { browserRepository } from "../infrastructure/browserRepository.ts";
import type { LeadInput } from "../domain/lead.ts";

export type LeadFormCopy = {
  fields: Record<Exclude<keyof LeadInput, "source">, string>;
  budgets: string[]; zones: string[]; choose: string; send: string; whatsapp: string; errors: string; done: string; demo: string;
};

export function LeadForm({ copy, whatsappUrl }: { copy: LeadFormCopy; whatsappUrl: string }) {
  const [bad, setBad] = useState<string[]>([]);
  const [wa, setWa] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as unknown as LeadInput;
    const result = createLeadService(browserRepository).submit({ ...d, source: "Sitio web" });
    if (!result.ok) {
      setBad(result.fields); setWa("");
      form.querySelector<HTMLElement>(`[name="${result.fields[0]}"]`)?.focus();
      return;
    }
    setBad([]);
    setWa(`${whatsappUrl}?text=${encodeURIComponent(`${d.name} · ${d.location} · ${d.budget}\n${d.message}`)}`);
    form.reset();
  };
  const input = (name: keyof LeadFormCopy["fields"], type = "text", autoComplete?: string) => (
    <label>{copy.fields[name]}
      <input name={name} type={type} autoComplete={autoComplete} aria-invalid={bad.includes(name) || undefined} />
    </label>
  );
  const select = (name: "location" | "budget", options: string[]) => (
    <label>{copy.fields[name]}
      <select name={name} defaultValue="" aria-invalid={bad.includes(name) || undefined}>
        <option value="">{copy.choose}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      {input("name", "text", "name")}
      {input("email", "email", "email")}
      {input("phone", "tel", "tel")}
      {input("country", "text", "country-name")}
      {select("location", copy.zones)}
      {select("budget", copy.budgets)}
      <label className="full">{copy.fields.message}<textarea name="message" rows={4} /></label>
      <div className="full">
        <button className="btn" type="submit">{copy.send}</button>
        <p role="alert" className="form-error">{bad.length ? copy.errors : ""}</p>
        <div role="status">
          {wa && <p className="form-ok">{copy.done} <a href={wa} target="_blank" rel="noopener">{copy.whatsapp}</a></p>}
        </div>
        <p className="fine">{copy.demo}</p>
      </div>
    </form>
  );
}
