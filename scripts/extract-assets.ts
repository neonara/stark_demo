#!/usr/bin/env node
// Unpacks the fonts / images embedded in the design bundles into public/.
// (The design pages inline them as gzip+base64 in <script type="__bundler/manifest">.)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'design-export');
const want: Record<string, string> = {
  // sha1[0..10] of the file  →  target (relative to public/)
  '1795f65060': 'fonts/inter-latin.woff2',
  'cd91c12515': 'fonts/inter-latin-ext.woff2',
  'acc502ef4b': 'fonts/noto-sans-arabic.woff2',
  'eb88896201': 'fonts/noto-sans-arabic-latin.woff2',
  'bdf4763b55': 'fonts/noto-sans-arabic-symbols.woff2',
  'b224f5aba8': 'img/solar-side.jpg',
  '7e45571892': 'img/solar-hero.jpg',
  '9edd5272b9': 'img/assistant-mascot.svg',
};
const found = new Set<string>();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.html'))) {
  const s = fs.readFileSync(path.join(DIR, f), 'utf8');
  const m = s.match(/<script type="__bundler\/manifest">([\s\S]*?)<\/script>/);
  if (!m) continue;
  const man: Record<string, { data: string; compressed?: boolean }> = JSON.parse(m[1]);
  for (const a of Object.values(man)) {
    let raw = Buffer.from(a.data, 'base64');
    if (a.compressed) raw = zlib.gunzipSync(raw);
    const h = crypto.createHash('sha1').update(raw).digest('hex').slice(0, 10);
    if (want[h] && !found.has(h)) {
      const out = path.join(ROOT, 'public', want[h]);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, raw);
      found.add(h);
      console.log('wrote public/' + want[h], raw.length);
    }
  }
}
for (const h of Object.keys(want)) if (!found.has(h)) console.warn('NOT FOUND', h, want[h]);
