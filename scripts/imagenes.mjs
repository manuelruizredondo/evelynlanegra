// Pasa por el HTML ya compilado y deja cada imagen lista: tamaños a medida en WebP (srcset),
// width y height reales, y la imagen que se ve al compartir en 1200 × 630.
// Los originales de public/ no se tocan. Las herramientas de /interno quedan fuera: exportan carteles.
//  · sizes="…" en el <img> manda; si no hay y la imagen es lazy, el navegador lo calcula solo ("auto").
//  · data-recorte="0.8": la imagen se recorta a esa proporción; las apaisadas piden más ancho para no verse borrosas.
//  · data-original: no tocar (la foto de la portada también la usa el efecto de luz: con srcset se bajaría dos veces).
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const DIST = "dist", SALIDA = "/_img", CACHE = "node_modules/.cache/imagenes", SITE = "https://evelynlanegra.com";
const ANCHOS = [320, 640, 960, 1280, 1600];

let sharp;
try { sharp = (await import("sharp")).default; } catch {
  console.warn("imagenes: falta sharp; las imágenes se publican sin optimizar");
  process.exit(0);
}
fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(DIST + SALIDA, { recursive: true });

const paginas = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === "interno" ? [] : paginas(path.join(dir, e.name))) : e.name.endsWith(".html") ? [path.join(dir, e.name)] : []);
const attr = (tag, n) => tag.match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
const pon = (tag, n, v) => attr(tag, n) === undefined ? tag.replace(/\s*\/?>$/, ` ${n}="${v}">`) : tag.replace(new RegExp(`(\\s${n}=")[^"]*"`), `$1${v}"`);

const guardar = async (clave, ext, crear) => {
  const nombre = `${clave}.${ext}`, enCache = path.join(CACHE, nombre);
  if (!fs.existsSync(enCache)) await crear(enCache);
  fs.copyFileSync(enCache, path.join(DIST + SALIDA, nombre));
  return `${SALIDA}/${nombre}`;
};
// La huella del contenido va en el nombre: si cambia la foto, cambia la URL y se puede cachear un año
const ficha = new Map();
const leer = (src) => {
  if (!ficha.has(src)) ficha.set(src, (async () => {
    const f = DIST + decodeURI(src);
    if (!/^\/.*\.(jpe?g|png|webp)$/i.test(src) || !fs.existsSync(f)) return null;
    const datos = fs.readFileSync(f), { width, height } = await sharp(datos).metadata();
    return { datos, width, height, base: `${path.parse(src).name}-${createHash("sha1").update(datos).digest("hex").slice(0, 8)}` };
  })());
  return ficha.get(src);
};
const juegos = new Map();
const juego = (src) => {
  if (!juegos.has(src)) juegos.set(src, (async () => {
    const i = await leer(src);
    const anchos = [...ANCHOS.filter((a) => a < i.width * 0.9), Math.min(i.width, 1600)];
    const urls = await Promise.all(anchos.map((a) => guardar(`${i.base}-${a}`, "webp", (s) => sharp(i.datos).resize(a).webp({ quality: 80 }).toFile(s))));
    return urls.map((u, n) => `${u} ${anchos[n]}w`).join(", ");
  })());
  return juegos.get(src);
};
const social = async (src) => {
  const i = await leer(src);
  if (!i) return src;
  const r = i.width / i.height, entera = r < 1.6 || r > 2.1; // los carteles se ven enteros, sobre negro
  return guardar(`${i.base}-social`, "jpg", (s) => sharp(i.datos)
    .resize(1200, 630, { fit: entera ? "contain" : "cover", background: "#0a0a0a" }).flatten({ background: "#0a0a0a" }).jpeg({ quality: 82, mozjpeg: true }).toFile(s));
};
const cambiar = async (html, re, fn) => {
  const trozos = await Promise.all([...html.matchAll(re)].map((m) => fn(m[0])));
  let n = 0;
  return html.replace(re, () => trozos[n++]);
};

let total = 0;
await Promise.all(paginas(DIST).map(async (f) => {
  let html = fs.readFileSync(f, "utf8");
  const preparadas = new Map();
  html = await cambiar(html, /<img\b[^>]*>/g, async (tag) => {
    const src = attr(tag, "src"), i = src && await leer(src);
    if (!i) return tag;
    if (attr(tag, "width") === undefined) tag = pon(pon(tag, "width", i.width), "height", i.height);
    if (/\sdata-original\b/.test(tag)) return tag;
    let sizes = attr(tag, "sizes") ?? (attr(tag, "loading") === "lazy" ? "auto, (min-width: 1000px) 50vw, 100vw" : "100vw");
    const k = Math.max(1, i.width / i.height / Number(attr(tag, "data-recorte") ?? Infinity));
    if (k > 1) sizes = sizes.replace(/([\d.]+)vw/g, (_, n) => `${Math.round(n * k)}vw`);
    const srcset = await juego(src);
    preparadas.set(src, { srcset, sizes });
    total++;
    return pon(pon(tag, "srcset", srcset), "sizes", sizes);
  });
  // La precarga lleva los mismos valores que su <img>: si no, el navegador baja la imagen dos veces
  html = html.replace(/<link rel="preload" as="image"[^>]*>/g, (tag) => {
    const p = preparadas.get(attr(tag, "href"));
    return p ? pon(pon(tag, "imagesrcset", p.srcset), "imagesizes", p.sizes) : tag;
  });
  const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (og?.startsWith(SITE)) {
    const nueva = SITE + await social(og.slice(SITE.length));
    html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+"/g, `$1${nueva}"`)
      .replace(/(<meta property="og:image" [^>]*>)/, `$1<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`);
  }
  fs.writeFileSync(f, html);
}));
console.log(`imagenes: ${total} etiquetas, ${juegos.size} imágenes a medida`);
