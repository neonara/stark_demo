#!/usr/bin/env node
// RGPD guard: the Super Admin (STARK staff) may only see organisation records, platform counts and STEG tariffs.
// This check fails the build if a Super Admin screen reads anything else, and verifies the shared pages he can reach.
//   npx tsx scripts/rgpd-check.ts
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const problems: string[] = [];

// 1. Super Admin screens: allowed mock modules and store slices
const ALLOWED_MOCKS = new Set([
  "sa",
  "saAi",
  "saRef",
  "saOrgIds",
  "store",
  "audit",
]); // organisations, platform counts/AI config, STEG tariffs
const ALLOWED_SLICES = new Set([
  "saOrgs",
  "orgStatusLog",
  "saAi",
  "saSubs",
  "saTariffs",
  "prefs",
]);
const FORBIDDEN_WORDS =
  /\b(usersOf|coreSitesOf|SOURCE_SITES|saSources|saOrgDetail|saCodes|energy-data|energy-explorer|mocks\/(sites|tickets|bills|client|technicien|exploitant|installateur|planning|alarmCodes))\b/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
for (const file of walk(join(ROOT, "src/screens/super-admin")).filter((f) =>
  /\.(tsx?|jsx?|mjs)$/.test(f),
)) {
  const src = readFileSync(file, "utf8");
  const rel = relative(ROOT, file);
  for (const m of src.matchAll(/from\s+['"]@\/mocks\/([\w-]+)['"]/g))
    if (!ALLOWED_MOCKS.has(m[1]))
      problems.push(
        `${rel}: import of mocks/${m[1]} (not an organisation / platform-count / tariff module)`,
      );
  for (const m of src.matchAll(
    /\b(?:useSlice|read|update|defineSlice)\(\s*['"]([\w-]+)['"]/g,
  ))
    if (!ALLOWED_SLICES.has(m[1]))
      problems.push(`${rel}: reads slice « ${m[1]} »`);
  if (FORBIDDEN_WORDS.test(src))
    problems.push(
      `${rel}: references company data (${src.match(FORBIDDEN_WORDS)![0]})`,
    );
  if (/useRoleCtx\(\)\.perimeter|ctx\.perimeter/.test(src))
    problems.push(`${rel}: uses the site perimeter`);
}

// The checks below match source text: accept ' or " (Prettier may switch quotes), and fail
// loudly when an anchor is not found instead of silently checking nothing.
const Q = `['"]`;
function sliceBetween(text: string, file: string, from: RegExp, to: RegExp): string {
  const a = text.search(from);
  const b = a < 0 ? -1 : a + text.slice(a).search(to);
  if (a < 0 || b < a) {
    problems.push(`${file}: rgpd-check anchor not found (${from} … ${to}), update the check`);
    return "";
  }
  return text.slice(a, b);
}

// 2. Super Admin must not have company routes or menu items
const roles = readFileSync(join(ROOT, "src/config/roles.ts"), "utf8");
const sa = sliceBetween(
  roles,
  "config/roles.ts",
  new RegExp(`${Q}super-admin${Q}\\s*:\\s*\\{`),
  /\badmin\s*:\s*\{/,
);
for (const k of [
  "energie",
  "sources",
  "explorateur",
  "factures",
  "codes-alarme",
  "sites",
  "utilisateurs",
  "tickets",
])
  if (new RegExp(`${Q}${k}${Q}`).test(sa))
    problems.push(`config/roles.ts: Super Admin menu contains « ${k} »`);
const table = readFileSync(join(ROOT, "src/screens/route-table.ts"), "utf8");
const SA_ROUTE = new RegExp(`R\\(\\s*${Q}super-admin${Q}\\s*,\\s*${Q}([^'"]*)${Q}`, "g");
const saRoutes = [...table.matchAll(SA_ROUTE)].map((m) => m[1]);
if (!saRoutes.length)
  problems.push("route-table.ts: rgpd-check found no Super Admin route, update the check");
for (const path of saRoutes) {
  if (
    /^(energie|sources|explorateur|mode-expert|factures|codes-alarme|sites|utilisateurs|tickets|interventions|planning|rapports|clients)/.test(
      path,
    )
  )
    problems.push(
      `route-table.ts: Super Admin route « ${path} » shows company data`,
    );
}
const reg = readFileSync(join(ROOT, "src/screens/registry.ts"), "utf8");
if (!/SA_DENIED/.test(reg) || !/AccessDenied/.test(reg))
  problems.push(
    "registry.ts: « Accès refusé » guard for company pages is missing",
  );

// 3. Shared pages the Super Admin reaches: logs only list STARK staff
const logs = readFileSync(join(ROOT, "src/mocks/logs.ts"), "utf8");
if (
  !new RegExp(
    `AUDIT_SA\\b[^=]*=[\\s\\S]*?\\.filter\\(\\s*\\(?\\s*x\\b[^)]*\\)?\\s*=>\\s*x\\.authorKind\\s*===\\s*${Q}sa${Q}`,
  ).test(logs)
)
  problems.push(
    "mocks/logs.ts: AUDIT_SA must be filtered to STARK staff (authorKind === 'sa')",
  );
const acc = sliceBetween(
  logs,
  "mocks/logs.ts",
  /const SA_DESIGN/,
  /export const ACCESS_SA/,
);
if (new RegExp(`role:\\s*${Q}(admin|exploitant|installateur|technicien|client)${Q}`).test(acc))
  problems.push(
    "mocks/logs.ts: the Super Admin access history lists users of an organisation",
  );
const support = readFileSync(join(ROOT, "src/mocks/support.ts"), "utf8");
if (!new RegExp(`toL2\\s*=\\s*role\\s*===\\s*${Q}admin${Q}\\s*&&\\s*!!escalate`).test(support))
  problems.push(
    "mocks/support.ts: level-2 support must only receive what an Admin client escalates",
  );

if (problems.length) {
  console.error(
    `rgpd-check: ${problems.length} problem(s)\n - ${problems.join("\n - ")}`,
  );
  process.exit(1);
}
console.log(
  "rgpd-check: OK — the Super Admin only reaches organisation records, platform counts and STEG tariffs",
);
