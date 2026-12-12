// Shared helpers of the « sites » family: list rows, links, labels. No React here.
import { EXT, extOf, exploitantName } from '@/mocks/sites-data';

export const STATUSES = ['ok', 'fault', 'offline', 'commissioning'];
export const PHASES = ['Monophasé', 'Triphasé']; // values of the data; shown through i18n (phase.*)
export const phaseKey = (p) => (p === 'Triphasé' ? 'three' : 'single');

export const siteHref = (role, id, query = '') => `/v2/${role}/sites/${id}${query}`;
export const roleHref = (role, path, query = '') => `/v2/${role}/${path}${query}`;

/** a core site + its extension, as the list / map / fiche use it */
export function rowOf(site) {
  const e = extOf(site);
  return { ...site, quality: EXT[site.id]?.quality || site.quality || 'missing', exploitant: exploitantName(site.exploitantId), ext: e };
}
export const rowsOf = (sites) => sites.map(rowOf);

/** production of the day: number or null (never 0 for a missing value) */
export const prodOf = (r) => (typeof r.prod === 'number' ? r.prod : null);

export function filterRows(rows, { q = '', status = 'all', client = 'all', phase = 'all', exploitant = 'all' }) {
  const s = q.trim().toLowerCase();
  return rows.filter((r) => (
    (status === 'all' || r.status === status)
    && (client === 'all' || r.client === client)
    && (phase === 'all' || r.phase === phase)
    && (exploitant === 'all' || r.exploitantId === exploitant)
    && (!s || [r.name, r.city, r.client].some((x) => String(x).toLowerCase().includes(s)))
  ));
}
