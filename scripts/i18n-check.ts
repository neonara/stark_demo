#!/usr/bin/env node
// i18n completeness: every namespace/key present in fr must exist in en and ar (same {{variables}}),
// no empty values, and no `t('key')` literal in src/ that is missing from fr.
// Run: npx tsx scripts/i18n-check.ts   (exit 1 on any problem)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOC = path.join(ROOT, 'src/locales');
const LNGS = ['fr', 'en', 'ar'];
const PLURAL = /_(zero|one|two|few|many|other)$/;

type Flat = Record<string, unknown>;
const flat = (o: object, p = '', out: Flat = {}): Flat => {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? `${p}.${k}` : k;
    if (v && typeof v === 'object') flat(v, key, out); else out[key] = v;
  }
  return out;
};
const base = (k: string) => k.replace(PLURAL, '');
const vars = (s: unknown) => [...String(s).matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)].map((m) => m[1]).sort().join(',');

const data: Record<string, Record<string, Flat>> = {};
for (const l of LNGS) {
  data[l] = {};
  const dir = path.join(LOC, l);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.json')) data[l][f.slice(0, -5)] = flat(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
}

const problems: string[] = [];
const nss = Object.keys(data.fr).sort();
let total = 0;
for (const ns of nss) {
  const fr = data.fr[ns];
  for (const l of ['en', 'ar']) {
    const o = data[l][ns];
    if (!o) { problems.push(`${l}/${ns}.json missing`); continue; }
    const have = new Set(Object.keys(o).map(base));
    for (const k of Object.keys(fr)) {
      total++;
      if (!have.has(base(k))) { problems.push(`${l}:${ns}:${k} missing`); continue; }
      const v = o[k];
      if (v === undefined) continue; // plural form that the language does not need
      if (v === '' || v === null) problems.push(`${l}:${ns}:${k} empty`);
      else if (!(PLURAL.test(k) && l === 'ar') && vars(v) !== vars(fr[k])) problems.push(`${l}:${ns}:${k} variables differ (fr: ${vars(fr[k]) || '—'} / ${l}: ${vars(v) || '—'})`);
    }
    for (const k of Object.keys(o)) if (!(k in fr) && !Object.keys(fr).some((x) => base(x) === base(k))) problems.push(`${l}:${ns}:${k} not in fr (orphan)`);
  }
}

// literal t('ns:key') / t('key') used in source → must exist in fr (common is the fallback namespace)
const used = new Set<string>();
const walk = (d: string) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?|mjs)$/.test(e.name) && !p.includes('/locales/')) scan(p);
  }
};
function scan(file: string) {
  const src = fs.readFileSync(file, 'utf8');
  const nsDefault = [...src.matchAll(/useTranslation\(\s*(?:\[([^\]]+)\]|['"]([\w-]+)['"])/g)].flatMap((m) => (m[1] ? [...m[1].matchAll(/['"]([\w-]+)['"]/g)].map((x) => x[1]) : [m[2]]));
  const hasHook = /useTranslation\(/.test(src);
  const nsOpt = [...src.matchAll(/\bns:\s*['"]([\w-]+)['"]/g)].map((m) => m[1]);
  for (const m of src.matchAll(/\bt\(\s*['"]([\w.:-]+)['"]/g)) {
    let key = m[1], ns: string | null = null;
    if (key.includes(':')) [ns, key] = key.split(':');
    // helper files receive `t` from a component (namespace unknown) → accept any namespace
    const cands = ns ? [ns] : hasHook ? [...nsDefault, ...nsOpt, 'common'] : Object.keys(data.fr);
    const ok = cands.some((n) => data.fr[n] && Object.keys(data.fr[n]).some((k) => base(k) === key || k === key || k.startsWith(key + '.')));
    if (!ok) used.add(`${path.relative(ROOT, file)}: t('${m[1]}') not found in fr (${cands.join('|')})`);
  }
}
walk(path.join(ROOT, 'src'));
problems.push(...used);

if (problems.length) {
  console.error(`i18n-check: ${problems.length} problem(s)\n` + problems.slice(0, 400).map((p) => ' - ' + p).join('\n'));
  process.exit(1);
}
console.log(`i18n-check: OK — ${nss.length} namespaces, ${total} fr keys present in en + ar, all literal t() keys resolve`);
