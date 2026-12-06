// La imagen para compartir de cada app, en cada idioma: /og/<lang>/<slug>.png, 1200x630. Se genera
// al compilar (lib/og.ts) y la enlaza su ficha en og:image y twitter:image.
import type { APIRoute, GetStaticPaths } from 'astro';
import { apps, type App } from '../../../apps';
import { renderAppOg } from '../../../lib/og';
import type { Lang } from '../../../site';

export const getStaticPaths = (() =>
  apps.flatMap((app) =>
    (['es', 'en'] as Lang[]).map((lang) => ({ params: { lang, slug: app.slug }, props: { app, lang } })),
  )) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { app, lang } = props as { app: App; lang: Lang };
  const png = await renderAppOg(app, lang);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
