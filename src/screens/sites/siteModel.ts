// Shared helpers of the « sites » family: list rows, links, labels. No React here.
import { EXT, extOf, exploitantName } from '@/mocks/sites-data';
import type { Site, SitePhase, SiteStatus } from '@/types/core';
import type { RoleId } from '@/types/roles';
import type { SiteExt } from '@/types/sites';

export const STATUSES: SiteStatus[] = ['ok', 'fault', 'offline', 'commissioning'];
export const PHASES: SitePhase[] = ['Monophasé', 'Triphasé']; // values of the data; shown through i18n (phase.*)
export const phaseKey = (p: string) => (p === 'Triphasé' ? 'three' : 'single');

export const siteHref = (role: RoleId, id: string, query = '') => `/v2/${role}/sites/${id}${query}`;
export const roleHref = (role: RoleId, path: string, query = '') => `/v2/${role}/${path}${query}`;

/** a core site + its extension, as the list / map / fiche use it */
export type SiteRow = Site & { exploitant: string; ext: SiteExt };

/** a core site + its extension, as the list / map / fiche use it */
export function rowOf(site: Site): SiteRow {
  const e = extOf(site);
  return { ...site, quality: EXT[site.id]?.quality || site.quality || 'missing', exploitant: exploitantName(site.exploitantId), ext: e };
}
export const rowsOf = (sites: Site[]) => sites.map(rowOf);

/** production of the day: number or null (never 0 for a missing value) */
export const prodOf = (r: Pick<Site, 'prod'>) => (typeof r.prod === 'number' ? r.prod : null);

/** filters of the sites list ('all' = no filter on that field) */
export type SiteFilters = { q?: string; status?: string; client?: string; phase?: string; exploitant?: string };
export function filterRows(rows: SiteRow[], { q = '', status = 'all', client = 'all', phase = 'all', exploitant = 'all' }: SiteFilters) {
  const s = q.trim().toLowerCase();
  return rows.filter((r) => (
    (status === 'all' || r.status === status)
    && (client === 'all' || r.client === client)
    && (phase === 'all' || r.phase === phase)
    && (exploitant === 'all' || r.exploitantId === exploitant)
    && (!s || [r.name, r.city, r.client].some((x) => String(x).toLowerCase().includes(s)))
  ));
}
