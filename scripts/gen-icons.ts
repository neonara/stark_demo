#!/usr/bin/env node
// PWA icons generated from the STARK logo of the design (sun over horizon on navy).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/icons');
fs.mkdirSync(OUT, { recursive: true });

// logo geometry from the design: viewBox 0 0 44 34
const logo = `<path d="M8 30a14 14 0 0 1 28 0" fill="#f6c344"/><g stroke="#f6c344" stroke-width="3" stroke-linecap="round" fill="none"><path d="M22 4v6M6 13l4 4M38 13l-4 4M2 26h5M37 26h5"/></g>`;
// `scale` = logo width as a fraction of the icon; the maskable icon keeps it inside the 80 % safe zone
const svg = (size: number, scale: number, rounded: boolean) => {
  const w = size * scale, h = w * (34 / 44), x = (size - w) / 2, y = (size - h) / 2 - size * 0.03;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3566"/><stop offset="1" stop-color="#0d1832"/></linearGradient></defs>
    <rect width="${size}" height="${size}" ${rounded ? `rx="${size * 0.22}"` : ''} fill="url(#g)"/>
    <g transform="translate(${x} ${y}) scale(${w / 44})">${logo}</g></svg>`;
};
const jobs: [string, number, number, boolean][] = [
  ['icon-192.png', 192, 0.62, true], ['icon-512.png', 512, 0.62, true],
  ['icon-512-maskable.png', 512, 0.48, false], // full-bleed, logo inside the safe zone
  ['apple-touch-icon.png', 180, 0.62, false],   // iOS rounds the corners itself
];
for (const [name, size, scale, rounded] of jobs) {
  await sharp(Buffer.from(svg(size, scale, rounded))).png().toFile(path.join(OUT, name));
  console.log('wrote public/icons/' + name);
}
