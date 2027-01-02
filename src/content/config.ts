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
    // Autor del artículo. Si se omite, es Evelyn (con su bio). Los rescatados de la
    // Revista Salseros firmados por otras personas llevan aquí su nombre real.
    author: z.string().optional(),
    // Tops del mes: listas de canciones con su enlace. El siguiente mes es otro .md con otras listas.
    mes: z.string().optional(), // «Enero 2027»: con esto, el top más nuevo sale en la cajita de la portada
    listas: z.array(z.object({
      titulo: z.string(),
      id: z.string(),
      youtube: z.string().optional(), // lista entera: lo que va detrás de «playlist?list=». Tiene que ser pública u oculta, no privada
      temas: z.array(tema),
      extras: z.array(z.object({ titulo: z.string(), temas: z.array(tema) })).default([]),
    })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
