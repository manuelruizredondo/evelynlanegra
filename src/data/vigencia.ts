// Retira de la web lo que ya ha pasado. Se calcula al publicar (la web es estática).
// Las fechas van como "AAAA-MM-DD" y el último día todavía cuenta como vigente.
const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());

/** true si no hay fecha de fin o si aún no ha pasado. */
export const vigente = (hasta?: string): boolean => !hasta || hasta.slice(0, 10) >= hoy;
