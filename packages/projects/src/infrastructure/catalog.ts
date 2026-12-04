import type { Project } from "../domain/project.ts";

const t = (es: string, en: string) => ({ es, en });
const seq = (prefix: string, ids: number[], ext: string) => ids.map((i) => `${prefix}${i}${ext}`);

export const catalog: Project[] = [
  {
    slug: "la-joya", name: "La Joya", kind: "casa", zone: "puerto-jimenez",
    place: t("Matapalo, Puerto Jiménez", "Matapalo, Puerto Jiménez"),
    summary: t("Una residencia de lujo donde la comodidad se encuentra con la naturaleza: formas orgánicas, piscina y vistas abiertas a la selva.", "A luxury residence where comfort meets nature: organic shapes, a pool and open views over the jungle."),
    highlights: [t("Piscina integrada", "Integrated pool"), t("Arquitectura orgánica", "Organic architecture"), t("Detalle artesanal", "Crafted detail")],
    cover: "2024/10/LA_JOYA_7.png", gallery: seq("2024/10/LA_JOYA_", [1, 2, 3], ".png"),
  },
  {
    slug: "casa-danta", name: "Casa Danta", kind: "casa", zone: "puerto-jimenez",
    place: t("La Ceiba Villas, Puerto Jiménez", "La Ceiba Villas, Puerto Jiménez"),
    summary: t("Diseño exclusivo para el condominio La Ceiba Villas, muy cerca del Parque Nacional Corcovado, con grandes ventanales.", "An exclusive design for La Ceiba Villas, close to Corcovado National Park, with large windows."),
    highlights: [t("Ventanales de gran formato", "Large-format windows"), t("Piscina y pérgola", "Pool and pergola"), t("Cerca de Corcovado", "Near Corcovado")],
    cover: "2024/10/CASA_DANTA_10.jpg", gallery: seq("2024/10/CASA_DANTA_", [7, 8, 9], ".jpg"),
  },
  {
    slug: "casa-marquard", name: "Casa Marquard", kind: "casa", zone: "pavones",
    place: t("Pavones, Golfito", "Pavones, Golfito"),
    summary: t("Una casa de dos niveles para una familia que quería un espacio acogedor donde criar a sus hijos y disfrutar la naturaleza de Pavones.", "A two-level house for a family who wanted a cozy place to raise their children and enjoy the nature of Pavones."),
    highlights: [t("Dos niveles", "Two levels"), t("Cocina abierta", "Open kitchen"), t("Jardines de bambú", "Bamboo gardens")],
    cover: "2021/07/CASA_MARQUARD_13.jpg", gallery: seq("2021/07/CASA_MARQUARD_", [7, 8, 9], ".jpg"),
  },
  {
    slug: "casa-mayo", name: "Casa Mayo", kind: "casa", zone: "corredores",
    place: t("Abrojo de Corredores, Puntarenas", "Abrojo de Corredores, Puntarenas"),
    summary: t("Una cálida casa familiar construida enteramente en madera, que respeta el relieve natural y la vegetación del terreno.", "A warm family house built entirely of wood, respecting the natural terrain and vegetation."),
    highlights: [t("Construcción en madera", "Timber construction"), t("Mínimo impacto en el terreno", "Minimal site impact"), t("Terrazas abiertas", "Open decks")],
    cover: "2024/10/CDR4.png", gallery: seq("2024/10/CDR", [7, 8, 9], ".png"),
  },
  {
    slug: "casa-lagarto", name: "Casa Lagarto", kind: "casa", zone: "puerto-jimenez",
    place: t("La Ceiba Villas, Puerto Jiménez", "La Ceiba Villas, Puerto Jiménez"),
    summary: t("Casa de dos niveles diseñada para La Ceiba Villas, junto a la naturaleza de la Península de Osa.", "A two-level house designed for La Ceiba Villas, surrounded by the nature of the Osa Peninsula."),
    highlights: [t("Dos niveles", "Two levels"), t("Piscina", "Pool"), t("Interiores luminosos", "Bright interiors")],
    cover: "2024/10/LAGARTO-R1.png", gallery: ["2024/10/LAGARTO-R12.png", "2024/10/LAGARTO-RR_26-Foto.png", "2024/10/LAGARTO-R_17-Foto.png"],
  },
  {
    slug: "casa-kytor", name: "Casa Kytor", kind: "casa",
    place: t("Costa Rica", "Costa Rica"),
    summary: t("Casa vacacional de dos niveles en un entorno natural, con espacios amplios, escaleras elegantes y detalles artísticos.", "A two-level vacation home in a natural setting, with spacious rooms, elegant stairs and artistic details."),
    highlights: [t("Casa vacacional", "Vacation home"), t("Balcones corridos", "Wraparound balconies"), t("Detalles artísticos", "Artistic details")],
    cover: "2025/01/PHOTO-2022-04-04-10-00-28-8.jpg", gallery: seq("2025/01/PHOTO-2022-04-04-10-00-28-", [21, 12, 7], ".jpg"),
  },
  {
    slug: "casa-mango", name: "Casa Mango", kind: "casa",
    place: t("Costa Rica", "Costa Rica"),
    summary: t("Volúmenes escalonados, terrazas amplias y piscina que aprovechan la pendiente y el paisaje.", "Stepped volumes, generous terraces and a pool that make the most of the slope and the landscape."),
    highlights: [t("Varios niveles", "Multi-level"), t("Piscina", "Pool"), t("Terrazas", "Terraces")],
    cover: "2021/11/cm5.jpg", gallery: ["2021/11/cm3.jpg", "2021/11/cm6.jpg"],
  },
  {
    slug: "fishing-lodge", name: "Fishing Lodge", kind: "hospedaje", zone: "golfito",
    place: t("Golfito, Puntarenas", "Golfito, Puntarenas"),
    summary: t("Lodge para quienes buscan aventura de pesca: habitaciones amplias, piscina, restaurante y mucha madera en estructura y acabados.", "A lodge for fishing adventurers: large rooms, a pool, a restaurant area and plenty of wood in structure and finishes."),
    highlights: [t("Restaurante", "Restaurant"), t("Piscina", "Pool"), t("Estructura en madera", "Timber structure")],
    cover: "2024/10/FISHING_LODGE_3-scaled.jpg", gallery: seq("2024/10/FISHING_LODGE_", [1, 2], "-scaled.jpg"),
  },
  {
    slug: "cabinas-kytor", name: "Cabinas Kytor", kind: "hospedaje", zone: "pavones",
    place: t("Playa Pavones", "Playa Pavones"),
    summary: t("Cabinas modernas dentro del bosque, muy cerca del mejor punto de surf de Pavones, pensadas para la privacidad de una pareja.", "Modern cabins in the forest, close to Pavones' best surf spot, designed for a couple's privacy."),
    highlights: [t("Junto al bosque", "Forest setting"), t("Cerca del surf", "Near the surf break"), t("Piscina compartida", "Shared pool")],
    cover: "2024/11/CABINAS_KYTOR_15-scaled.jpg", gallery: seq("2024/11/CABINAS_KYTOR_", [8, 9, 10], "-scaled.jpg"),
  },
  {
    slug: "thunder-tropic", name: "Thunder Tropic", kind: "casa", zone: "pavones",
    place: t("Pavones, Golfito", "Pavones, Golfito"),
    summary: t("Casa compacta de dos niveles en la montaña, diseñada para capturar las vistas de las olas de Pavones.", "A compact two-level mountain house designed to capture views of the Pavones waves."),
    highlights: [t("Vista a las olas", "Wave views"), t("Dos niveles", "Two levels"), t("En la montaña", "On the hillside")],
    cover: "2025/01/TC4.jpg", gallery: ["2025/01/TC3.jpg", "2025/01/TC6.jpg", "2025/01/TC5.jpg"],
  },
  {
    slug: "casa-valle-azul", name: "Casa Valle Azul", kind: "casa", zone: "pavones",
    place: t("Altamira de Pavones, Golfito", "Altamira de Pavones, Golfito"),
    summary: t("Casa familiar diseñada para clientes extranjeros, con estilo acogedor y sistemas de energía sostenible.", "A family house designed for foreign clients, combining a cozy style with sustainable energy systems."),
    highlights: [t("Energía sostenible", "Sustainable energy"), t("Para clientes extranjeros", "For foreign clients"), t("Conexión con el jardín", "Garden connection")],
    cover: "2024/10/VALLE_AZUL_11-scaled.jpg", gallery: seq("2024/10/VALLE_AZUL_", [7, 8, 9], "-scaled.jpg"),
  },
];
