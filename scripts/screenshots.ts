#!/usr/bin/env node
// Side-by-side screenshots design | app for every screen/state → docs/screens/NN-<slug>.jpg
// Desktop screens at 1440×900, phone screens at 390×844 (same viewport rules as the inventory).
//   npx tsx scripts/screenshots.ts [--base=http://localhost:3100] [--only=<substring|substring>] [--concurrency=3]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import type { Page } from 'playwright';
import type { Screen } from './inventory.ts';
import { urlOf, REMOVED } from './route-map.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BASE = (args.base || 'http://localhost:3100').replace(/\/$/, '');
const CONC = +(args.concurrency || 3);
const OUT = path.join(ROOT, 'docs/screens');
fs.mkdirSync(OUT, { recursive: true });
const inv: { screens: Screen[] } = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/inventory.json'), 'utf8'));
const only = args.only ? String(args.only).toLowerCase().split('|') : null;
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 70);
const viewportOf = (s: Screen) => { const w = s.canvas && s.canvas[0] ? s.canvas[0] : 1440; return w <= 440 ? { width: 390, height: 844 } : w <= 900 ? { width: w, height: 900 } : { width: 1440, height: 900 }; };

const browser = await chromium.launch();
const screens = inv.screens.map((s, i) => ({ s, i })).filter(({ s }) => !REMOVED.includes(s.stem)).filter(({ s }) => !only || only.some((o) => s.stem.toLowerCase().includes(o)));
let done = 0;
async function one({ s, i }: { s: Screen; i: number }) {
  const vp = viewportOf(s);
  const ctx = await browser.newContext({ viewport: vp, locale: 'fr-FR', timezoneId: 'Africa/Tunis' });
  const shot = async (open: (p: Page) => Promise<void>) => { const p = await ctx.newPage(); await open(p); const b = await p.screenshot({ type: 'jpeg', quality: 82 }); await p.close(); return b.toString('base64'); };
  const design = await shot(async (p) => {
    await p.goto('file://' + path.join(ROOT, 'design-export', `STARK — Conception design - ${s.stem}.html`));
    await p.waitForFunction(() => document.querySelectorAll('#dc-root *').length > 8, null, { timeout: 25000 });
    await p.waitForTimeout(700);
  });
  const url = urlOf(s.stem);
  const app = await shot(async (p) => {
    await p.goto(BASE + url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(900);
  });
  const p = await ctx.newPage();
  await p.setViewportSize({ width: vp.width * 2 + 60, height: vp.height + 70 });
  await p.setContent(`<body style="margin:0;background:#1b2540;font:600 14px system-ui;color:#fff;display:flex;gap:20px;padding:50px 20px 20px;box-sizing:border-box">
    <div><div style="margin:-32px 0 8px">Design — ${s.stem.replace(/</g, '&lt;')}</div><img style="display:block;width:${vp.width}px;height:${vp.height}px" src="data:image/jpeg;base64,${design}"></div>
    <div><div style="margin:-32px 0 8px">Application — ${url}</div><img style="display:block;width:${vp.width}px;height:${vp.height}px" src="data:image/jpeg;base64,${app}"></div></body>`);
  const name = `${String(i + 1).padStart(2, '0')}-${slug(s.stem)}.jpg`;
  await p.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 80 });
  await ctx.close();
  console.log(`  [${++done}/${screens.length}] ${name}`);
}
const queue = [...screens];
await Promise.all(Array.from({ length: CONC }, async () => { for (let it = queue.shift(); it; it = queue.shift()) { try { await one(it); } catch (e) { console.log('  FAILED', it.s.stem, String((e as Error).message).split('\n')[0]); } } }));
await browser.close();
console.log(`screenshots: ${done}/${screens.length} → docs/screens/`);
