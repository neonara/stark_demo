#!/usr/bin/env node
// PWA proof (production build): valid manifest + installability errors from Chromium (the same check Lighthouse
// runs), service worker registered, precached shell served offline, offline page for unknown pages.
//   npx tsx scripts/pwa-check.ts [--base=http://localhost:3100]
import { chromium } from 'playwright';
const BASE = (process.argv.find((a) => a.startsWith('--base='))?.slice(7) || 'http://localhost:3100').replace(/\/$/, '');
const b = await chromium.launch();
let bad = 0;
const ok = (c: boolean, m: string) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) bad++; };
for (const [path, vp] of [['/login', { width: 390, height: 844 }], ['/v2/technicien', { width: 390, height: 844 }], ['/v2/client', { width: 390, height: 844 }]] as [string, { width: number; height: number }][]) {
  const ctx = await b.newContext({ viewport: vp, locale: 'fr-FR', serviceWorkers: 'allow' });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  const reg: { scope?: string; state?: ServiceWorkerState; err?: string } = await page.evaluate(async () => {
    const r = await navigator.serviceWorker.ready;
    for (let i = 0; i < 50 && (r.active || {}).state !== 'activated'; i++) await new Promise((x) => setTimeout(x, 100));
    return { scope: r.scope, state: (r.active || {}).state };
  }).catch((e) => ({ err: String(e) }));
  ok(reg.state === 'activated', `${path}: service worker active (${reg.scope || reg.err})`);
  const man = await page.evaluate(() => document.querySelector<HTMLLinkElement>('link[rel=manifest]')?.href || null);
  ok(!!man, `${path}: <link rel=manifest> ${man}`);
  const meta = await page.evaluate(() => ({ cap: document.querySelector<HTMLMetaElement>('meta[name="apple-mobile-web-app-capable"],meta[name="mobile-web-app-capable"]')?.content, theme: document.querySelector<HTMLMetaElement>('meta[name=theme-color]')?.content, touch: !!document.querySelector('link[rel="apple-touch-icon"]') }));
  ok(!!meta.cap && !!meta.theme && meta.touch, `${path}: iOS/theme meta (${JSON.stringify(meta)})`);
  try { await cdp.send('Page.enable'); const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors'); ok(installabilityErrors.length === 0, `${path}: installable (${installabilityErrors.map((e) => e.errorId).join(', ') || 'no errors'})`); } catch (e) { ok(false, 'installability: ' + (e as Error).message); }
  // warm the cache: visit a couple of pages, then go offline
  await page.reload({ waitUntil: 'networkidle' }); // now controlled by the worker
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await ctx.setOffline(true);
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' }).catch(() => {});
  const txt = await page.evaluate(() => document.body.innerText.slice(0, 200));
  ok(!/ERR_INTERNET|chrome-error/.test(page.url()) && txt.length > 10, `${path}: loads offline from cache → "${txt.replace(/\s+/g, ' ').slice(0, 60)}"`);
  await page.goto(BASE + '/v2/admin/energie', { waitUntil: 'domcontentloaded' }).catch(() => {});
  const off = await page.evaluate(() => document.body.innerText.slice(0, 300));
  ok(/hors ligne|Hors ligne|offline/i.test(off) || /Énergie/.test(off), `uncached page offline → "${off.replace(/\s+/g, ' ').slice(0, 70)}"`);
  await ctx.close();
}
// no personal data cached: the SW caches must hold no /api/ entries
const ctx = await b.newContext({ serviceWorkers: 'allow' }); const page = await ctx.newPage();
await page.goto(BASE + '/login', { waitUntil: 'networkidle' }); await page.waitForTimeout(1000);
const keys = await page.evaluate(async () => { const out: string[] = []; for (const n of await caches.keys()) { const c = await caches.open(n); for (const r of await c.keys()) out.push(new URL(r.url).pathname); } return out; });
ok(!keys.some((k) => k.startsWith('/api/')), `no /api/ responses cached (${keys.length} cached entries)`);
await b.close();
process.exit(bad ? 1 : 0);
