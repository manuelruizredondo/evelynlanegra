// Slider de la home. Añade aquí cada vídeo o foto que quieras mostrar.
// - Vídeos: guarda el .mp4 en public/media/ y añade { type: "video", src: "/media/nombre.mp4", poster: "/media/nombre.jpg" (opcional) }
//   (se reproducen solos, en bucle y sin sonido cuando entran en pantalla)
// - Fotos:  guarda la imagen en public/media/ y añade { type: "image", src: "/media/nombre.jpg", alt: "descripción" }
// Nombres de archivo sin tildes ni espacios.
//
// HISTÓRICO: no borres piezas de esta lista. Lo que caduca ("hasta") o se retira a mano
// ("retirada: true") sale de la portada, pero sigue en /la-negra-en-accion/.
// Cada pieza lleva "fecha" (para ordenar y agrupar por año) y "nombre" y "cuando" en los dos idiomas.

import { vigente } from "./vigencia";

export type Slide = {
  type: "video" | "image";
  src: string;
  poster?: string;   // solo vídeos: imagen de portada antes de reproducirse
  alt?: string;      // descripción accesible / SEO
  title?: string;    // texto sobre el degradado inferior
  subtitle?: string; // segunda línea (p. ej. el año)
  sound?: boolean;   // solo vídeos: muestra el botón para activar el audio
  href?: string;     // si la pieza tiene página propia (un evento, por ejemplo)
  retirada?: boolean; // sale de la portada y se queda solo en el histórico
  fecha: string;     // "AAAA-MM-DD": día del evento o, si no tiene, cuándo entró en la web
  nombre: { es: string; it: string };
  cuando: { es: string; it: string };
  hasta?: string;    // carteles con fecha: último día ("AAAA-MM-DD"); después deja de salir
};

export const todas: Slide[] = [
  { type: "image", src: "/media/convivencia-merenguera.jpg",
    fecha: "2026-09-20", nombre: { es: "Convivencia Merenguera", it: "Convivencia Merenguera" }, cuando: { es: "Ibiza · 20 de septiembre de 2026", it: "Ibiza · 20 settembre 2026" },
    alt: "Convivencia Merenguera en Ibiza, domingo 20 de septiembre de 18 a 21 h",
    title: "Convivencia Merenguera", subtitle: "Ibiza · 20 sept",
    href: "/convivencia-merenguera/", hasta: "2026-09-20" },
  { type: "image", src: "/media/keeper-opening.jpg",
    fecha: "2026-09-20", nombre: { es: "Keeper Opening", it: "Keeper Opening" }, cuando: { es: "Ibiza · 20 de septiembre de 2026", it: "Ibiza · 20 settembre 2026" },
    alt: "Keeper Opening en Ibiza, domingo 20 de septiembre desde las 20:30 h",
    title: "Keeper Opening", subtitle: "Ibiza · 20 sept",
    href: "/keeper-opening/", hasta: "2026-09-20" },
  { type: "video", src: "/media/evelyn-bailando.mp4",
    fecha: "2026-07-26", nombre: { es: "Teacher Training", it: "Teacher Training" }, cuando: { es: "Julio de 2026", it: "Luglio 2026" },
    poster: "/media/evelyn-bailando.jpg",
    alt: "Teacher Training 2026 con Evelyn «La Negra»",
    title: "Teacher Training", subtitle: "2026", sound: true },
  { type: "image", src: "/media/world-tour-2027.jpg",
    fecha: "2027-01-08", nombre: { es: "World Tour 2027", it: "World Tour 2027" }, cuando: { es: "Enero – julio de 2027", it: "Gennaio – luglio 2027" },
    alt: "Cartel de La Negra World Tour, de enero a julio de 2027, con todas las fechas",
    href: "#world-tour", hasta: "2027-07-31" },
  { type: "image", src: "/media/evelyn-social.jpg",
    fecha: "2027-07-23", nombre: { es: "Teacher Training Valencia", it: "Teacher Training Valencia" }, cuando: { es: "Julio de 2027", it: "Luglio 2027" },
    alt: "Cartel del Teacher Training con Evelyn «La Negra» en Valencia, julio de 2027", hasta: "2027-07-27" },
  { type: "image", src: "/media/clases-barcelona-jueves.jpg",
    fecha: "2026-12-30", nombre: { es: "Clases en Barcelona", it: "Lezioni a Barcellona" }, cuando: { es: "En la web desde diciembre de 2026", it: "Sul sito da dicembre 2026" },
    alt: "Clases de Evelyn La Negra los jueves en BS Dance Center, Barcelona: salsa cubana nivel 0 a las 18:20, bachata tradicional fundamentos nivel 3 a las 19:25 y nivel 4 a las 20:30" },
  { type: "image", src: "/media/clases-barcelona.jpg",
    fecha: "2026-08-03", nombre: { es: "Clases en Barcelona", it: "Lezioni a Barcellona" }, cuando: { es: "En la web de agosto a diciembre de 2026", it: "Sul sito da agosto a dicembre 2026" },
    alt: "Clases de bachata tradicional en Barcelona · BS Dance Center", retirada: true },
  { type: "image", src: "/media/clases-ibiza-enero-2027.jpg",
    fecha: "2027-01-11", nombre: { es: "Clases en Ibiza", it: "Lezioni a Ibiza" }, cuando: { es: "Desde el 11 de enero de 2027", it: "Dall’11 gennaio 2027" },
    alt: "Clases regulares de salsa y bachata en Ibiza, enero de 2027, con el horario de lunes a miércoles" },
  { type: "image", src: "/media/clases-ibiza.jpg",
    fecha: "2026-08-03", nombre: { es: "Clases en Ibiza", it: "Lezioni a Ibiza" }, cuando: { es: "En la web de agosto a diciembre de 2026", it: "Sul sito da agosto a dicembre 2026" },
    alt: "Clases de salsa y bachata en Ibiza, grupales y particulares", retirada: true },
  { type: "image", src: "/media/intensivos-ibiza.jpg",
    fecha: "2026-09-21", nombre: { es: "Intensivos en Ibiza", it: "Intensivi a Ibiza" }, cuando: { es: "Septiembre de 2026", it: "Settembre 2026" },
    alt: "Intensivos de septiembre en Ibiza", hasta: "2026-09-30" },
];

export const enPortada = (s: Slide) => !s.retirada && vigente(s.hasta);
export const slides = todas.filter(enPortada);
