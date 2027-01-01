// World Tour 2027: única lista de fechas de la web (portada, mapa y versión italiana).
// Las dos listas van en el mismo orden: si añades o quitas una fecha, hazlo en las dos.
import type { Locale } from "../i18n";
import { vigente } from "./vigencia";

export const ANIO_GIRA = 2027;
type Mes = { mes: string; items: { place: string; date: string; event: string }[] };

const es: Mes[] = [
  { mes: "Enero", items: [
    { place: "Santander", date: "8", event: "Amarrar-T SBK Festival" },
    { place: "Suiza · Basilea", date: "9 y 10", event: "Basel Latin Weekender" },
    { place: "Barcelona", date: "10", event: "Puertas abiertas en BS Dance Center" },
    { place: "Huelva", date: "13 al 18", event: "Bachata Sensual World Congress" },
    { place: "Italia · Roma", date: "22 al 24", event: "Wild Divas Bachata Congress" },
    { place: "Sevilla", date: "29", event: "Intensivo en E-Motion Dance Studio" },
    { place: "Menorca", date: "30", event: "Intensivo Lunafly Menorca" },
    { place: "Alicante", date: "31", event: "Intensivo de Bachata en La Terreta" },
  ]},
  { mes: "Febrero", items: [
    { place: "Colombia · Bogotá", date: "5 al 7", event: "Formación Bachata Tradicional" },
    { place: "Rumanía · Bucarest", date: "12 al 14", event: "Sensual Bachata Congress" },
    { place: "Madrid", date: "20 y 21", event: "Intensivo Bachata Magic Dreamos" },
    { place: "Calpe", date: "26 al 28", event: "Congreso La Escapada Calpe" },
  ]},
  { mes: "Marzo", items: [
    { place: "Barcelona", date: "5", event: "Teacher Training by Korke y Judith" },
    { place: "Jaén", date: "5 al 7", event: "Rumbón Congress" },
    { place: "Países Bajos", date: "12 al 14", event: "Congreso Viva Cuba" },
    { place: "Canarias y Marruecos", date: "21 al 28", event: "El Crucero del Baile · Semana Santa" },
    { place: "Italia · Matera", date: "28 y 29", event: "La Verdad Latin Event" },
  ]},
  { mes: "Abril", items: [
    { place: "Alemania · Stuttgart", date: "9 al 11", event: "Bachata Festival Germany" },
    { place: "Serbia · Belgrado", date: "22 y 23", event: "Varijanta Dance Festival Belgrade" },
    { place: "Gandía", date: "24 y 25", event: "Fever Bachata World Meeting" },
    { place: "Guatemala · Antigua", date: "29", event: "Antigua Salsa y Bachata Festival" },
  ]},
  { mes: "Mayo", items: [
    { place: "Guatemala · Antigua", date: "1 y 2", event: "Antigua Salsa y Bachata Festival" },
    { place: "Argentina · Córdoba", date: "7 al 9", event: "Copa Campeones" },
    { place: "Rep. Dominicana · Samaná", date: "10 al 19", event: "Bachata RootS" },
    { place: "Países Bajos · Ámsterdam", date: "21 al 23", event: "Adsm Bachata Xperience" },
    { place: "Madrid", date: "28 y 29", event: "Formación en Dancing Dreams" },
    { place: "Palma de Mallorca", date: "30", event: "6º Seminario Anita Santos Rubín" },
    { place: "Italia · Matera", date: "31 al 1 jun", event: "Salsitaly Summer Camp" },
  ]},
  { mes: "Junio", items: [
    { place: "Australia · Melbourne", date: "3 al 6", event: "World Bachata Festival Melbourne" },
    { place: "Barcelona", date: "18", event: "Teacher Course de Korke y Judith" },
    { place: "Murcia", date: "18 al 20", event: "Pirate Fest" },
    { place: "Barcelona", date: "25", event: "Teacher Course de Korke y Judith" },
  ]},
  { mes: "Julio", items: [
    { place: "Australia · Sídney", date: "2 al 4", event: "Formación Bachata Tradicional" },
    { place: "Japón · Tokio", date: "9 al 11", event: "Bachata Media Japón" },
    { place: "Corea · Jeju Island", date: "16 al 18", event: "K-Sensual 11th Anniversary" },
    { place: "Valencia", date: "23 al 25", event: "Teacher Training Bachata Tradicional en Magic Dance" },
    { place: "Málaga", date: "26 al 30", event: "Bachata Sensual Training Week" },
    { place: "Italia · Roma", date: "30 y 31", event: "Meeteach Bachata Weekend" },
  ]},
];

const it: Mes[] = [
  { mes: "Gennaio", items: [
    { place: "Santander", date: "8", event: "Amarrar-T SBK Festival" },
    { place: "Svizzera · Basilea", date: "9 e 10", event: "Basel Latin Weekender" },
    { place: "Barcellona", date: "10", event: "Porte aperte al BS Dance Center" },
    { place: "Huelva", date: "13-18", event: "Bachata Sensual World Congress" },
    { place: "Italia · Roma", date: "22-24", event: "Wild Divas Bachata Congress" },
    { place: "Siviglia", date: "29", event: "Intensivo all’E-Motion Dance Studio" },
    { place: "Minorca", date: "30", event: "Intensivo Lunafly Menorca" },
    { place: "Alicante", date: "31", event: "Intensivo di Bachata a La Terreta" },
  ]},
  { mes: "Febbraio", items: [
    { place: "Colombia · Bogotá", date: "5-7", event: "Formazione Bachata Tradizionale" },
    { place: "Romania · Bucarest", date: "12-14", event: "Sensual Bachata Congress" },
    { place: "Madrid", date: "20 e 21", event: "Intensivo Bachata Magic Dreamos" },
    { place: "Calpe", date: "26-28", event: "Congreso La Escapada Calpe" },
  ]},
  { mes: "Marzo", items: [
    { place: "Barcellona", date: "5", event: "Teacher Training by Korke y Judith" },
    { place: "Jaén", date: "5-7", event: "Rumbón Congress" },
    { place: "Paesi Bassi", date: "12-14", event: "Congreso Viva Cuba" },
    { place: "Canarie e Marocco", date: "21-28", event: "El Crucero del Baile · Settimana Santa" },
    { place: "Italia · Matera", date: "28 e 29", event: "La Verdad Latin Event" },
  ]},
  { mes: "Aprile", items: [
    { place: "Germania · Stoccarda", date: "9-11", event: "Bachata Festival Germany" },
    { place: "Serbia · Belgrado", date: "22 e 23", event: "Varijanta Dance Festival Belgrade" },
    { place: "Gandia", date: "24 e 25", event: "Fever Bachata World Meeting" },
    { place: "Guatemala · Antigua", date: "29", event: "Antigua Salsa y Bachata Festival" },
  ]},
  { mes: "Maggio", items: [
    { place: "Guatemala · Antigua", date: "1 e 2", event: "Antigua Salsa y Bachata Festival" },
    { place: "Argentina · Córdoba", date: "7-9", event: "Copa Campeones" },
    { place: "Rep. Dominicana · Samaná", date: "10-19", event: "Bachata RootS" },
    { place: "Paesi Bassi · Amsterdam", date: "21-23", event: "Adsm Bachata Xperience" },
    { place: "Madrid", date: "28 e 29", event: "Formazione al Dancing Dreams" },
    { place: "Palma di Maiorca", date: "30", event: "6º Seminario Anita Santos Rubín" },
    { place: "Italia · Matera", date: "31-1 giu", event: "Salsitaly Summer Camp" },
  ]},
  { mes: "Giugno", items: [
    { place: "Australia · Melbourne", date: "3-6", event: "World Bachata Festival Melbourne" },
    { place: "Barcellona", date: "18", event: "Teacher Course di Korke y Judith" },
    { place: "Murcia", date: "18-20", event: "Pirate Fest" },
    { place: "Barcellona", date: "25", event: "Teacher Course di Korke y Judith" },
  ]},
  { mes: "Luglio", items: [
    { place: "Australia · Sydney", date: "2-4", event: "Formazione Bachata Tradizionale" },
    { place: "Giappone · Tokyo", date: "9-11", event: "Bachata Media Japón" },
    { place: "Corea · Jeju Island", date: "16-18", event: "K-Sensual 11th Anniversary" },
    { place: "Valencia", date: "23-25", event: "Teacher Training Bachata Tradizionale al Magic Dance" },
    { place: "Malaga", date: "26-30", event: "Bachata Sensual Training Week" },
    { place: "Italia · Roma", date: "30 e 31", event: "Meeteach Bachata Weekend" },
  ]},
];

const en: Mes[] = [
  { mes: "January", items: [
    { place: "Santander", date: "8", event: "Amarrar-T SBK Festival" },
    { place: "Switzerland · Basel", date: "9–10", event: "Basel Latin Weekender" },
    { place: "Barcelona", date: "10", event: "Open day at BS Dance Center" },
    { place: "Huelva", date: "13–18", event: "Bachata Sensual World Congress" },
    { place: "Italy · Rome", date: "22–24", event: "Wild Divas Bachata Congress" },
    { place: "Seville", date: "29", event: "Intensive at E-Motion Dance Studio" },
    { place: "Menorca", date: "30", event: "Lunafly Menorca Intensive" },
    { place: "Alicante", date: "31", event: "Bachata Intensive at La Terreta" },
  ]},
  { mes: "February", items: [
    { place: "Colombia · Bogotá", date: "5–7", event: "Traditional Bachata Training" },
    { place: "Romania · Bucharest", date: "12–14", event: "Sensual Bachata Congress" },
    { place: "Madrid", date: "20–21", event: "Bachata Intensive at Magic Dreamos" },
    { place: "Calpe", date: "26–28", event: "Congreso La Escapada Calpe" },
  ]},
  { mes: "March", items: [
    { place: "Barcelona", date: "5", event: "Teacher Training by Korke y Judith" },
    { place: "Jaén", date: "5–7", event: "Rumbón Congress" },
    { place: "Netherlands", date: "12–14", event: "Congreso Viva Cuba" },
    { place: "Canary Islands & Morocco", date: "21–28", event: "El Crucero del Baile · Easter" },
    { place: "Italy · Matera", date: "28–29", event: "La Verdad Latin Event" },
  ]},
  { mes: "April", items: [
    { place: "Germany · Stuttgart", date: "9–11", event: "Bachata Festival Germany" },
    { place: "Serbia · Belgrade", date: "22–23", event: "Varijanta Dance Festival Belgrade" },
    { place: "Gandía", date: "24–25", event: "Fever Bachata World Meeting" },
    { place: "Guatemala · Antigua", date: "29", event: "Antigua Salsa y Bachata Festival" },
  ]},
  { mes: "May", items: [
    { place: "Guatemala · Antigua", date: "1–2", event: "Antigua Salsa y Bachata Festival" },
    { place: "Argentina · Córdoba", date: "7–9", event: "Copa Campeones" },
    { place: "Dominican Rep. · Samaná", date: "10–19", event: "Bachata RootS" },
    { place: "Netherlands · Amsterdam", date: "21–23", event: "Adsm Bachata Xperience" },
    { place: "Madrid", date: "28–29", event: "Training at Dancing Dreams" },
    { place: "Palma de Mallorca", date: "30", event: "6th Anita Santos Rubín Seminar" },
    { place: "Italy · Matera", date: "31–1 Jun", event: "Salsitaly Summer Camp" },
  ]},
  { mes: "June", items: [
    { place: "Australia · Melbourne", date: "3–6", event: "World Bachata Festival Melbourne" },
    { place: "Barcelona", date: "18", event: "Teacher Course by Korke y Judith" },
    { place: "Murcia", date: "18–20", event: "Pirate Fest" },
    { place: "Barcelona", date: "25", event: "Teacher Course by Korke y Judith" },
  ]},
  { mes: "July", items: [
    { place: "Australia · Sydney", date: "2–4", event: "Traditional Bachata Training" },
    { place: "Japan · Tokyo", date: "9–11", event: "Bachata Media Japan" },
    { place: "Korea · Jeju Island", date: "16–18", event: "K-Sensual 11th Anniversary" },
    { place: "Valencia", date: "23–25", event: "Traditional Bachata Teacher Training at Magic Dance" },
    { place: "Málaga", date: "26–30", event: "Bachata Sensual Training Week" },
    { place: "Italy · Rome", date: "30–31", event: "Meeteach Bachata Weekend" },
  ]},
];

/** [latitud, longitud] de cada lugar de la gira. La clave es el nombre en español. Si añades un lugar nuevo, añade aquí sus coordenadas. */
const coordenadas: Record<string, [number, number]> = {
  "Santander": [43.46, -3.81], "Suiza · Basilea": [47.56, 7.59], "Barcelona": [41.39, 2.17], "Huelva": [37.26, -6.95],
  "Italia · Roma": [41.9, 12.5], "Sevilla": [37.39, -5.98], "Menorca": [39.95, 4.11], "Alicante": [38.35, -0.48],
  "Colombia · Bogotá": [4.71, -74.07], "Rumanía · Bucarest": [44.43, 26.1], "Madrid": [40.42, -3.7], "Calpe": [38.64, 0.04],
  "Jaén": [37.77, -3.79], "Italia · Matera": [40.67, 16.6], "Alemania · Stuttgart": [48.78, 9.18], "Serbia · Belgrado": [44.79, 20.45],
  "Gandía": [38.97, -0.18], "Guatemala · Antigua": [14.56, -90.73], "Argentina · Córdoba": [-31.42, -64.18],
  "Rep. Dominicana · Samaná": [19.2, -69.34], "Países Bajos · Ámsterdam": [52.37, 4.9], "Palma de Mallorca": [39.57, 2.65],
  "Australia · Melbourne": [-37.81, 144.96], "Murcia": [37.99, -1.13], "Australia · Sídney": [-33.87, 151.21],
  "Japón · Tokio": [35.68, 139.69], "Corea · Jeju Island": [33.4, 126.55], "Valencia": [39.47, -0.38], "Málaga": [36.72, -4.42],
  // Sin ciudad concreta: el centro del país y la ruta del crucero
  "Países Bajos": [52.09, 5.6], "Canarias y Marruecos": [29.6, -12.4],
};

export interface FechaGira {
  mes: number; ciudad: string; pais: string; dia: string; cuando: string; inicio: string; fin: string; evento: string; lat: number; lon: number;
}

/** Fechas agrupadas por mes, con ciudad y país separados y sus coordenadas. */
export function giraPorMeses(locale: Locale): { mes: string; pasado: boolean; fechas: FechaGira[] }[] {
  const lista = locale === "it" ? it : locale === "en" ? en : es;
  const ahora = new Date();
  return lista.map((m, i) => {
    if (m.items.length !== es[i].items.length) throw new Error(`La gira no cuadra entre idiomas en ${m.mes}`);
    const mes = m.mes.toLowerCase();
    return {
      mes: m.mes,
      pasado: ANIO_GIRA * 12 + i < ahora.getFullYear() * 12 + ahora.getMonth(), // la gira empieza en enero
      fechas: m.items.map((f, j) => {
        const c = coordenadas[es[i].items[j].place];
        if (!c) throw new Error(`Faltan las coordenadas de «${es[i].items[j].place}» en src/data/gira.ts`);
        const [pais, ciudad] = f.place.includes(" · ") ? f.place.split(" · ") : ["", f.place];
        const cruza = f.date.match(/^(\d+)(?: al |[-–])(\d+) (?:jun|giu|Jun)$/); // la fecha que empieza en mayo y acaba en junio
        const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
        const cuando = locale === "it"
          ? (cruza ? `${cruza[1]} ${mes} – ${cruza[2]} giugno` : `${f.date} ${mes}`)
          : locale === "en"
          ? (cruza ? `${cruza[1]} ${cap(mes)} – ${cruza[2]} June` : `${f.date} ${cap(mes)}`)
          : (cruza ? `${cruza[1]} de ${mes} al ${cruza[2]} de junio` : `${f.date} de ${mes}`);
        const [d1, d2 = d1] = f.date.match(/\d+/g)!;
        const iso = (m: number, d: string) => `${ANIO_GIRA}-${String(m + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
        return { mes: i, ciudad, pais, dia: f.date, cuando, inicio: iso(i, d1), fin: iso(cruza ? i + 1 : i, d2), evento: f.event, lat: c[0], lon: c[1] };
      }),
    };
  });
}

/** Las fechas que quedan de la gira, como eventos de schema.org (las mismas que se ven en la portada). */
export const eventosGira = (locale: Locale, site: URL) => giraPorMeses(locale).flatMap((m) => m.fechas).filter((f) => vigente(f.fin)).map((f) => ({
  "@type": "DanceEvent",
  name: `${f.evento} · ${f.ciudad}`,
  startDate: f.inicio,
  endDate: f.fin,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: f.ciudad, address: { "@type": "PostalAddress", addressLocality: f.ciudad, addressCountry: f.pais || (locale === "it" ? "Spagna" : locale === "en" ? "Spain" : "España") } },
  image: [new URL("/media/world-tour-2027.jpg", site).href],
  performer: { "@id": new URL("#evelyn", site).href },
  url: new URL(locale === "it" ? "/it/#world-tour" : locale === "en" ? "/en/#world-tour" : "/#world-tour", site).href,
}));
