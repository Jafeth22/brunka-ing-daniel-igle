const r = (es: string, en: string) => ({ es, en });
export const team = [
  { name: "Ing. Daniel Pérez Sánchez", role: r("Gerente general y cofundador", "General manager & co-founder"), photo: "2025/01/Sin-titulo-1.jpg" },
  { name: "Adm. Hans Mora", role: r("Desarrollo de negocios y cofundador", "Business development & co-founder"), photo: "2024/12/hans.jpg" },
  { name: "Ing. Michael González del Río", role: r("Gerente de finanzas y compras", "Finance & purchasing manager"), photo: "2024/12/mike.jpg" },
  { name: "Arq. Melissa Portilla", role: r("Arquitecta", "Architect"), photo: "2025/01/melissa-1.jpg" },
  { name: "Arq. Willy Miranda", role: r("Arquitecto", "Architect"), photo: "2025/01/arq.-willy-miranda.jpg" },
  { name: "Fabián Arias", role: r("Diseñador gráfico", "Graphic designer"), photo: "2024/10/Dis.-Fabian-Arias.jpg" },
  { name: "Tracy Gamboa", role: r("Topógrafa", "Surveyor"), photo: "2024/10/TRACY-GAMBOA.jpg" },
];

// Foto del cliente (solo la real y con su permiso): guardarla en apps/web/public/testimonios/
// y poner la ruta en `photo`, por ejemplo "/testimonios/marc-corn.jpg". Sin foto se muestran las iniciales.
type Testimonial = { name: string; project: string; original: "es" | "en"; photo?: string; text: { es: string; en: string } };

export const testimonials: Testimonial[] = [
  { name: "Marc Corn", project: "Golfo Dulce Heights", original: "en", text: r("Tenemos a uno de los mejores arquitectos, muy buena gente; los recomiendo mucho. Hacen el trabajo rápido y bien a la primera, algo muy importante. Cuando construya su casa, trabaje con ellos: lo van a cuidar.", "We have one of the best architects around, super good people, I highly recommend them. They get the job done quickly and right the first time, which is very important. When you are building your house, get with them and they will definitely take care of you.") },
  { name: "Sebastian Shulgin Vsevolod", project: "", original: "en", text: r("El servicio ha sido excelente. Nos gustó la rapidez de los trámites y nos sentimos apoyados al resolver problemas durante la construcción. Ha sido un beneficio para mí y mis clientes.", "The service has been excellent. We liked the speed with which the paperwork was carried out. We also felt supported in solving problems that arose during construction. It has truly been a benefit for me and my clients.") },
  { name: "Rigoberto Madrigal Carrillo", project: "", original: "en", text: r("Trabajar con Brunka ha sido una experiencia muy fluida. Sus procesos son claros y ordenados, responden rápido y se encargan de todo el papeleo, lo que nos quita un gran peso de encima.", "Working with Brunka has been a very smooth experience. Their processes are clear and well organized, they respond quickly and take care of all the paperwork, which takes a big weight off our shoulders.") },
];
