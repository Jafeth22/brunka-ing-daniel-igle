const paths: Record<string, string> = {
  diseno: "M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-6h4v6",
  ingenieria: "M3 20h18M5 20V8h14v12M5 8l7 12 7-12M3 8h18",
  permisos: "M6 3h9l4 4v14H6zM14 3v5h5M9 14l2.2 2.2L16 11.5",
  direccion: "M4 18h16M6 18v-3a6 6 0 0 1 12 0v3M10 9.4V5h4v4.4",
  renders: "M12 3 4 7.5v9L12 21l8-4.5v-9zM4 7.5 12 12l8-4.5M12 12v9",
};

export function ServiceIcon({ id }: { id: string }) {
  return (
    <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  );
}
