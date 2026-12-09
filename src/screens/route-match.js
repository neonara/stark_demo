// Route matching without importing any screen (safe for the client shell).
import { ROUTE_TABLE } from './route-table';

const segs = (p) => (p ? p.split('/') : []);
function match(entry, slug) {
  const want = segs(entry.path);
  if (want.length !== slug.length) return null;
  const params = {};
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(':')) params[want[i].slice(1)] = decodeURIComponent(slug[i]);
    else if (want[i] !== slug[i]) return null;
  }
  return params;
}
export function matchRoute(role, slug = []) {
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
export function matchPath(role, pathname) {
  const base = `/v2/${role}`;
  const rest = pathname.startsWith(base) ? pathname.slice(base.length).replace(/^\/|\/$/g, '') : '';
  return matchRoute(role, rest ? rest.split('/') : []);
}
export { segs };
