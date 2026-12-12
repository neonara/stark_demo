// Route matching without importing any screen (safe for the client shell).
import type { RoleId } from '@/types/roles';
import { ROUTE_TABLE } from './route-table';
import type { RouteEntry } from './route-table';

const segs = (p: string): string[] => (p ? p.split('/') : []);
function match(entry: RouteEntry, slug: string[]): Record<string, string> | null {
  const want = segs(entry.path);
  if (want.length !== slug.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(':')) params[want[i].slice(1)] = decodeURIComponent(slug[i]);
    else if (want[i] !== slug[i]) return null;
  }
  return params;
}
export function matchRoute(role: RoleId, slug: string[] = []): { entry: RouteEntry; params: Record<string, string> } | null {
  for (const entry of ROUTE_TABLE) {
    if (entry.role !== role) continue;
    const params = match(entry, slug);
    if (params) {
      if (entry.params && !entry.params().some((p) => Object.entries(params).every(([k, v]) => p[k] === v))) return null;
      return { entry, params };
    }
  }
  return null;
}
/** pathname → { entry, params } for a role (used by the header for the title / state menu) */
export function matchPath(role: RoleId, pathname: string) {
  const base = `/v2/${role}`;
  const rest = pathname.startsWith(base) ? pathname.slice(base.length).replace(/^\/|\/$/g, '') : '';
  return matchRoute(role, rest ? rest.split('/') : []);
}
export { segs };
