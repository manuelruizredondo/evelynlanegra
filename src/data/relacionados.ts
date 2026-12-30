// «Sigue leyendo»: 3 artículos por entrada, los que más etiquetas comparten.
// El reparto es global para que ninguno se quede sin enlaces: cada artículo recibe 3 como norma.
import { getCollection, type CollectionEntry } from "astro:content";

type Post = CollectionEntry<"blog">;
const POR_ARTICULO = 3;

export async function relacionados(slug: string): Promise<Post[]> {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort((a, b) => a.slug.localeCompare(b.slug));
  const comunes = (a: Post, b: Post) => a.data.tags.filter((t) => b.data.tags.includes(t)).length;
  const pares = posts.flatMap((a) => posts.filter((b) => b !== a).map((b) => ({ a, b, n: comunes(a, b) })))
    .sort((x, y) => y.n - x.n);
  const salen = new Map<string, Post[]>(posts.map((p) => [p.slug, []]));
  const llegan = new Map<string, number>(posts.map((p) => [p.slug, 0]));
  for (const tope of [POR_ARTICULO, POR_ARTICULO + 1, Infinity]) {
    for (const { a, b } of pares) {
      const s = salen.get(a.slug)!;
      if (s.length >= POR_ARTICULO || s.includes(b) || llegan.get(b.slug)! >= tope) continue;
      s.push(b);
      llegan.set(b.slug, llegan.get(b.slug)! + 1);
    }
  }
  return salen.get(slug) ?? [];
}
