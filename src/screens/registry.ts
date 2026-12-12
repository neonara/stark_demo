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
import { screens as alarmcodes } from './alarmcodes';

const SCREENS = { ...superAdmin, ...admin, ...exploitant, ...installateur, ...technicien, ...client, ...sites, ...tickets, ...planning, ...energy, ...logs, ...bills, ...support, ...alarmcodes };

import type { RoleId } from '@/types/roles';
import { matchRoute, segs } from './route-match';
import type { RouteEntry } from './route-table';
import AccessDenied from './AccessDenied';

// RGPD: pages that show a company's data. The Super Admin gets « Accès refusé » on all of them (never a screen, never an empty copy).
export const SA_DENIED = ['energie', 'sources', 'explorateur', 'mode-expert', 'sites', 'utilisateurs', 'tickets', 'interventions', 'planning', 'factures', 'rapports', 'clients', 'equipe', 'organisation', 'validation-mes', 'controle-donnees', 'mise-en-service', 'codes-alarme', 'alarmes'];
const DENIED_ENTRY = (path: string): RouteEntry => ({ role: 'super-admin', path, family: 'super-admin', title: 'titles.accessDenied' });

export function resolve(role: RoleId, slug: string[] = []) {
  const m = matchRoute(role, slug);
  if (!m && role === 'super-admin' && SA_DENIED.includes(slug[0])) return { entry: DENIED_ENTRY(slug.join('/')), params: {}, Component: AccessDenied };
  if (!m) return null;
  return { ...m, Component: SCREENS[`${role}:${m.entry.path}` as keyof typeof SCREENS] || null }; // a key without a screen gives undefined → null
}

/** every {role, slug} pair, for generateStaticParams */
export function allStaticParams() {
  const out: { role: RoleId; slug: string[] }[] = [];
  for (const e of ROUTE_TABLE) {
    const lists = e.params ? e.params() : [{}];
    for (const p of lists) out.push({ role: e.role, slug: segs(e.path).map((s) => (s.startsWith(':') ? p[s.slice(1)] : s)) });
  }
  for (const seg of SA_DENIED) out.push({ role: 'super-admin', slug: [seg] });
  return out;
}
export const routesOf = (role: RoleId) => ROUTE_TABLE.filter((e) => e.role === role);
export { ROUTE_TABLE };
