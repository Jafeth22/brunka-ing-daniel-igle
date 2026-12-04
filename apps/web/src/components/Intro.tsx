"use client";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

/**
 * Intro con el logo: solo al cargar el sitio entrando por el inicio.
 * Vive en el layout, que no se vuelve a montar al navegar, así que no se repite.
 */
export function Intro({ home, children }: { home: string; children: ReactNode }) {
  const path = usePathname();
  const [show, setShow] = useState(() => path === home);
  if (show && path !== home) setShow(false);
  return show ? <div className="intro" aria-hidden="true">{children}</div> : null;
}
