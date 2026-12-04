"use client";
import { useState, type ReactNode } from "react";

export type FilterCard = { key: string; kind: string; zone?: string; node: ReactNode };
type Option = { value: string; label: string };

export function ProjectFilter({ cards, kinds, zones, labels }: { cards: FilterCard[]; kinds: Option[]; zones: Option[]; labels: { kind: string; zone: string; all: string; empty: string } }) {
  const [kind, setKind] = useState("");
  const [zone, setZone] = useState("");
  const shown = (c: FilterCard) => (!kind || c.kind === kind) && (!zone || c.zone === zone);
  const group = (name: string, value: string, set: (v: string) => void, options: Option[]) => (
    <div className="chips" role="group" aria-label={name}>
      <span>{name}</span>
      {[{ value: "", label: labels.all }, ...options].map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => set(o.value)}>{o.label}</button>
      ))}
    </div>
  );
  return (
    <>
      {group(labels.kind, kind, setKind, kinds)}
      {group(labels.zone, zone, setZone, zones)}
      <ul className="grid">{cards.map((c) => <li key={c.key} hidden={!shown(c)}>{c.node}</li>)}</ul>
      <p role="status">{cards.some(shown) ? "" : labels.empty}</p>
    </>
  );
}
