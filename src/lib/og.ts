// Las imágenes para compartir (1200x630) que se generan al compilar: una por app y por idioma
// (pages/og/[lang]/[slug].png.ts) y el apple-touch-icon (pages/apple-touch-icon.png.ts). Siguen el
// estilo de public/og.png: negro, el halo morado de los iconos, la marca, el icono de la app, su
// nombre y su frase, y a la derecha su primera captura en un móvil (tumbado si es apaisada) o, si
// no tiene, su icono en grande.
//
// Se pintan con sharp (librsvg) a partir de un SVG. El texto usa las fuentes del sistema que
// compila: en local y en la Action salen Noto Sans, Liberation Sans o DejaVu Sans, así que el corte
// de líneas se calcula con holgura.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import type { App } from '../apps';
import { glyphs, ICON_BG } from '../apps/icons';
import { ui } from '../i18n';
import type { Lang } from '../site';

const W = 1200;
const H = 630;
const FONT = "'Noto Sans', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";

// Las imágenes de public/ se leen del disco: al compilar, el directorio de trabajo es el proyecto.
const publicFile = (...parts: string[]) => path.join(process.cwd(), 'public', ...parts);

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Parte un texto en líneas de como mucho `max` caracteres, y en `lines` líneas como mucho. */
function wrap(text: string, max: number, lines: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > max) {
      out.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) out.push(line);
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = out[lines - 1].replace(/[\s,.:;]*\S*$/, '') + '…';
  }
  return out;
}

function iconSvg(slug: string, size: number): string {
  const glyph = glyphs[slug];
  if (!glyph) throw new Error(`Falta el icono de la app «${slug}» en apps/icons.ts`);
  const r = size * 0.22;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
    <defs><clipPath id="c"><rect width="100" height="100" rx="${(r / size) * 100}"/></clipPath></defs>
    <g clip-path="url(#c)"><rect width="100" height="100" fill="${ICON_BG}"/>${glyph}</g>
  </svg>`;
}

/** Una captura dentro de un marco de móvil, como .phone en global.css. */
async function phone(file: string, innerW: number, landscape: boolean): Promise<Buffer> {
  const pad = landscape ? 8 : 9;
  const meta = await sharp(file).metadata();
  const innerH = Math.round((innerW * (meta.height ?? 1228)) / (meta.width ?? 600));
  const radius = landscape ? 26 : 30;
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;

  const shot = await sharp(file)
    .resize(innerW, innerH)
    .composite([
      {
        input: Buffer.from(`<svg width="${innerW}" height="${innerH}"><rect width="${innerW}" height="${innerH}" rx="${radius}"/></svg>`),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="${radius + pad}" fill="#050505" stroke="#2c2c2c" stroke-width="1.5"/>
  </svg>`);

  return sharp(frame)
    .composite([{ input: shot, left: pad, top: pad }])
    .png()
    .toBuffer();
}

export async function renderAppOg(app: App, lang: Lang): Promise<Buffer> {
  const text = app.text[lang];
  const shot = text.shots?.[0];
  const landscape = Boolean(app.landscape && shot);
  // Ancho de la columna de texto, según lo que vaya a la derecha.
  const column = shot ? (landscape ? 440 : 660) : 640;
  const nameSize = landscape ? 64 : 76;
  const tagline = wrap(text.tagline, Math.floor(column / (30 * 0.56)), 3);
  const footer = `${app.available ? ui[lang].catalog.free : ui[lang].catalog.soon} · Android`;

  const taglineY = 390 + nameSize * 0.2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <radialGradient id="glow" cx="0.8" cy="0.5" r="0.6">
        <stop offset="0" stop-color="#7a45c4" stop-opacity="0.45"/>
        <stop offset="1" stop-color="#7a45c4" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="#0a0a0a"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <text x="80" y="104" font-family="${FONT}" font-size="34" font-weight="700" fill="#f2f2f2" letter-spacing="-1">Ludok</text>
    <text x="80" y="${360}" font-family="${FONT}" font-size="${nameSize}" font-weight="700" fill="#f2f2f2" letter-spacing="-2.5">${escape(app.name)}</text>
    ${tagline
      .map(
        (line, i) =>
          `<text x="80" y="${taglineY + 30 + i * 40}" font-family="${FONT}" font-size="30" fill="#a7a7a7">${escape(line)}</text>`,
      )
      .join('\n')}
    <text x="80" y="566" font-family="${FONT}" font-size="22" font-weight="600" fill="#737373">${escape(footer)}</text>
  </svg>`;

  const layers: { input: Buffer; left: number; top: number }[] = [{ input: Buffer.from(iconSvg(app.slug, 104)), left: 80, top: 156 }];

  if (shot) {
    const file = publicFile('img', app.slug, `${shot.image}.webp`);
    if (landscape) {
      const input = await phone(file, 584, true);
      layers.push({ input, left: 560, top: 178 });
    } else {
      const input = await sharp(await phone(file, 252, false))
        .rotate(3, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer();
      layers.push({ input, left: 820, top: 26 });
    }
  } else {
    const input = await sharp(Buffer.from(iconSvg(app.slug, 300)))
      .rotate(-3, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    layers.push({ input, left: 800, top: 157 });
  }

  return sharp(Buffer.from(svg)).composite(layers).png({ compressionLevel: 9 }).toBuffer();
}

/**
 * El apple-touch-icon (180x180) a partir de public/favicon.svg, sin las esquinas redondeadas:
 * iOS las redondea solo, y con transparencia pondría negro en las esquinas.
 */
export async function renderTouchIcon(): Promise<Buffer> {
  const svg = (await readFile(publicFile('favicon.svg'), 'utf8')).replace(/\srx="[^"]*"/, '');
  return sharp(Buffer.from(svg), { density: 400 }).resize(180, 180).flatten({ background: '#0a0a0a' }).png().toBuffer();
}
