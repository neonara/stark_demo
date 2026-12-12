#!/usr/bin/env node
// RGPD guard: the Super Admin (STARK staff) may only see organisation records, platform counts and STEG tariffs.
// This check fails the build if a Super Admin screen reads anything else, and verifies the shared pages he can reach.
//   node scripts/rgpd-check.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const problems = [];

// 1. Super Admin screens: allowed mock modules and store slices
const ALLOWED_MOCKS = new Set(['sa', 'saAi', 'saRef', 'saOrgIds', 'store', 'audit']); // organisations, platform counts/AI config, STEG tariffs
const ALLOWED_SLICES = new Set(['saOrgs', 'orgStatusLog', 'saAi', 'saSubs', 'saTariffs', 'prefs']);
const FORBIDDEN_WORDS = /\b(usersOf|coreSitesOf|SOURCE_SITES|saSources|saOrgDetail|saCodes|energy-data|energy-explorer|mocks\/(sites|tickets|bills|client|technicien|exploitant|installateur|planning|alarmCodes))\b/;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
}
for (const file of walk(join(ROOT, 'src/screens/super-admin')).filter((f) => /\.(jsx?|mjs)$/.test(f))) {
  const src = readFileSync(file, 'utf8');
  const rel = relative(ROOT, file);
  for (const m of src.matchAll(/from\s+['"]@\/mocks\/([\w-]+)['"]/g)) if (!ALLOWED_MOCKS.has(m[1])) problems.push(`${rel}: import of mocks/${m[1]} (not an organisation / platform-count / tariff module)`);
  for (const m of src.matchAll(/\b(?:useSlice|read|update|defineSlice)\(\s*['"]([\w-]+)['"]/g)) if (!ALLOWED_SLICES.has(m[1])) problems.push(`${rel}: reads slice « ${m[1]} »`);
  if (FORBIDDEN_WORDS.test(src)) problems.push(`${rel}: references company data (${src.match(FORBIDDEN_WORDS)[0]})`);
  if (/useRoleCtx\(\)\.perimeter|ctx\.perimeter/.test(src)) problems.push(`${rel}: uses the site perimeter`);
}

// 2. Super Admin must not have company routes or menu items
const roles = readFileSync(join(ROOT, 'src/config/roles.js'), 'utf8');
const sa = roles.slice(roles.indexOf("'super-admin': {"), roles.indexOf('admin: {'));
for (const k of ['energie', 'sources', 'explorateur', 'factures', 'codes-alarme', 'sites', 'utilisateurs', 'tickets']) if (sa.includes(`'${k}'`)) problems.push(`config/roles.js: Super Admin menu contains « ${k} »`);
const table = readFileSync(join(ROOT, 'src/screens/route-table.js'), 'utf8');
for (const l of table.split('\n').filter((l) => l.includes("R('super-admin'"))) {
  const path = l.match(/R\('super-admin',\s*'([^']*)'/)?.[1] || '';
  if (/^(energie|sources|explorateur|mode-expert|factures|codes-alarme|sites|utilisateurs|tickets|interventions|planning|rapports|clients)/.test(path)) problems.push(`route-table.js: Super Admin route « ${path} » shows company data`);
}
const reg = readFileSync(join(ROOT, 'src/screens/registry.js'), 'utf8');
if (!/SA_DENIED/.test(reg) || !/AccessDenied/.test(reg)) problems.push('registry.js: « Accès refusé » guard for company pages is missing');

// 3. Shared pages the Super Admin reaches: logs only list STARK staff
const logs = readFileSync(join(ROOT, 'src/mocks/logs.js'), 'utf8');
if (!/AUDIT_SA = .*\.filter\(\(x\) => x\.authorKind === 'sa'/.test(logs)) problems.push("mocks/logs.js: AUDIT_SA must be filtered to STARK staff (authorKind === 'sa')");
const acc = logs.slice(logs.indexOf('const SA_DESIGN'), logs.indexOf('export const ACCESS_SA'));
if (/role: '(admin|exploitant|installateur|technicien|client)'/.test(acc)) problems.push('mocks/logs.js: the Super Admin access history lists users of an organisation');
const support = readFileSync(join(ROOT, 'src/mocks/support.js'), 'utf8');
if (!/toL2 = role === 'admin' && !!escalate/.test(support)) problems.push('mocks/support.js: level-2 support must only receive what an Admin client escalates');

if (problems.length) { console.error(`rgpd-check: ${problems.length} problem(s)\n - ${problems.join('\n - ')}`); process.exit(1); }
console.log('rgpd-check: OK — the Super Admin only reaches organisation records, platform counts and STEG tariffs');
