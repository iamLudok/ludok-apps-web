// Las apps, en el orden en que salen en la web. Para añadir una, un fichero como los demás, una
// línea en la lista que le toque y su icono en apps/icons.ts.
//
// - mainApps: las de uso diario, las del catálogo de la portada.
// - labApps: el Laboratorio, proyectos experimentales y para divertirse. Tienen su ficha como las
//   demás, pero en la portada van en su propia sección, con tarjetas más sobrias. Si está vacía,
//   la sección no sale.
// - hiddenApps: retiradas de momento. Su ficha se sigue compilando (los enlaces que ya circulan no
//   se rompen) pero con noindex, y no salen en ninguna lista, menú, cinta ni en el sitemap. Para
//   recuperar una, basta con pasarla a otra lista.
import been from './been';
import count from './count';
import home from './home';
import kick from './kick';
import monster from './monster';
import sound from './sound';
import taste from './taste';
import time from './time';
import type { App } from './types';
import wallet from './wallet';

export type { App } from './types';

export const mainApps: App[] = [been, time, wallet, sound, home];
export const labApps: App[] = [];
export const hiddenApps: App[] = [taste, count, monster, kick];

/** Las que salen en la web: catálogo, Laboratorio, menús, cinta y sitemap. */
export const listedApps: App[] = [...mainApps, ...labApps];

/** Todas las que tienen ficha, también las ocultas. */
export const apps: App[] = [...listedApps, ...hiddenApps];

export function isHidden(app: App): boolean {
  return hiddenApps.includes(app);
}

export function otherApps(slug: string): App[] {
  return listedApps.filter((app) => app.slug !== slug);
}
