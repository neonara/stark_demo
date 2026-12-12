#!/usr/bin/env node
// Loads every route/state of the app in FR, EN and AR and checks:
//   • HTTP 200 and no console error / page error / failed request
//   • no raw i18n key visible (a visible token that is a key of a fr namespace, e.g. « header.search »)
//   • <html lang/dir> follow the language (ar → rtl) and the page is not horizontally overflowing
//   • unknown roles / paths / ids answer a real 404
// Output: docs/ROUTES.md. Exit code 1 on any problem.
//   npx tsx scripts/route-check.ts [--base=http://localhost:3100] [--langs=fr,en,ar] [--concurrency=4] [--only=<substring>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { ROUTE_MAP, urlOf } from './route-map.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BASE = (args.base || 'http://localhost:3100').replace(/\/$/, '');
const LANGS = String(args.langs || 'fr,en,ar').split(',');
const CONC = +(args.concurrency || 4);

// every fr key (flattened) → raw-key detector
const keys = new Set<string>();
const flat = (o: object, p = ''): void => { for (const [k, v] of Object.entries(o)) { const kk = p ? `${p}.${k}` : k; if (v && typeof v === 'object') flat(v, kk); else keys.add(kk.replace(/_(zero|one|two|few|many|other)$/, '')); } };
const dir = path.join(ROOT, 'src/locales/fr');
for (const f of fs.readdirSync(dir)) flat(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const TOKEN = /^[a-z][A-Za-z0-9]*(?:\.[A-Za-z0-9_]+)+$/;

// URLs: every design screen/state + every distinct route of the route map (+ a few extra deep links)
const urls = [...new Set([...Object.keys(ROUTE_MAP).map(urlOf).filter(Boolean) as string[], '/login', '/offline', '/login?etat=suspendu'])]
  .filter((u) => !args.only || u.includes(args.only));
const NOT_FOUND = ['/v2/zzz', '/v2/admin/zzz', '/v2/admin/sites/not-a-site', '/v2/client/zzz/yyy', '/v2/super-admin/organisations/does-not-exist', '/zzz', '/v2'];

const browser = await chromium.launch();
const problems: string[] = [];
// RGPD: company pages requested by the Super Admin must say « Accès refusé » (HTTP 200 page, no data)
const DENIED = ['energie', 'sources', 'explorateur', 'mode-expert', 'sites', 'utilisateurs', 'tickets', 'factures', 'planning', 'codes-alarme'];
for (const seg of DENIED) {
  const html = await (await fetch(`${BASE}/v2/super-admin/${seg}`)).text();
  if (!/Accès refusé/.test(html)) problems.push(`/v2/super-admin/${seg} does not show « Accès refusé »`);
}
/** One page load of the report. */
interface Row { url: string; lang: string; ok: boolean; bad: string[] }
const rows: Row[] = [];
async function check(url: string, lang: string) {
  const ctx = await browser.newContext({ viewport: /\/v2\/(client|technicien)|\/login/.test(url) ? { width: 390, height: 844 } : { width: 1440, height: 900 }, locale: lang === 'ar' ? 'ar-TN' : lang === 'en' ? 'en-GB' : 'fr-FR', timezoneId: 'Africa/Tunis', serviceWorkers: 'block' });
  await ctx.addInitScript((l) => { try { localStorage.setItem('stark.lang', l); } catch { /* ignore */ } }, lang);
  const page = await ctx.newPage();
  const errs: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  page.on('pageerror', (e) => errs.push('PAGEERROR ' + String(e.message).slice(0, 160)));
  page.on('response', (r) => { if (r.status() >= 400 && !/favicon|\.map$/.test(r.url())) errs.push(`HTTP ${r.status()} ${new URL(r.url()).pathname}`); });
  const sep = url.includes('?') ? '&' : '?';
  const target = /[?&]lang=/.test(url) ? url : `${url}${sep}lang=${lang}`; // a URL that already pins a language (client ?lang=ar) is checked as is
  const resp = await page.goto(`${BASE}${target}`, { waitUntil: 'networkidle' }).catch((e) => ({ status: () => 0, err: e }));
  await page.waitForTimeout(500);
  const info = await page.evaluate(() => {
    const text = document.body.innerText;
    const tokens = new Set(text.split(/[\s,;:()«»"“”]+/).filter(Boolean));
    for (const el of document.querySelectorAll('[aria-label],[placeholder],[title]')) for (const a of ['aria-label', 'placeholder', 'title']) { const v = el.getAttribute(a); if (v) v.split(/[\s,;:()«»"“”]+/).forEach((t) => tokens.add(t)); }
    return { lang: document.documentElement.lang, dir: document.documentElement.dir, tokens: [...tokens], ow: document.documentElement.scrollWidth - document.documentElement.clientWidth, placeholder: !!document.querySelector('[data-placeholder]') };
  });
  const raw = info.tokens.filter((t) => TOKEN.test(t) && !/@/.test(t) && keys.has(t));
  const bad: string[] = [];
  if (resp!.status() !== 200) bad.push(`HTTP ${resp!.status()}`);
  if (errs.length) bad.push(...[...new Set(errs)].slice(0, 3));
  if (raw.length) bad.push('raw keys: ' + raw.slice(0, 4).join(', '));
  const want = (url.match(/[?&]lang=(\w+)/) || [])[1] || lang;
  if (info.lang !== want) bad.push(`html lang=${info.lang}`);
  if (info.dir !== (want === 'ar' ? 'rtl' : 'ltr')) bad.push(`html dir=${info.dir}`);
  if (info.ow > 4) bad.push(`horizontal overflow ${info.ow}px`);
  if (info.placeholder) bad.push('placeholder screen (not converted)');
  rows.push({ url, lang, ok: !bad.length, bad });
  if (bad.length) problems.push(`${url} [${lang}] ${bad.join(' | ')}`);
  await ctx.close();
}
const jobs = urls.flatMap((u) => LANGS.map((l): [string, string] => [u, l]));
let n = 0;
await Promise.all(Array.from({ length: CONC }, async () => { for (let j = jobs.shift(); j; j = jobs.shift()) { try { await check(...j); } catch (e) { problems.push(`${j[0]} [${j[1]}] CRASH ${String((e as Error).message).split('\n')[0]}`); } if (++n % 40 === 0) console.log(`  ${n} checks…`); } }));

// real 404s
const nf = [];
for (const u of NOT_FOUND) {
  const r = await fetch(BASE + u, { redirect: 'manual' });
  const ok = u === '/v2' ? [404, 307, 308].includes(r.status) : r.status === 404;
  nf.push({ u, status: r.status, ok });
  if (!ok) problems.push(`unknown route ${u} → HTTP ${r.status} (expected 404)`);
}
await browser.close();

const md = `# STARK — Routes, langues et 404\n\nGénéré par \`scripts/route-check.ts\` contre ${BASE} : ${urls.length} URL × ${LANGS.join('/')} = ${rows.length} chargements.\nContrôles : HTTP 200, aucune erreur console / requête échouée, aucune clé i18n brute visible, \`lang\`/\`dir\` (ar → rtl), pas de débordement horizontal, pas d'écran « placeholder ».\n\n**Résultat : ${rows.filter((r) => r.ok).length}/${rows.length} OK.**\n\n## URL inconnues → 404\n\n| URL | HTTP | |\n|---|---|---|\n${nf.map((x) => `| \`${x.u}\` | ${x.status} | ${x.ok ? '✅' : '❌'} |`).join('\n')}\n\n## Problèmes\n\n${problems.length ? problems.map((p) => `- ${p}`).join('\n') : 'Aucun.'}\n\n## Détail\n\n| URL | ${LANGS.join(' | ')} |\n|---|${LANGS.map(() => '---').join('|')}|\n${urls.map((u) => `| \`${u}\` | ${LANGS.map((l) => (rows.find((r) => r.url === u && r.lang === l) || {}).ok ? '✅' : '❌').join(' | ')} |`).join('\n')}\n`;
fs.writeFileSync(path.join(ROOT, 'docs/ROUTES.md'), md);
console.log(`route-check: ${rows.filter((r) => r.ok).length}/${rows.length} OK, ${problems.length} problem(s) → docs/ROUTES.md`);
if (problems.length) console.log(problems.slice(0, 40).map((p) => ' - ' + p).join('\n'));
process.exit(problems.length ? 1 : 0);
