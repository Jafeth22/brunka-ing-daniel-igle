"use client";
import { useEffect, useState } from "react";

/** El video se carga después de la foto y se omite con movimiento reducido o ahorro de datos. */
export function HeroVideo({ src }: { src: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setOn(!save && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return on && src ? <video className="hero-video" src={src} autoPlay muted loop playsInline aria-hidden="true" /> : null;
}
