// (role, slug[]) → screen. Unknown role/slug → null → the page calls notFound() (real 404).
import { ROUTE_TABLE } from './route-table';
import { screens as superAdmin } from './super-admin';
import { screens as admin } from './admin';
import { screens as exploitant } from './exploitant';
import { screens as installateur } from './installateur';
import { screens as technicien } from './technicien';
import { screens as client } from './client';
import { screens as sites } from './sites';
import { screens as tickets } from './tickets';
import { screens as planning } from './planning';
import { screens as energy } from './energy';
import { screens as logs } from './logs';
import { screens as bills } from './bills';
import { screens as support } from './support';

const SCREENS = { ...superAdmin, ...admin, ...exploitant, ...installateur, ...technicien, ...client, ...sites, ...tickets, ...planning, ...energy, ...logs, ...bills, ...support };

import { matchRoute, segs } from './route-match';

export function resolve(role, slug = []) {
  const m = matchRoute(role, slug);
  if (!m) return null;
  return { ...m, Component: SCREENS[`${role}:${m.entry.path}`] || null };
}

/** every {role, slug} pair, for generateStaticParams */
export function allStaticParams() {
  const out = [];
  for (const e of ROUTE_TABLE) {
    const lists = e.params ? e.params() : [{}];
    for (const p of lists) out.push({ role: e.role, slug: segs(e.path).map((s) => (s.startsWith(':') ? p[s.slice(1)] : s)) });
  }
  return out;
}
export const routesOf = (role) => ROUTE_TABLE.filter((e) => e.role === role);
export { ROUTE_TABLE };
