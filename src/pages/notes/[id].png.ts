// Social preview image (1200×630) of each note, generated at build time: its title and date on a starry sky.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getNotes, formatDate } from '../../notes';

const WIDTH = 1200;
const HEIGHT = 630;

export const getStaticPaths = (async () => {
  const notes = await getNotes();
  return notes.map((note) => ({ params: { id: note.id }, props: { note } }));
}) satisfies GetStaticPaths;

// Inter in two subsets: latin, and latin-ext for the Czech letters (as a fallback family of its own,
// satori doesn't fall back between files of one family).
const fonts = Promise.all(
  [200, 300].flatMap((weight) =>
    ['latin', 'latin-ext'].map(async (subset) => ({
      name: subset === 'latin' ? 'Inter' : 'Inter Ext',
      weight: weight as 200 | 300,
      style: 'normal' as const,
      data: await readFile(join(process.cwd(), `node_modules/@fontsource/inter/files/inter-${subset}-${weight}-normal.woff`)),
    })),
  ),
);

// The same stars for the same note on every build.
function random(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function sky(seed: string) {
  const rand = random(seed);
  const stars = Array.from({ length: 220 }, () => {
    const size = [1.5, 2, 3][Math.floor(rand() * 3)];
    const opacity = (0.25 + rand() * 0.5).toFixed(2);
    return `<rect x="${(rand() * WIDTH).toFixed(1)}" y="${(rand() * HEIGHT).toFixed(1)}" width="${size}" height="${size}" fill="#fff" opacity="${opacity}"/>`;
  }).join('');
  // The purple four-pointed star from the favicon.
  const sparkle = '<path transform="translate(1030 110) scale(2.2)" d="M0 -8 L1.6 -1.6 L8 0 L1.6 1.6 L0 8 L-1.6 1.6 L-8 0 L-1.6 -1.6 Z" fill="#7871aa"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><rect width="100%" height="100%" fill="#121212"/>${stars}${sparkle}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

// A tiny stand-in for JSX, which satori takes as plain objects.
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]) => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

export const GET: APIRoute = async ({ props }) => {
  const { note } = props as Awaited<ReturnType<typeof getStaticPaths>>[number]['props'];
  const title = note.data.title;
  const titleSize = title.length > 60 ? 56 : title.length > 30 ? 68 : 80;

  const svg = await satori(
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: WIDTH,
        height: HEIGHT,
        padding: '0 110px',
        fontFamily: 'Inter, Inter Ext',
        color: '#e0e0e0',
        backgroundImage: `url(${sky(note.id)})`,
      },
      h('div', { fontSize: 26, fontWeight: 300, letterSpacing: 3, color: '#999' }, 'vaclavparma.cz / notes'),
      h(
        'div',
        // No letter spacing: satori leaves it out when wrapping lines, so they'd overflow.
        { maxWidth: 940, marginTop: 28, fontSize: titleSize, fontWeight: 200, lineHeight: 1.15, lineClamp: 3 },
        title,
      ),
      h('div', { width: 80, height: 4, marginTop: 40, background: '#7871aa' }),
      h('div', { marginTop: 32, fontSize: 26, fontWeight: 300, letterSpacing: 2, color: '#aeaeae' }, formatDate(note.data.date)),
    ) as never,
    { width: WIDTH, height: HEIGHT, fonts: await fonts },
  );
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
