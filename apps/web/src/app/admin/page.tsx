import Link from "next/link";
import { LeadBoard } from "@brunka/leads/ui";

const report = [
  ["Visitas desde Google", "1 240", "+18 %"],
  ["Clics en WhatsApp", "86", "+12 %"],
  ["Llamadas", "31", "+4 %"],
  ["Solicitudes de consulta", "22", "+9 %"],
];

export default function Admin() {
  return (
    <main className="admin">
      <p><Link href="/es">← Volver al sitio</Link></p>
      <h1>Seguimiento de interesados</h1>
      <p className="notice">Demostración de la fase 3. Todos los nombres y cifras son de ejemplo. En producción requiere inicio de sesión y base de datos.</p>
      <section aria-labelledby="reporte">
        <h2 id="reporte">Reporte mensual (ejemplo)</h2>
        <dl className="stats">{report.map(([k, v, c]) => <div key={k}><dt>{k}</dt><dd>{v} <small>{c}</small></dd></div>)}</dl>
      </section>
      <LeadBoard />
    </main>
  );
}
