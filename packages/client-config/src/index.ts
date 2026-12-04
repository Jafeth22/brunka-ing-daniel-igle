/** Todo lo propio del cliente vive aquí: otro cliente = otra configuración. */
export const client = {
  name: "Brunka Ingeniería & Arquitectura",
  shortName: "Brunka",
  alternateNames: ["Brunka Ingeniería", "Brunka Engineering", "Brunka Costa Rica Architects & Engineers"],
  url: "https://architectengineer.cr",
  phoneDisplay: "(506) 8783-0001",
  phone: "+50687830001",
  whatsapp: "https://wa.me/50687830001",
  email: "contacto@brunkaingenieria.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/brunka.arquitectura/" },
    { label: "Facebook", url: "https://www.facebook.com/brunkaingenieria/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/100837011/" },
    { label: "TikTok", url: "https://www.tiktok.com/@brunka.ingenieria" },
  ],
  offices: [
    { city: "Ciudad Neily", region: "Puntarenas", street: "Barrio El Bosque, 3ra casa fila derecha" },
    { city: "Pavones", region: "Golfito, Puntarenas", street: "350 m este de Quebrada Pavón" },
    { city: "Vázquez de Coronado", region: "San José", street: "Condominio Villa Andrea, casa 27" },
  ],
  mediaBase: "https://architectengineer.cr/wp-content/uploads/",
  heroPoster: "2024/10/LA_JOYA_7.png",
  /** Video generado con IA a partir de la foto real de La Joya. Vacío = solo foto. */
  heroVideo: "https://d8j0ntlcm91z4.cloudfront.net/user_3LI4BnpfWbrwVS5WPvWAJPVbebY/hf_20261204_172433_13f5c57b-debe-4589-9e19-3651a62e3170.mp4",
} as const;
