// La forma de cada artículo del blog. Como en src/apps/, los textos van en los dos idiomas con la
// misma forma (lo comprueba el tipo); la app, la rival y las fechas son comunes a los dos.
import type { Lang } from '../site';

/** Una fila de la tabla «De un vistazo»: lo mismo, en Ludok y en la otra. */
export interface Row {
  feature: string;
  ludok: string;
  rival: string;
}

export interface Section {
  title: string;
  /** Un párrafo por elemento. Texto plano: los enlaces van en las fuentes. */
  body: string[];
}

export interface Source {
  label: string;
  href: string;
}

export interface PostText {
  /** El título de la página y el <h1>. */
  title: string;
  /** Para los buscadores y la tarjeta del blog: una o dos frases. */
  description: string;
  lead: string;
  table: Row[];
  sections: Section[];
  /** Lo que respalda lo que se dice de la otra app: su web, sus precios, la noticia de su cierre. */
  sources: Source[];
}

export interface Post {
  slug: string;
  /** El slug de la app Ludok de la que trata (src/apps/). */
  app: string;
  /** El nombre de la otra app, tal cual lo escribe ella. */
  rival: string;
  /** AAAA-MM-DD. */
  date: string;
  updated?: string;
  text: Record<Lang, PostText>;
}
