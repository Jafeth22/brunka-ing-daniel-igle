"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Marca su contenido como "wait" y luego "in" cuando entra en pantalla; la animación vive en el CSS.
 * Sin JavaScript o con movimiento reducido no se marca nada y todo se ve en su estado final.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.reveal = "wait";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.reveal = "in";
      observer.disconnect();
    }, { rootMargin: "0px 0px -15% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}

/** Cifra que rueda como un contador: cada dígito da una vuelta completa antes de detenerse. */
export function Odometer({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="odometer" aria-hidden="true">
        {[...value].map((digit, i) => (
          <span className="digit" key={i}>
            <span style={{ "--to": 10 + Number(digit) } as CSSProperties}>
              {Array.from({ length: 11 + Number(digit) }, (_, n) => <i key={n}>{n % 10}</i>)}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
