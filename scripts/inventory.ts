#!/usr/bin/env node
// STARK design inventory.
//
// The files in design-export/ are "bundler" exports: the real markup lives in a
// JSON-encoded <script type="__bundler/template"> and is only turned into DOM at
// run time (sc-for / sc-if / {{ }} bindings + a component script holding the data
// and the click handlers). A static parse of the HTML file alone therefore sees
// nothing, so this script works in three layers:
//
//   1. STATIC  – decode the template, parse it with node-html-parser: every
//                sc-if branch (empty / read-only / modal / toast states, which are
//                NOT in the initial DOM), sc-for lists, click handlers, state keys,
//                text literals from the component script.
//   2. RENDER  – open the file in headless Chromium and collect the real DOM with
//                lib/extract.ts (labels, fields, tables, charts, strings).
//   3. EXPLORE – click every control (depth 2: trigger → what it reveals → items
//                inside that) and record menus / dialogs / drawers / toasts /
//                state swaps it produces.
//
// Output: docs/inventory.json and docs/INVENTORY.md
//   npx tsx scripts/inventory.ts [--no-explore] [--only=<substring>] [--concurrency=4]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import type { HTMLElement as ParsedElement, Node as ParsedNode } from 'node-html-parser';
import { chromium } from 'playwright';
import type { Browser, BrowserContext, Page } from 'playwright';
import { collectInPage, markSeenInPage, diffSeenInPage, NAME_SHIM } from './lib/extract.ts';
import type { Collected, ElementRecord, SeenDiff } from './lib/extract.ts';
import type { RouteEntry } from './route-map.ts';

type Viewport = { width: number; height: number };
/** One `sc-if` branch of the decoded template. */
export interface ScIf { cond: string; tags: string[]; controls: string[]; text: string }
/** Result of the static pass over the decoded template. */
interface StaticInfo {
  dataLabel: string | undefined;
  canvas: number[] | null;
  scIf: ScIf[];
  scFor: { list: string; as: string | undefined; hint: string | undefined }[];
  handlers: number;
  stateKeys: Record<string, number>;
  initialState: string | Record<string, never>;
  devLinks: string[];
  literals: string[];
  templateText: string[];
}
/** What a click revealed (see summarise()). */
export interface Effect {
  overlays: { kind: string; heading: string; text: string; items: string[] }[];
  newText: string[];
  attrChanges: SeenDiff['attrChanges'];
  newElements: Pick<ElementRecord, 'kind' | 'label' | 'type' | 'placeholder' | 'required' | 'options' | 'loc' | 'href' | 'rowMenu' | 'export'>[];
}
export interface Trigger { idx?: number; kind: string; label: string; loc?: string; sub?: string; rowMenu?: boolean }
export interface ChildInteraction { trigger: Trigger; effect?: Effect | null; error?: string }
/** A depth-1 click and the depth-2 clicks inside what it revealed (no `children` when the click crashed). */
export interface Interaction extends ChildInteraction { children?: ChildInteraction[] }
export interface NavItem { label: string; href?: string | null; phase?: string; badge?: string; nav?: string; current?: string | null; box: number[] }
/** One design file in docs/inventory.json. Fields marked optional are absent when the file failed (`error`). */
export interface Screen {
  file: string;
  stem: string;
  role?: string;
  route?: string | null;
  query?: string;
  state?: string | null;
  shared?: string | null;
  title?: string;
  h1?: string;
  lang?: string;
  dir?: string;
  canvas?: number[] | null;
  dataLabel?: string;
  headings?: Collected['headings'];
  nav: NavItem[];
  elements: ElementRecord[];
  tables: Collected['tables'];
  charts: Collected['charts'];
  regions?: Collected['regions'];
  stateHits?: Collected['stateHits'];
  interactions: Interaction[];
  static: { scIf: ScIf[] } & Partial<Pick<StaticInfo, 'stateKeys' | 'initialState' | 'devLinks' | 'handlers'>> & { scFor?: number };
  strings: { s: string; src: string[] }[];
  error?: string;
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'design-export');
const OUT = path.join(ROOT, 'docs');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const PREFIX = 'STARK — Conception design - ';

// ---------------------------------------------------------------------------
// 0. file → role / route (route-map.ts is the single source of truth)
// ---------------------------------------------------------------------------
let ROUTE_MAP: Record<string, RouteEntry> = {};
try { ROUTE_MAP = (await import('./route-map.ts')).ROUTE_MAP; } catch { /* first run */ }

const ROLE_BY_PREFIX: [string, string][] = [
  ['Super Admin', 'super-admin'], ['Admin client', 'admin'], ['Exploitant', 'exploitant'], ['Installateur', 'installateur'],
  ['Technicien', 'technicien'], ['Client', 'client'], ['Commun', 'commun'], ['Langues et RTL', 'spec'], ['Mode expert', 'expert'],
];
const stemOf = (f: string) => f.replace(PREFIX, '').replace(/\.html$/, '');
const roleOf = (stem: string) => (ROLE_BY_PREFIX.find(([p]) => stem.startsWith(p)) || [, 'other'])[1];

// ---------------------------------------------------------------------------
// 1. STATIC pass
// ---------------------------------------------------------------------------
function unpack(file: string): string {
  const s = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = s.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('no template in ' + file);
  return JSON.parse(m[1]);
}
const unesc = (s: string) => s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\(['"`\\])/g, '$1').replace(/\\n/g, ' ');
const norm = (s: string | null | undefined) => (s || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();

function looksHuman(s: string) {
  if (s.length < 2 || s.length > 400) return false;
  if (!/\p{L}/u.test(s)) return false;
  if (/^#[0-9a-f]{3,8}$/i.test(s) || /^rgba?\(/.test(s)) return false;
  if (/^[MmLlHhVvZzCcAaQqSsTt0-9 ,.\-]+$/.test(s)) return false; // svg path
  if (/\.dc\.html|^https?:|^\/|^[a-z]+:\/\//.test(s)) return false;
  if (/[;:]\s*[\w-]+\s*[:(]|px;|;$/.test(s) && /[a-z-]+:\s*[^ ]/.test(s) && /;/.test(s)) return false; // css
  if (/^[a-z][A-Za-z0-9_]*$/.test(s)) return false; // identifier
  if (/\{\{|\}\}|=>|\$\{/.test(s)) return false;
  return /\s|[^\x00-\x7f]/.test(s) || /^[A-ZÉÈÀ]/.test(s);
}

function staticPass(template: string) {
  const root = parse(template, { comment: false });
  const out: StaticInfo = { dataLabel: '', canvas: null, scIf: [], scFor: [], handlers: 0, stateKeys: {}, initialState: {}, devLinks: [], literals: [], templateText: [] };
  const dc = root.querySelector('[data-label]');
  if (dc) { out.dataLabel = dc.getAttribute('data-label'); out.canvas = [dc.getAttribute('data-canvas-width'), dc.getAttribute('data-canvas-height')].map(Number); }
  const kw = (t: string, html: string) => {
    const k: string[] = [];
    if (/role="(alert)?dialog"|aria-modal|position:\s*fixed/.test(html)) k.push('overlay');
    if (/aucun|pas encore|première fois|vide\b/i.test(t)) k.push('empty');
    if (/chargement|skeleton|animation/i.test(t + html)) k.push('loading');
    if (/erreur|impossible|échec|réessayer/i.test(t)) k.push('error');
    if (/lecture seule/i.test(t)) k.push('read-only');
    if (/en attente/i.test(t)) k.push('waiting');
    if (/role="(status|alert)"|aria-live|toast/i.test(html)) k.push('toast');
    return k;
  };
  for (const el of root.querySelectorAll('sc-if')) {
    const html = el.innerHTML, text = norm(el.textContent);
    const controls = el.querySelectorAll('button,a,input,select,textarea,[role=switch],[role=tab]').map((c) => norm(c.getAttribute('aria-label') || c.textContent || c.getAttribute('placeholder') || c.getAttribute('type') || '').slice(0, 70));
    out.scIf.push({ cond: norm(el.getAttribute('value') || ''), tags: kw(text, html), controls: controls.slice(0, 40), text: text.slice(0, 220) });
  }
  for (const el of root.querySelectorAll('sc-for')) out.scFor.push({ list: norm(el.getAttribute('list') || ''), as: el.getAttribute('as'), hint: el.getAttribute('hint-placeholder-count') });
  out.handlers = (template.match(/sc-camel-on-click|sc-on-|onclick=/g) || []).length;
  out.devLinks = [...new Set([...template.matchAll(/href="([^"{#][^"]*\.dc\.html)"/g)].map((m) => m[1]))];
  // template text nodes that are not bindings
  const walk = (n: ParsedNode) => {
    if (n.nodeType === 3) { const t = norm(n.text); if (t && !/\{\{/.test(t) && !/^[{}]*$/.test(t)) out.templateText.push(t); }
    else if (n.childNodes && !/^(script|style)$/i.test((n as ParsedElement).rawTagName || '')) n.childNodes.forEach(walk);
  };
  walk(root);
  // component script
  const sc = root.querySelectorAll('script').find((s) => /x-dc/.test(s.getAttribute('type') || ''));
  const code = sc ? sc.textContent : '';
  const lits = new Set<string>();
  for (const m of code.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\$]|\\.)*)`/g)) {
    const s = norm(unesc(m[1] ?? m[2] ?? m[3] ?? ''));
    if (looksHuman(s)) lits.add(s);
  }
  out.literals = [...lits];
  const st = code.match(/state\s*=\s*\{([^}]*)\}/) || code.match(/initialState[^{]*\{([^}]*)\}/);
  if (st) out.initialState = norm(st[1]);
  const keys: Record<string, number> = {};
  for (const m of code.matchAll(/this\.state\.(\w+)/g)) keys[m[1]] = (keys[m[1]] || 0) + 1;
  for (const m of code.matchAll(/setState\(\{\s*(\w+)\s*:/g)) keys[m[1]] = (keys[m[1]] || 0) + 1;
  out.stateKeys = keys;
  out.templateText = [...new Set(out.templateText)];
  return out;
}

// ---------------------------------------------------------------------------
// 2+3. RENDER + EXPLORE
// ---------------------------------------------------------------------------
const key = (e: Pick<ElementRecord, 'kind' | 'label' | 'loc'>) => `${e.kind}|${e.label}|${e.loc}`;

async function openDesign(ctx: BrowserContext, file: string, viewport: Viewport) {
  const page = await ctx.newPage();
  await page.setViewportSize(viewport);
  await page.addInitScript(() => {
    document.addEventListener('click', (e) => { const a = (e.target as Element).closest && (e.target as Element).closest('a'); if (a) e.preventDefault(); }, true);
    window.alert = () => {}; window.confirm = () => true; window.prompt = () => ''; window.print = () => {}; window.open = () => null;
  });
  await page.goto('file://' + path.join(DIR, file), { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelectorAll('#dc-root *').length > 8, null, { timeout: 25000 });
  await page.waitForTimeout(350);
  return page;
}

async function renderPass(page: Page) {
  return page.evaluate(collectInPage);
}

const CLICKABLE_KINDS = new Set(['button', 'clickable', 'toggle', 'tab', 'disclosure', 'menu-item', 'link', 'checkbox', 'radio']);

async function explore(ctx: BrowserContext, file: string, viewport: Viewport, base: Collected, { cap = 140 } = {}) {
  const results: Interaction[] = [];
  const baseKeys = new Map<string, number>();
  for (const e of base.elements) baseKeys.set(key(e), (baseKeys.get(key(e)) || 0) + 1);

  const targets = base.elements.filter((e) => {
    if (!e.visible || e.disabled) return false;
    if (!CLICKABLE_KINDS.has(e.kind)) return false;
    if (e.kind === 'link') { const h = e.href || ''; if (h && h !== '#' && !h.startsWith('javascript')) return false; }
    if (e.nav) return false;
    return true;
  }).slice(0, cap);

  let page = await openDesign(ctx, file, viewport);
  let dirty = false;
  const reset = async () => { await page.close(); page = await openDesign(ctx, file, viewport); await page.evaluate(collectInPage); dirty = false; };
  await page.evaluate(collectInPage);

  const click = (idx: number) => page.evaluate((i) => { const el = window.__clickables[i]; if (!el) return false; el.click(); return true; }, idx);
  const newElementsAfter = async (beforeCount: Map<string, number>) => {
    const c2 = await page.evaluate(collectInPage);
    const seen = new Map(beforeCount);
    const fresh: ElementRecord[] = [];
    for (const e of c2.elements) {
      const k = key(e);
      const n = seen.get(k) || 0;
      if (n > 0) seen.set(k, n - 1); else fresh.push(e);
    }
    return { fresh, c2 };
  };
  const summarise = (diff: SeenDiff, fresh: ElementRecord[]): Effect => ({
    overlays: diff.added.map((o) => ({ kind: o.kind, heading: o.heading, text: o.text.slice(0, 220), items: o.items.map((i) => i.label).filter(Boolean) })),
    newText: diff.newText.slice(0, 30),
    attrChanges: diff.attrChanges,
    newElements: fresh.filter((e) => e.visible).map((e) => ({ kind: e.kind, label: e.label, type: e.type, placeholder: e.placeholder, required: e.required, options: e.options, loc: e.loc, href: e.href, rowMenu: e.rowMenu, export: e.export })).slice(0, 60),
  });
  const empty = (s: Effect) => !s.overlays.length && !s.newText.length && !s.attrChanges.length && !s.newElements.length;

  for (const t of targets) {
    try {
      if (dirty) { await reset(); }
      await page.evaluate(markSeenInPage);
      const ok = await click(t.idx);
      if (!ok) continue;
      await page.waitForTimeout(90);
      const diff = await page.evaluate(diffSeenInPage);
      const { fresh } = await newElementsAfter(baseKeys);
      const eff = summarise(diff, fresh);
      const rec: Interaction & { children: ChildInteraction[] } = { trigger: { idx: t.idx, kind: t.kind, label: t.label, loc: t.loc, sub: t.sub, rowMenu: t.rowMenu }, effect: empty(eff) ? null : eff, children: [] };
      if (!empty(eff)) {
        dirty = true;
        // depth 2: items inside what just appeared
        const lvl1 = new Map(baseKeys);
        for (const e of fresh) lvl1.set(key(e), (lvl1.get(key(e)) || 0) + 1);
        const kids = fresh.filter((e) => e.visible && CLICKABLE_KINDS.has(e.kind) && !e.disabled && !(e.kind === 'link' && e.href && e.href !== '#')).slice(0, 14);
        let kidDone = 0;
        for (const k of kids) {
          if (results.length + kidDone > cap * 2) break;
          kidDone++;
          try {
            await reset();
            await click(t.idx); await page.waitForTimeout(90);
            const c1 = await page.evaluate(collectInPage);
            const kk = c1.elements.find((e) => key(e) === key(k) && e.box[0] === k.box[0] && e.box[1] === k.box[1]) || c1.elements.find((e) => key(e) === key(k));
            if (!kk) continue;
            await page.evaluate(markSeenInPage);
            await click(kk.idx); await page.waitForTimeout(90);
            const d2 = await page.evaluate(diffSeenInPage);
            const after = await page.evaluate(collectInPage);
            const seen = new Map(lvl1); const fr2: ElementRecord[] = [];
            for (const e of after.elements) { const kx = key(e); const n = seen.get(kx) || 0; if (n > 0) seen.set(kx, n - 1); else fr2.push(e); }
            const e2 = summarise(d2, fr2);
            rec.children.push({ trigger: { kind: k.kind, label: k.label, loc: k.loc }, effect: empty(e2) ? null : e2 });
          } catch (err) { rec.children.push({ trigger: { kind: k.kind, label: k.label }, error: String((err as Error).message).slice(0, 100) }); }
        }
        dirty = true;
      }
      results.push(rec);
    } catch (err) {
      results.push({ trigger: { idx: t.idx, kind: t.kind, label: t.label }, error: String((err as Error).message).slice(0, 120) });
      await reset().catch(() => {});
    }
  }
  await page.close();
  return results;
}

// ---------------------------------------------------------------------------
// driver
// ---------------------------------------------------------------------------
async function inventoryOne(browser: Browser, file: string): Promise<Screen> {
  const stem = stemOf(file);
  const tpl = unpack(file);
  const st = staticPass(tpl);
  const w = st.canvas && st.canvas[0] ? st.canvas[0] : 1440;
  const viewport = w <= 440 ? { width: 390, height: 844 } : w <= 900 ? { width: w, height: 900 } : { width: 1440, height: 900 };
  const ctx = await browser.newContext({ viewport, locale: 'fr-FR', timezoneId: 'Africa/Tunis', acceptDownloads: false });
  await ctx.addInitScript(NAME_SHIM); // tsx `__name` helper for the evaluated collectors (see lib/extract.ts)
  const page = await openDesign(ctx, file, viewport);
  const dom = await renderPass(page);
  await page.close();
  const interactions = args['no-explore'] ? [] : await explore(ctx, file, viewport, dom);
  await ctx.close();

  // merge every string we know about
  const strings = new Map<string, { s: string; src: Set<string> }>();
  const addS = (s: string, src: string) => { s = norm(s); if (!s || s.length > 400) return; const o = strings.get(s) || { s, src: new Set() }; o.src.add(src); strings.set(s, o); };
  dom.strings.forEach((x) => addS(x.s, x.src || 'dom'));
  st.templateText.forEach((s) => addS(s, 'template'));
  st.literals.forEach((s) => addS(s, 'script'));
  for (const it of interactions) {
    for (const eff of [it.effect, ...it.children!.map((c) => c.effect)]) if (eff) { eff.newText.forEach((s) => addS(s, 'state')); eff.overlays.forEach((o) => addS(o.text, 'state')); eff.newElements.forEach((e) => { addS(e.label, 'state'); if (e.placeholder) addS(e.placeholder, 'state'); }); }
  }
  const rm = ROUTE_MAP[stem] || {};
  const navItems = dom.elements.filter((e) => e.nav).map((e) => ({ label: e.label, href: e.href, phase: e.phase, badge: e.badge, nav: e.navName, current: e['aria-current'], box: e.box }));
  return {
    file, stem, role: rm.role || roleOf(stem), route: rm.route || null, query: rm.query || '', state: rm.state || null, shared: rm.shared || null,
    title: dom.title, h1: dom.h1, lang: dom.lang, dir: dom.dir, canvas: st.canvas, dataLabel: st.dataLabel,
    headings: dom.headings, nav: navItems, elements: dom.elements, tables: dom.tables, charts: dom.charts,
    regions: dom.regions, stateHits: dom.stateHits,
    interactions, static: { scIf: st.scIf, scFor: st.scFor.length, handlers: st.handlers, stateKeys: st.stateKeys, initialState: st.initialState, devLinks: st.devLinks },
    strings: [...strings.values()].map((x) => ({ s: x.s, src: [...x.src] })),
  };
}

async function pool<T, R>(items: T[], n: number, fn: (item: T, k: number) => Promise<R>): Promise<R[]> {
  const res = new Array<R>(items.length); let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { for (;;) { const k = i++; if (k >= items.length) return; res[k] = await fn(items[k], k); } }));
  return res;
}

let screens: Screen[];
fs.mkdirSync(OUT, { recursive: true });
if (args.remap) {
  // re-apply scripts/route-map.ts to an existing inventory.json (no browser needed)
  screens = JSON.parse(fs.readFileSync(path.join(OUT, 'inventory.json'), 'utf8')).screens;
  for (const s of screens) { const rm = ROUTE_MAP[s.stem] || {}; s.role = rm.role || roleOf(s.stem); s.route = rm.route || null; s.query = rm.query || ''; s.state = rm.state || null; s.shared = rm.shared || null; }
} else {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.html') && (!args.only || f.includes(args.only))).sort();
  const browser = await chromium.launch();
  const t0 = Date.now();
  screens = await pool(files, Number(args.concurrency || 4), async (f, k): Promise<Screen> => {
    try {
      const s = await inventoryOne(browser, f);
      console.log(`[${k + 1}/${files.length}] ${stemOf(f)} · ${s.elements.length} el · ${s.tables.length} tbl · ${s.charts.length} chart · ${s.interactions.length} int · ${s.strings.length} str`);
      return s;
    } catch (e) { console.error('FAIL', f, (e as Error).message); return { file: f, stem: stemOf(f), error: (e as Error).message, elements: [], tables: [], charts: [], interactions: [], strings: [], nav: [], static: { scIf: [] } }; }
  });
  await browser.close();
  console.log(`\nBrowser work done in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

// ---------------------------------------------------------------------------
// outputs
// ---------------------------------------------------------------------------
const stringIndex: Record<string, string[]> = {};
for (const s of screens) for (const x of s.strings) (stringIndex[x.s] ||= []).push(s.stem);
const inv = { generatedAt: new Date().toISOString(), designFiles: screens.length, screens, uniqueStrings: Object.keys(stringIndex).length };
fs.writeFileSync(path.join(OUT, args.only ? 'inventory.partial.json' : 'inventory.json'), JSON.stringify(inv, null, 1));

const routeLabel = (s: Screen) => (s.route ? '`' + s.route + (s.query ? '?' + s.query : '') + '`' : '—');
const kinds = (els: ElementRecord[]) => { const c: Record<string, number> = {}; for (const e of els) { const k = e.rowMenu ? 'row-menu' : e.sub || e.kind; c[k] = (c[k] || 0) + 1; } return c; };
const md: string[] = [];
md.push('# STARK — Inventaire des écrans de conception', '', `Généré par \`scripts/inventory.ts\` — ${screens.length} fichiers, ${inv.uniqueStrings} chaînes uniques.`, '',
  'Méthode : (1) passe statique du gabarit décodé (node-html-parser) pour tous les états conditionnels `sc-if` ; (2) rendu Chromium + extraction DOM ; (3) exploration par clics (profondeur 2) pour les menus, modales, panneaux latéraux, toasts et changements d’état.', '');
md.push('## Synthèse par écran', '', '| # | Fichier | Rôle | Titre | Route proposée | État | Éléments | Tables | Graphiques | Interactions | États `sc-if` | Chaînes |', '|---|---|---|---|---|---|---|---|---|---|---|---|');
screens.forEach((s, i) => md.push(`| ${i + 1} | ${s.stem} | ${s.role} | ${s.h1 || s.title || ''} | ${routeLabel(s)} | ${s.state || '—'} | ${s.elements.length} | ${s.tables.length} | ${s.charts.length} | ${s.interactions.filter((x) => x.effect).length}/${s.interactions.length} | ${s.static.scIf.length} | ${s.strings.length} |`));
md.push('', '## Totaux par rôle', '', '| Rôle | Écrans | Éléments interactifs | Tables | Graphiques | Chaînes |', '|---|---|---|---|---|---|');
for (const r of [...new Set(screens.map((s) => s.role))]) {
  const g = screens.filter((s) => s.role === r);
  md.push(`| ${r} | ${g.length} | ${g.reduce((a, s) => a + s.elements.length, 0)} | ${g.reduce((a, s) => a + s.tables.length, 0)} | ${g.reduce((a, s) => a + s.charts.length, 0)} | ${new Set(g.flatMap((s) => s.strings.map((x) => x.s))).size} |`);
}
md.push('', '## Plan de routes', '', '| Route | Rôle | Fichiers de conception (états) |', '|---|---|---|');
const byRoute: Record<string, Screen[]> = {};
for (const s of screens) (byRoute[s.route || '(non attribué)'] ||= []).push(s);
for (const [r, g] of Object.entries(byRoute).sort()) md.push(`| \`${r}\` | ${[...new Set(g.map((s) => s.role))].join(', ')} | ${g.map((s) => s.stem + (s.state ? ` → état **${s.state}**` : '')).join('<br>')} |`);

for (const s of screens) {
  md.push('', `---`, '', `## ${s.stem}`, '', `- Fichier : \`${s.file}\``, `- Rôle : **${s.role}** · Titre : ${s.h1 || s.title} · Route : ${routeLabel(s)}${s.state ? ` · État : **${s.state}**` : ''}${s.shared ? ` · Composant partagé : ${s.shared}` : ''}`, `- Canevas : ${s.canvas ? s.canvas.join('×') : '?'} · langue ${s.lang || '?'} · dir ${s.dir || '?'}`);
  if (s.error) { md.push(`- **ERREUR** : ${s.error}`); continue; }
  md.push(`- Éléments par type : ${Object.entries(kinds(s.elements)).map(([k, n]) => `${k} ${n}`).join(' · ') || '—'}`);
  const navs = s.nav.filter((n) => n.label);
  if (navs.length) {
    md.push('', '### Navigation', '', '| Zone | Entrée | Cible | Phase | Badge |', '|---|---|---|---|---|');
    for (const n of navs) md.push(`| ${n.nav || 'nav'} | ${n.label}${n.current ? ' (courant)' : ''} | ${n.href || ''} | ${n.phase || ''} | ${n.badge || ''} |`);
  }
  const groups: Record<string, ElementRecord[]> = {};
  for (const e of s.elements) { if (e.nav) continue; (groups[e.loc || '(page)'] ||= []).push(e); }
  md.push('', '### Éléments interactifs', '');
  for (const [loc, els] of Object.entries(groups)) {
    md.push(`**${loc}**`, '');
    for (const e of els) {
      const bits = [e.rowMenu ? 'menu ⋯' : e.sub || e.kind];
      if (e.type && !['select', 'textarea'].includes(e.type) && e.kind === 'input') bits.push('type=' + e.type);
      if (e.placeholder) bits.push(`placeholder « ${e.placeholder} »`);
      if (e.required) bits.push('requis');
      if (e.options) bits.push('options : ' + e.options.slice(0, 12).join(' / '));
      if (e.href && e.href !== '#') bits.push('→ ' + e.href);
      if (e.export && e.export.length) bits.push('export ' + e.export.join('/'));
      if (e['aria-haspopup'] || e['aria-expanded']) bits.push('déclencheur');
      if (e.disabled) bits.push('désactivé');
      if (e.group) bits.push(`groupe ${e.groupIndex! + 1}/${e.group}`);
      if (e.inTable) bits.push(e.inHead ? 'en-tête de table' : 'action de ligne');
      if (!e.visible) bits.push('masqué');
      md.push(`- ${e.label ? '« ' + e.label + ' »' : '(sans libellé)'} — ${bits.join(', ')}`);
    }
    md.push('');
  }
  if (s.tables.length) {
    md.push('### Tables', '');
    for (const t of s.tables) {
      md.push(`- **${t.title || 'table'}** — colonnes : ${t.columns.map((c) => c.label + (c.sortable ? ' ⇅' : '')).join(' | ')} — ${t.rowCount} lignes${t.pagination ? ' — pagination « ' + t.pagination.text + ' » ' + t.pagination.buttons.join(' ') : ''}`);
      if (t.rowActions.length) md.push(`  - actions de ligne : ${t.rowActions.map((a) => a.label + ' ×' + a.n).join(' ; ')}`);
    }
    md.push('');
  }
  if (s.charts.length) {
    md.push('### Graphiques', '');
    for (const c of s.charts) md.push(`- **${c.title || 'graphique'}** — type ${c.type} (${c.size.join('×')}) — séries : ${c.series.map((x) => x.name + ' ' + x.color).join(', ') || '—'}${c.legend.length ? ' — légende : ' + c.legend.map((l) => l.label).join(' / ') : ''}${c.aria ? ' — aria : ' + c.aria : ''}`);
    md.push('');
  }
  const revealed = s.interactions.filter((i) => i.effect);
  if (revealed.length) {
    md.push('### Interactions découvertes (clic → effet)', '');
    for (const i of revealed) {
      const ov = i.effect!.overlays.map((o) => `${o.kind}${o.heading ? ' « ' + o.heading + ' »' : ''}${o.items.length ? ' [' + o.items.slice(0, 14).join(' · ') + ']' : ''}`).join(' ; ');
      md.push(`- « ${i.trigger.label || i.trigger.kind} » (${i.trigger.loc || 'page'}) → ${ov || 'changement d’état'}${i.effect!.newText.length && !ov ? ' : ' + i.effect!.newText.slice(0, 5).join(' / ') : ''}`);
      for (const c of i.children!) if (c.effect) md.push(`  - « ${c.trigger.label} » → ${c.effect.overlays.map((o) => o.kind + (o.heading ? ' « ' + o.heading + ' »' : '') + (o.text ? ' : ' + o.text.slice(0, 90) : '')).join(' ; ') || c.effect.newText.slice(0, 4).join(' / ') || 'changement d’état'}`);
    }
    md.push('');
  }
  const inert = s.interactions.filter((i) => !i.effect && !i.error);
  if (inert.length) md.push(`Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : ${inert.map((i) => '« ' + (i.trigger.label || i.trigger.kind) + ' »').join(', ')}`, '');
  if (s.static.scIf.length) {
    md.push('### États conditionnels du gabarit (`sc-if`)', '');
    for (const c of s.static.scIf) md.push(`- \`${c.cond}\`${c.tags.length ? ' [' + c.tags.join(', ') + ']' : ''} — ${c.text.slice(0, 110)}${c.controls.length ? ' — contrôles : ' + c.controls.slice(0, 8).join(' · ') : ''}`);
    md.push('');
  }
  if (Object.keys(s.static.stateKeys!).length) md.push(`Clés d’état : ${Object.keys(s.static.stateKeys!).join(', ')}`, '');
  if (s.regions!.length) md.push('Régions ARIA : ' + s.regions!.map((r) => `${r.kind}${r.label ? ' « ' + r.label + ' »' : ''}`).join(', '), '');
  const sh = s.stateHits!.filter((h, i, a) => a.findIndex((x) => x.text === h.text) === i).slice(0, 8);
  if (sh.length) md.push('États détectés dans le texte : ' + sh.map((h) => `${h.state} « ${h.text.slice(0, 60)} »`).join(' ; '), '');
  md.push(`<details><summary>${s.strings.length} chaînes (clés i18n)</summary>`, '', s.strings.map((x) => '- ' + x.s.replace(/\|/g, '\\|')).join('\n'), '', '</details>');
}
fs.writeFileSync(path.join(OUT, args.only ? 'INVENTORY.partial.md' : 'INVENTORY.md'), md.join('\n'));
console.log(`Wrote docs/${args.only ? 'inventory.partial.json' : 'inventory.json'} and INVENTORY.md`);
