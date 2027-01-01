// Datos de la edición del máster que está abierta. Se usan en la página (es/it) y en los datos para Google.
// La cuarta sesión está por confirmar: lanegrasalsa.com dice «29 de enero», que es viernes,
// y las demás son jueves. Cuando se sepa, cambia solo la línea `cuarta`.
const cuarta = { es: "última semana de enero (día por confirmar)", it: "ultima settimana di gennaio (giorno da confermare)", en: "last week of January (day to be confirmed)" };

export const master = {
  precio: 600,
  inicio: "2027-01-07",
  fin: "2027-02-04",
  fechas: {
    es: ["Jueves 7 de enero de 2027", "Jueves 14 de enero", "Jueves 21 de enero", `Cuarta sesión: ${cuarta.es}`, "Jueves 4 de febrero"],
    it: ["Giovedì 7 gennaio 2027", "Giovedì 14 gennaio", "Giovedì 21 gennaio", `Quarta sessione: ${cuarta.it}`, "Giovedì 4 febbraio"],
    en: ["Thursday 7 January 2027", "Thursday 14 January", "Thursday 21 January", `Fourth session: ${cuarta.en}`, "Thursday 4 February"],
  },
};
