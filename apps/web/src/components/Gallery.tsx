"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Item = { src: string; alt: string };
type Labels = { open: string; close: string; prev: string; next: string; zoomIn: string; zoomOut: string };

const ZOOM = 2.5;
const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Galería con visor: clic para ampliar, otro clic para acercar, flechas, miniaturas y deslizar en celular. */
export function Gallery({ items, labels }: { items: Item[]; labels: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const drag = useRef<{ x: number; y: number; origin: { x: number; y: number }; moved: boolean } | null>(null);
  const open = index !== null;

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const show = (i: number) => {
    setIndex((i + items.length) % items.length);
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  };

  const at = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: clamp(((e.clientX - box.left) / box.width) * 100), y: clamp(((e.clientY - box.top) / box.height) * 100) };
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, origin, moved: false };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true;
    if (!zoomed) return;
    // Con mouse la vista sigue al cursor; con el dedo se arrastra la imagen.
    if (e.pointerType === "mouse") return setOrigin(at(e));
    if (!d) return;
    const box = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: clamp(d.origin.x - ((e.clientX - d.x) / (box.width * (ZOOM - 1))) * 100),
      y: clamp(d.origin.y - ((e.clientY - d.y) / (box.height * (ZOOM - 1))) * 100),
    });
  };

  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || index === null) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      setOrigin(at(e));
      setZoomed(!zoomed);
    } else if (!zoomed && Math.abs(dx) > 50) {
      show(index + (dx < 0 ? 1 : -1));
    }
  };

  const key = (e: KeyboardEvent) => {
    if (index === null) return;
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  };

  return (
    <>
      <div className="gallery">
        {items.map((it, i) => (
          <button key={it.src} type="button" onClick={() => show(i)} aria-label={`${labels.open}: ${it.alt}`}>
            <Image src={it.src} alt={it.alt} fill sizes={i === 0 || (i === items.length - 1 && i % 2 === 1) ? "100vw" : "(min-width: 700px) 50vw, 100vw"} style={{ objectFit: "cover" }} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" onClose={() => setIndex(null)} onKeyDown={key} aria-label={index === null ? undefined : items[index].alt}>
        {index !== null && (
          <>
            <div className="lb-bar">
              <p aria-live="polite">{index + 1} / {items.length}</p>
              <div>
                <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>{zoomed ? labels.zoomOut : labels.zoomIn}</button>
                <button type="button" onClick={() => dialog.current?.close()}>{labels.close}</button>
              </div>
            </div>
            <div className="lb-view">
              <div className={`lb-stage${zoomed ? " is-zoomed" : ""}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null; }}>
                <div className="lb-zoom" style={{ transform: `scale(${zoomed ? ZOOM : 1})`, transformOrigin: `${origin.x}% ${origin.y}%` }}>
                  <Image key={items[index].src} src={items[index].src} alt={items[index].alt} fill sizes={zoomed ? "250vw" : "100vw"} draggable={false} style={{ objectFit: "contain" }} />
                </div>
              </div>
              <button type="button" className="lb-arrow lb-prev" aria-label={labels.prev} onClick={() => show(index - 1)}>‹</button>
              <button type="button" className="lb-arrow lb-next" aria-label={labels.next} onClick={() => show(index + 1)}>›</button>
            </div>
            <div className="lb-thumbs">
              {items.map((it, i) => (
                <button key={it.src} type="button" aria-label={it.alt} aria-current={i === index} onClick={() => show(i)}>
                  <Image src={it.src} alt="" fill sizes="92px" style={{ objectFit: "cover" }} />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
