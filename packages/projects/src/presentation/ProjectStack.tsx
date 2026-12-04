"use client";
import { useEffect, useRef, type ReactNode } from "react";

export type StackItem = { key: string; media: ReactNode; title: string; place: string; kind: string; action: ReactNode };

/** Capas a pantalla completa: cada proyecto sube y se monta sobre el anterior. */
export function ProjectStack({ items }: { items: StackItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>(".layer"));
    let frame = 0;
    const paint = () => {
      frame = 0;
      layers.forEach((layer, i) => {
        const next = layers[i + 1];
        const covered = next ? 1 - Math.min(1, Math.max(0, next.getBoundingClientRect().top / innerHeight)) : 0;
        layer.style.setProperty("--covered", covered.toFixed(3));
        const enter = Math.min(1, Math.max(0, layer.getBoundingClientRect().top / innerHeight));
        layer.style.setProperty("--enter", enter.toFixed(3));
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className="stack" ref={root}>
      {items.map((it, i) => (
        <article className="layer" key={it.key}>
          <div className="layer-inner">
            <div className="layer-media">{it.media}</div>
            <div className="layer-text">
              <p className="layer-kind">{it.kind} · {it.place}</p>
              <h3>{it.title}</h3>
              {it.action}
            </div>
            <p className="layer-count" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
