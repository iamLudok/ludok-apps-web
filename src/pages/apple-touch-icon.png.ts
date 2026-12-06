// El icono que usan iOS y algunos Android al guardar la web en la pantalla de inicio: 180x180, en
// PNG, generado al compilar a partir de public/favicon.svg (lib/og.ts).
import type { APIRoute } from 'astro';
import { renderTouchIcon } from '../lib/og';

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await renderTouchIcon()), { headers: { 'Content-Type': 'image/png' } });
