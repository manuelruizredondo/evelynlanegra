import { defineCollection, z } from "astro:content";

const tema = z.object({
  tema: z.string(),
  artista: z.string(),
  yt: z.string().length(11), // lo que va detrás de «watch?v=»
  spotify: z.string().length(22), // lo que va detrás de «/track/»
  nota: z.string().optional(),
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    // Título para el <title> y los resultados de búsqueda, si debe ser distinto del H1
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    // Tops del mes: listas de canciones con su enlace. El siguiente mes es otro .md con otras listas.
    listas: z.array(z.object({
      titulo: z.string(),
      id: z.string(),
      temas: z.array(tema),
      extras: z.array(z.object({ titulo: z.string(), temas: z.array(tema) })).default([]),
    })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
