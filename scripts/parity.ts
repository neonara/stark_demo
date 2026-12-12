#!/usr/bin/env node
// Design ⇄ app parity check (Playwright).
//
// For every screen of docs/inventory.json it opens the matching app route (scripts/route-map.ts),
// runs the SAME in-page collector that built the inventory (scripts/lib/extract.ts) and compares:
//   • elements  : every visible labelled control of the design must exist in the app (kind group + label,
//                 digits normalised) → « in app »
//   • works     : every clickable / typeable control is exercised in the app; where the design produced an
//                 effect (menu, dialog, drawer, toast, state swap…) the app must too; links must resolve;
//                 no console error → « works »
//   • tables    : column labels, sortable columns, rows
//   • charts    : presence and series colours
//   • strings   : every human string of the design (template, script, hidden states, revealed by clicks)
//                 must appear somewhere in the app for that route (all its states + everything a click reveals)
// Output: docs/PARITY.md (+ docs/parity.json). Exit code 1 if anything is MISSING or BROKEN.
//
//   npx tsx scripts/parity.ts [--base=http://localhost:3100] [--only=<substring>] [--concurrency=3] [--no-works]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import type { Browser, BrowserContext, Page } from 'playwright';
import { collectInPage, markSeenInPage, diffSeenInPage, NAME_SHIM } from './lib/extract.ts';
import type { ElementRecord, SeenDiff } from './lib/extract.ts';
import { urlOf, REMOVED } from './route-map.ts';
import type { Screen } from './inventory.ts';

type Viewport = { width: number; height: number };
/** Result of clicking one app control (see appEffect()). */
type AppEffect =
  | { ok: false; effect: false; why: string; diff?: undefined }
  | { ok: true; effect: boolean; diff: SeenDiff; download: boolean; url: string | null; why?: undefined };
/** A design element while it is being matched (`a` = the app element found for it). */
interface RowState { d: ElementRecord; a: ElementRecord | null | undefined; k: string; works: string | null }
/** One design element in the report. */
interface ParityRow { kind: string; label: string; loc: string; inApp: boolean; works: string | null }
interface TableCheck { title: string; columns: number; missingCols: string[]; sortMissing: string[]; rowsDesign: number; rowsApp: number }
interface ChartCheck { n: number; type: string; inApp: boolean; colorsMissing: string[] }
/** One screen in docs/parity.json (`bag` is the route's text, dropped before writing). */
interface ParityResult {
  stem: string;
  role?: string;
  route?: string | null;
  url: string | null;
  state?: string | null;
  rows: ParityRow[];
  tables: TableCheck[];
  charts: ChartCheck[];
  strings: { total: number; missing: string[] };
  notes: string[];
  bag?: string;
  unlabeled?: number;
  errors?: string[];
  removed?: ParityRow[];
  removedCharts?: ChartCheck[];
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const BASE = (args.base || 'http://localhost:3100').replace(/\/$/, '');
const CONC = +(args.concurrency || 3);
const WORKS = !args['no-works'];
const OUTNAME = args.out && (args.out as string | true) !== true ? String(args.out) : 'PARITY';
const inv: { screens: Screen[] } = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/inventory.json'), 'utf8'));

// ---------------------------------------------------------------------------
const nfc = (s: string | null | undefined) => (s || '').normalize('NFC').replace(/[  ]/g, ' ').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const normLabel = (s: string | null | undefined) => nfc(s).replace(/\d+(?:[.,]\d+)*/g, '#').replace(/\s+/g, '').toLowerCase(); // whitespace-insensitive: inline spans vs block layout
const GROUP: Record<string, string> = { button: 'action', clickable: 'action', link: 'action', 'menu-item': 'action', disclosure: 'action', tab: 'action', chip: 'action', segment: 'action' };
const grp = (k: string) => GROUP[k] || k;
const CLICK = new Set(['button', 'clickable', 'toggle', 'tab', 'disclosure', 'checkbox', 'radio', 'chip', 'segment']);
const FIELD = new Set(['input', 'textarea', 'select']);

const viewportOf = (s: Screen) => {
  const w = s.canvas && s.canvas[0] ? s.canvas[0] : 1440;
  return w <= 440 ? { width: 390, height: 844 } : w <= 900 ? { width: w, height: 900 } : { width: 1440, height: 900 };
};

async function openApp(ctx: BrowserContext, url: string, viewport: Viewport) {
  const page = await ctx.newPage();
  await page.setViewportSize(viewport);
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e.message).slice(0, 200)));
  await page.addInitScript(() => { window.print = () => {}; window.open = () => null; });
  await goto(page, url);
  return { page, errors };
}
async function goto(page: Page, url: string) {
  await page.goto(BASE + url, { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('main, #contenu, [data-screen]') && !document.querySelector('[data-placeholder]') && document.querySelectorAll('body *').length > 20, null, { timeout: 20000 }).catch(() => {});
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(250);
  await page.evaluate(collectInPage);
}

/** every piece of text the user can read or hear on the page: text, aria-label, title, placeholder, option labels */
const textBag = () => {
  const out: (string | null)[] = [document.body.innerText];
  for (const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')) for (const a of ['aria-label', 'title', 'placeholder', 'alt']) { const v = el.getAttribute(a); if (v) out.push(v); }
  for (const o of document.querySelectorAll('option')) out.push(o.textContent);
  for (const i of document.querySelectorAll<HTMLInputElement>('input[value]')) if (/^(button|submit)$/.test(i.type)) out.push(i.value);
  return out.join('\n');
};

async function appEffect(page: Page, idx: number): Promise<AppEffect> {
  await page.evaluate(markSeenInPage);
  const before = page.url();
  const dl = page.waitForEvent('download', { timeout: 500 }).catch(() => null);
  const ok = await page.evaluate((i) => { const el = window.__clickables && window.__clickables[i]; if (!el || !el.isConnected) return false; el.click(); return true; }, idx);
  if (!ok) return { ok: false, effect: false, why: 'target not clickable' };
  await page.waitForTimeout(160);
  const download = await dl;
  const diff = await page.evaluate(diffSeenInPage).catch(() => ({ added: [], newText: [], attrChanges: [] }));
  const effect = !!(download || diff.added.length || diff.newText.length || diff.attrChanges.length || page.url() !== before);
  return { ok: true, effect, diff, download: !!download, url: page.url() !== before ? page.url() : null };
}

async function pool<T, R>(items: T[], n: number, fn: (item: T, k: number) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { for (;;) { const k = i++; if (k >= items.length) return; out[k] = await fn(items[k], k); } }));
  return out;
}

// Deep-link states that open dialogs / drawers on load (documented per route in docs/DECISIONS.d/*):
// the app is visited with each query and the text it shows joins the route's string bag.
const EXTRA: Record<string, string[]> = {
  '/v2/admin/sites': ['?modal=modifier', '?modal=affecter', '?modal=desactiver', '?modal=creer', '?assistant=ouvert'],
  '/v2/exploitant/sites': ['?modal=modifier', '?modal=affecter', '?modal=desactiver'],
  '/v2/installateur/sites': ['?modal=modifier', '?modal=affecter', '?modal=desactiver'],
  '/v2/admin/sites/villa-hammamet': ['?verification=ouvert'],
  '/v2/admin/utilisateurs': ['?invitation=ouvert'],
  '/v2/exploitant/equipe': ['?invitation=ouvert'],
  '/v2/exploitant/controle-donnees': ['?site=maison-korba'],
};

// ---------------------------------------------------------------------------
async function checkScreen(browser: Browser, s: Screen): Promise<ParityResult> {
  const url = urlOf(s.stem);
  const viewport = viewportOf(s);
  const res: ParityResult = { stem: s.stem, role: s.role, route: s.route, url, state: s.state, rows: [], tables: [], charts: [], strings: { total: 0, missing: [] }, notes: [], bag: '' };
  if (!url || s.role === 'spec-only') { res.notes.push('no route'); return res; }
  const ctx = await browser.newContext({ viewport, locale: 'fr-FR', timezoneId: 'Africa/Tunis', acceptDownloads: true });
  await ctx.addInitScript(NAME_SHIM); // tsx `__name` helper for the evaluated collectors (see lib/extract.ts)
  let { page, errors } = await openApp(ctx, url, viewport);
  const status404 = await page.evaluate(() => /404|This page could not be found/i.test(document.title + ' ' + (document.querySelector('h1,h2')?.textContent || '')));
  if (status404) res.notes.push('PAGE 404');
  const base = await page.evaluate(collectInPage);
  let bag = await page.evaluate(textBag);

  // ---- elements
  const pool_ = new Map<string, ElementRecord[]>();
  base.elements.forEach((e) => { if (!e.visible) return; const k = `${grp(e.kind)}|${normLabel(e.label)}`; (pool_.get(k) || pool_.set(k, []).get(k)!).push(e); });
  const designEls = s.elements.filter((e) => e.visible && nfc(e.label));
  const unlabeled = s.elements.filter((e) => e.visible && !nfc(e.label)).length;
  const effectsOfDesign = new Map<string, boolean>();
  for (const it of s.interactions || []) effectsOfDesign.set(`${grp(it.trigger.kind)}|${normLabel(it.trigger.label)}`, !!it.effect);
  const revealed = new Map<string, ElementRecord>();

  const rows = designEls.map((d): RowState => {
    const k = `${grp(d.kind)}|${normLabel(d.label)}`;
    const list = pool_.get(k);
    const a = list && list.length ? list.shift() : null;
    return { d, a, k, works: null };
  });

  // ---- works
  if (WORKS) {
    let dirty = false;
    const reset = async () => { await goto(page, url); dirty = false; };
    const errMark = () => errors.length;
    for (const r of rows) {
      const { d, a } = r;
      if (!a) continue;
      try {
        if (d.kind === 'link' || a.kind === 'link') {
          const href = a.href || '';
          if (!href || /^(mailto:|tel:)/.test(href)) { r.works = href ? 'ok' : (CLICK.has(d.kind) ? null : 'n/a'); if (href) continue; }
          else if (href.startsWith('#') || href.startsWith('javascript')) { /* handled as click below */ }
          else if (/^https?:\/\//.test(href) && !href.startsWith(BASE)) { r.works = 'ok'; continue; }
          else {
            const u = new URL(href, BASE + url);
            const resp = await ctx.request.get(u.toString(), { maxRedirects: 3 }).catch(() => null);
            r.works = resp && resp.status() < 400 ? 'ok' : `BROKEN link → ${u.pathname} (${resp ? resp.status() : 'err'})`;
            continue;
          }
        }
        if (FIELD.has(d.kind)) {
          if (a.disabled && !d.disabled) { r.works = 'BROKEN disabled'; continue; }
          if (a.disabled) { r.works = 'ok'; continue; }
          if (dirty) await reset();
          const res2 = await page.evaluate(([i, kind]) => {
            const el = window.__clickables[i] as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement; if (!el) return 'no-el';
            const set = (v: string) => { const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value')!.set!.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
            if (el.tagName === 'SELECT') { const o = [...(el as HTMLSelectElement).options].find((x) => x.value && x.value !== el.value); if (!o) return 'ok'; set(o.value); return el.value === o.value ? 'ok' : 'stuck'; }
            const t = (el.type || 'text');
            const v = t === 'number' ? '5' : t === 'email' ? 'essai@exemple.tn' : t === 'date' ? '2026-12-07' : t === 'time' ? '10:30' : t === 'tel' ? '71123456' : t === 'password' ? 'stark-demo' : t === 'file' || t === 'range' || t === 'color' ? null : 'test';
            if (v === null) return 'ok';
            set(v); return el.value === v ? 'ok' : 'stuck';
          }, [a.idx, d.kind] as [number, string]);
          r.works = res2 === 'ok' ? 'ok' : `BROKEN field (${res2})`;
          dirty = true;
          continue;
        }
        if (!CLICK.has(d.kind) && !(d.kind === 'link')) { r.works = 'n/a'; continue; }
        if (d.disabled) { r.works = a.disabled ? 'ok (disabled as designed)' : 'ok'; continue; }
        if (a.disabled) { r.works = 'BROKEN disabled'; continue; }
        if (dirty) await reset();
        const e0 = errMark();
        const ef = await appEffect(page, a.idx);
        const designHad = effectsOfDesign.get(r.k);
        if (ef.ok && ef.diff) {
          bag += '\n' + (await page.evaluate(textBag).catch(() => ''));
          if (ef.effect) {
            const c2 = await page.evaluate(collectInPage).catch(() => null);
            for (const e of (c2 && c2.elements) || []) { if (!e.visible) continue; const kk = `${grp(e.kind)}|${normLabel(e.label)}`; if (!pool_.has(kk) || !pool_.get(kk)!.length) revealed.set(kk, e); }
          }
        }
        if (!ef.ok) r.works = `BROKEN ${ef.why}`;
        else if (errors.length > e0) r.works = `BROKEN console: ${errors[e0]}`;
        else if (designHad && !ef.effect) r.works = 'BROKEN no effect (design reveals something)';
        else r.works = ef.effect ? 'ok' : 'ok (no visible effect, as designed)';
        if (ef.effect) dirty = true;
      } catch (err) {
        r.works = `BROKEN ${String((err as Error).message).split('\n')[0].slice(0, 80)}`;
        await reset().catch(() => {});
      }
    }
  } else rows.forEach((r) => { r.works = r.a ? '—' : null; });

  // elements that only exist once a menu / dialog / drawer is open: found after the click that opens them
  for (const r of rows) if (!r.a && revealed.has(r.k)) { r.a = revealed.get(r.k); r.works = 'ok (revealed by a click)'; }
  res.rows = rows.map((r) => ({
    kind: r.d.kind, label: nfc(r.d.label).slice(0, 90), loc: (r.d.loc || '').slice(0, 60),
    inApp: !!r.a, works: r.a ? r.works : 'MISSING',
  }));
  res.unlabeled = unlabeled;

  // ---- tables
  const appTables = base.tables;
  s.tables.forEach((t, ti) => {
    const want = t.columns.map((c) => normLabel(c.label)).filter(Boolean);
    let best: { at: (typeof appTables)[number]; hit: number } | null = null;
    for (const at of appTables) {
      const have = new Set(at.columns.map((c) => normLabel(c.label)));
      const hit = want.filter((w) => have.has(w)).length;
      if (!best || hit > best.hit) best = { at, hit };
    }
    const missingCols = best ? want.filter((w) => !best.at.columns.some((c) => normLabel(c.label) === w)) : want;
    const sortWant = t.columns.filter((c) => c.sortable).map((c) => normLabel(c.label));
    const sortMissing = best ? sortWant.filter((w) => !best.at.columns.some((c) => normLabel(c.label) === w && c.sortable)) : sortWant;
    res.tables.push({ title: t.title || `Tableau ${ti + 1}`, columns: want.length, missingCols, sortMissing, rowsDesign: t.rowCount, rowsApp: best ? best.at.rowCount : 0 });
  });
  // ---- charts
  const designCharts = s.charts || [];
  designCharts.forEach((c, ci) => {
    const a = base.charts[ci] || null;
    const want = (c.series || []).map((x) => (x.color || x).toString().toLowerCase()).filter((x) => /^#/.test(x));
    const have = a ? JSON.stringify(a).toLowerCase() : '';
    res.charts.push({ n: ci + 1, type: c.type, inApp: !!a, colorsMissing: a ? want.filter((w) => !have.includes(w)) : want });
  });

  for (const q of EXTRA[url.split('?')[0]] || []) {
    try { await goto(page, url.split('?')[0] + q); bag += '\n' + (await page.evaluate(textBag)); } catch { /* state not available */ }
  }
  res.errors = [...new Set(errors)].slice(0, 5);
  res.bag = bag;
  await ctx.close();
  return res;
}

// ---------------------------------------------------------------------------
const browser = await chromium.launch();
const onlyList = args.only ? String(args.only).toLowerCase().split('|') : null;
const screens = inv.screens.filter((s) => !REMOVED.includes(s.stem)).filter((s) => !onlyList || onlyList.some((o) => s.stem.toLowerCase().includes(o)));
console.log(`parity: ${screens.length} screens against ${BASE}${WORKS ? '' : ' (no click checks)'}`);
const results = await pool(screens, CONC, async (s, i): Promise<ParityResult> => {
  try { const r = await checkScreen(browser, s); process.stdout.write(`  [${i + 1}/${screens.length}] ${s.stem}\n`); return r; }
  catch (e) { return { stem: s.stem, role: s.role, route: s.route, url: urlOf(s.stem), rows: [], tables: [], charts: [], strings: { total: 0, missing: [] }, notes: ['CRASH ' + (e as Error).message.split('\n')[0]], bag: '' }; }
});
await browser.close();

// ---- strings: bag per route (all states of a route share what they reveal)
const bagByRoute = new Map<string, string>();
for (const r of results) { const k = (r.url || '').split('?')[0]; bagByRoute.set(k, (bagByRoute.get(k) || '') + '\n' + r.bag); }
const normBag = new Map([...bagByRoute].map(([k, v]): [string, string] => [k, normLabel(v)]));
for (const [i, r] of results.entries()) {
  const s = screens[i];
  const bag = normBag.get((r.url || '').split('?')[0]) || '';
  const uniq = [...new Set(s.strings.map((x) => nfc(x.s)))].filter((x) => x.length >= 3 && /\p{L}/u.test(x) && !/^<|^\{\{|\}\}$/.test(x));
  r.strings.total = uniq.length;
  r.strings.missing = uniq.filter((x) => !bag.includes(normLabel(x)));
  delete r.bag;
}

// ---- RGPD: controls of the design that expose a company's data are removed on purpose for the Super Admin (docs/DECISIONS.md §2)
const RGPD_RX = /^(?:Énergie|Sources de mesure|Factures estimées|Activer le mode expert|Utilisateurs \(\d+\)|Sites \(\d+\)|Voir l.énergie de cette organisation.*|Organisation ▾|Codes défauts onduleurs|Tarifs STEG|Analyser dans Énergie.*|\\d+ sites hors ligne.*)$/i;
for (const r of results) {
  if (r.role !== 'super-admin') continue;
  r.removed = r.rows.filter((x) => !x.inApp && RGPD_RX.test(String(x.label).trim()));
  r.rows = r.rows.filter((x) => !r.removed!.includes(x));
  // the platform production chart of the dashboard (energy of the companies) is removed too
  if (/Tableau de bord plateforme/.test(r.stem)) { r.removedCharts = r.charts.filter((c) => !c.inApp); r.charts = r.charts.filter((c) => c.inApp); }
}

// ---- report
const bad = (v: string | null) => typeof v === 'string' && /^(MISSING|BROKEN)/.test(v);
let totEl = 0, totIn = 0, totWork = 0, totWorkable = 0, totBad = 0;
const esc = (s: string | null) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
let md = `# STARK — Parité design ⇄ application\n\nGénéré par \`scripts/parity.ts\` contre ${BASE} — ${screens.length} écrans/états.\n\n**Écrans du design retirés volontairement (décision RGPD, voir DECISIONS.md) : ${REMOVED.length}** — ${REMOVED.map((r) => r.replace(/^Super Admin — /, '')).join(' · ')}. Ils ne comptent ni comme présents ni comme manquants ; leur URL affiche « Accès refusé ».\n\nColonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).\n\n`;
let sum = '## Synthèse\n\n| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |\n|---|---|---|---|---|---|---|---|---|\n';
let detail = '';
for (const r of results) {
  const els = r.rows.length;
  const inApp = r.rows.filter((x) => x.inApp).length;
  const workable = r.rows.filter((x) => x.inApp && x.works !== 'n/a' && x.works !== '—').length;
  const worked = r.rows.filter((x) => x.inApp && String(x.works).startsWith('ok')).length;
  const nBad = r.rows.filter((x) => bad(x.works)).length;
  const tblBad = r.tables.filter((t) => t.missingCols.length || t.sortMissing.length || (t.rowsDesign && !t.rowsApp)).length;
  const chBad = r.charts.filter((c) => !c.inApp || c.colorsMissing.length).length;
  const strMiss = r.strings.missing.length;
  const fail = nBad + tblBad + chBad + (r.notes || []).filter((n) => /404|CRASH/.test(n)).length;
  totEl += els; totIn += inApp; totWork += worked; totWorkable += workable; totBad += nBad + tblBad + chBad;
  sum += `| ${esc(r.stem)} | \`${r.url || '—'}\` | ${els} | ${inApp}/${els} | ${worked}/${workable} | ${r.tables.length - tblBad}/${r.tables.length} | ${r.charts.length - chBad}/${r.charts.length} | ${strMiss}/${r.strings.total} | ${fail || strMiss ? '❌' : '✅'} |\n`;
  detail += `\n## ${r.stem}\n\nRoute : \`${r.url}\`${r.state ? ` — état : ${r.state}` : ''}${(r.notes || []).length ? `\n\n> ${r.notes.join(' · ')}` : ''}${r.errors && r.errors.length ? `\n\n> Erreurs console : ${r.errors.map(esc).join(' · ')}` : ''}\n\n| Élément | Dans le design | Dans l’app | Fonctionne |\n|---|---|---|---|\n`;
  for (const x of r.rows) detail += `| ${esc(x.kind)} · ${esc(x.label)}${x.loc ? ` <sub>${esc(x.loc)}</sub>` : ''} | ✓ | ${x.inApp ? '✓' : '**MISSING**'} | ${x.works === 'MISSING' ? '—' : esc(x.works === 'n/a' ? '— (non interactif)' : x.works)} |\n`;
  if (r.removed?.length || r.removedCharts?.length) detail += `\n**Retirés volontairement (RGPD, le Super Admin ne voit pas les données d’une entreprise) :** ${[...r.removed!.map((x) => x.label), ...(r.removedCharts || []).map(() => 'courbe de production de la plateforme')].map(esc).join(' · ')}\n`;
  if (r.unlabeled) detail += `\n_${r.unlabeled} éléments décoratifs sans libellé non comparés._\n`;
  if (r.tables.length) {
    detail += `\n| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |\n|---|---|---|---|---|\n`;
    for (const t of r.tables) detail += `| ${esc(t.title)} | ${t.columns} | ${t.missingCols.length ? '**' + esc(t.missingCols.join(', ')) + '**' : '—'} | ${t.sortMissing.length ? '**' + esc(t.sortMissing.join(', ')) + '**' : '—'} | ${t.rowsDesign} / ${t.rowsApp} |\n`;
  }
  if (r.charts.length) {
    detail += `\n| Graphique | Type | Dans l’app | Couleurs de séries absentes |\n|---|---|---|---|\n`;
    for (const c of r.charts) detail += `| ${c.n} | ${esc(c.type || '')} | ${c.inApp ? '✓' : '**MISSING**'} | ${c.colorsMissing.length ? '**' + c.colorsMissing.join(', ') + '**' : '—'} |\n`;
  }
  if (r.strings.missing.length) detail += `\n**Chaînes du design introuvables dans l’app (${r.strings.missing.length}/${r.strings.total}) :**\n\n${r.strings.missing.slice(0, 60).map((x) => `- ${esc(x).slice(0, 160)}`).join('\n')}\n`;
}
const nRemoved = results.reduce((n, r) => n + (r.removed?.length || 0) + (r.removedCharts?.length || 0), 0);
md += `**Contrôles retirés volontairement (RGPD) :** ${nRemoved} — non comptés ci-dessous.\n\n**Total :** ${totIn}/${totEl} éléments présents · ${totWork}/${totWorkable} contrôles fonctionnels · ${totBad} MISSING/BROKEN (éléments, tableaux, graphiques).\n\n` + sum + detail;
fs.writeFileSync(path.join(ROOT, `docs/${OUTNAME}.md`), md);
fs.writeFileSync(path.join(ROOT, `docs/${OUTNAME === 'PARITY' ? 'parity' : OUTNAME}.json`), JSON.stringify({ base: BASE, totals: { elements: totEl, present: totIn, workable: totWorkable, working: totWork, bad: totBad }, results }, null, 1));
const missing = results.reduce((n, r) => n + r.rows.filter((x) => x.works === 'MISSING').length, 0);
const broken = results.reduce((n, r) => n + r.rows.filter((x) => bad(x.works) && x.works !== 'MISSING').length, 0);
const strM = results.reduce((n, r) => n + r.strings.missing.length, 0);
console.log(`parity: elements ${totIn}/${totEl} present (${missing} MISSING) · works ${totWork}/${totWorkable} (${broken} BROKEN) · strings missing ${strM} → docs/PARITY.md`);
process.exit(missing || broken || totBad ? 1 : 0);
