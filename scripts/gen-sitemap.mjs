// Genera dist/sitemap.xml con enlaces hreflang ES/IT/EN a partir de las rutas reales del build.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://evelynlanegra.com";
const DIST = "dist";

function routes(dir, base = "") {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...routes(path.join(dir, e.name), `${base}/${e.name}`));
    else if (e.name === "index.html") out.push(base === "" ? "/" : `${base}/`);
  }
  return out;
}

// Fuera del sitemap: 404, gracias y las páginas internas (/interno/*)
const all = routes(DIST)
  .filter((r) => !r.includes("/404") && !r.endsWith("/gracias/") && !r.startsWith("/interno/"))
  .sort();
const set = new Set(all);
const canonical = (r) => {
  const c = r.replace(/^\/(it|en)(\/|$)/, "/");
  return c === "" ? "/" : c;
};

const urls = all
  .map((r) => {
    const can = canonical(r);
    const variants = {
      es: can,
      it: can === "/" ? "/it/" : "/it" + can,
      en: can === "/" ? "/en/" : "/en" + can,
    };
    // Solo se listan como alternativas los idiomas cuya página existe de verdad en el build
    const present = Object.entries(variants).filter(([, href]) => set.has(href));
    const alts =
      present.length > 1
        ? [
            ...present.map(
              ([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${href}"/>`,
            ),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${variants.es}"/>`,
          ].join("\n")
        : "";
    return `  <url>\n    <loc>${SITE}${r}</loc>\n${alts}${alts ? "\n" : ""}  </url>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml);
console.log(`sitemap.xml generado con ${all.length} URLs`);
