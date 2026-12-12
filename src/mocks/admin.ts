'use client';
// Mock data of the « admin » family: organisation users, AI settings, dashboard figures.
// Registers its slices when imported (import '@/mocks/admin').
import { defineSlice } from './store';
import type { AdminDash, AiConversation, AiStats, OrgDetails, OrgUser } from '@/types/admin';
import type { RoleId } from '@/types/roles';
import type { DailySeriesRow, SeriesRow } from '@/types/energy';

/* ───────── Utilisateurs (Admin client › Utilisateurs) ───────── */
// role: admin | exploitant | installateur | technicien | client · status: active | invited | disabled
// attachedId: who this user is attached to (null for the Admin client)
export const ORG_USERS: OrgUser[] = [
  { id: 'ou-sana', name: 'Sana Ferchichi', email: 's.ferchichi@capbon-energie.tn', role: 'admin', attachedId: null, status: 'active', lastLogin: 'now' },
  { id: 'ou-med', name: 'Med Trabelsi', email: 'm.trabelsi@capbon-energie.tn', role: 'exploitant', attachedId: 'ou-sana', status: 'active', lastLogin: '07/12 09:12' },
  { id: 'ou-anis', name: 'Anis Bouzid', email: 'a.bouzid@capbon-energie.tn', role: 'installateur', attachedId: 'ou-med', status: 'active', lastLogin: '06/12 17:40' },
  { id: 'ou-leila', name: 'Leila Hammami', email: 'l.hammami@capbon-energie.tn', role: 'installateur', attachedId: 'ou-med', status: 'invited', lastLogin: null },
  { id: 'ou-karim', name: 'Karim Jebali', email: 'k.jebali@exemple.tn', role: 'technicien', attachedId: 'ou-med', status: 'active', lastLogin: '07/12 08:05' },
  { id: 'ou-nizar', name: 'Nizar Belhaj', email: 'n.belhaj@exemple.tn', role: 'technicien', attachedId: 'ou-med', status: 'disabled', lastLogin: '12/11 15:22' },
  { id: 'ou-gharbi', name: 'Famille Gharbi', email: 'gharbi.f@exemple.tn', role: 'client', attachedId: 'ou-anis', status: 'active', lastLogin: '05/12 20:31' },
  { id: 'ou-mabrouk', name: 'Famille Mabrouk', email: 'mabrouk.h@exemple.tn', role: 'client', attachedId: 'ou-anis', status: 'active', lastLogin: '07/12 13:02' },
  { id: 'ou-sami', name: 'Sami Bouaziz', email: 's.bouaziz@exemple.tn', role: 'technicien', attachedId: 'ou-med', status: 'active', lastLogin: '07/12 07:48' },
  { id: 'ou-rania', name: 'Rania Toumi', email: 'r.toumi@exemple.tn', role: 'client', attachedId: 'ou-anis', status: 'active', lastLogin: '07/12 12:10' },
  { id: 'ou-ennour', name: 'Syndic Ennour', email: 'syndic.ennour@exemple.tn', role: 'client', attachedId: 'ou-anis', status: 'active', lastLogin: '04/12 18:22' },
  { id: 'ou-ammar', name: 'Ferme Ben Ammar', email: 'ferme.benammar@exemple.tn', role: 'client', attachedId: 'ou-anis', status: 'active', lastLogin: '03/12 09:41' },
];
defineSlice('orgUsers', ORG_USERS);

/** technicians known to work for another company: inviting them shows the « already works elsewhere » notice */
export const TECHNICIANS_ELSEWHERE: string[] = ['k.jebali@exemple.tn', 'h.mansour@exemple.tn', 'w.tlili@exemple.tn'];

/** who can a new user of a given role be attached to (roles of the people listed) */
export const ATTACH_ROLES: Partial<Record<RoleId, RoleId[]>> = { exploitant: ['admin'], installateur: ['exploitant'], technicien: ['exploitant'], client: ['installateur'] };

/* ───────── IA de mon organisation ───────── */
defineSlice('aiSettings', { enabled: true, roles: { admin: true, exploitant: true, technicien: true, installateur: false, client: true }, lang: 'fr' });
export const AI_STATS: AiStats = { questions: 214, users: 9, handed: 11, handedPct: 5, refusedClients: 3, totalClients: 26 };
export const AI_CONVERSATIONS: AiConversation[] = [
  { id: 'c1', user: 'Sana Ferchichi', at: '07/12 13:12', q: 'c1q', a: 'c1a', handed: false },
  { id: 'c2', user: 'Med Trabelsi', at: '07/12 11:40', q: 'c2q', a: 'c2a', handed: false },
  { id: 'c3', user: 'Anis Bouzid', at: '06/12 17:05', q: 'c3q', a: 'c3a', handed: true },
  { id: 'c4', user: 'Karim Jebali', at: '06/12 09:31', q: 'c4q', a: 'c4a', handed: false },
];

/* ───────── Tableau de bord entreprise ───────── */
export const DASH: AdminDash = {
  kpis: [
    { key: 'prod', color: '#3f65ae', value: 211.0, trend: '▲', pct: 6.4, sub: { k: 'atTime', time: '14:47' }, spark: [28.0, 16.8, 20.5, 9.3, 14.5, 4.0, 4.8], icon: 'M13 2 3 14h9l-1 8 10-12h-9z' },
    { key: 'auto', color: '#168760', value: 84.6, trend: '▲', pct: 2.1, sub: { k: 'autoRate', pct: '40,1' }, spark: [24.6, 17.7, 28.0, 7.4, 14.3, 4.0, 8.8], icon: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5' },
    { key: 'inj', color: '#7f64c5', value: 126.4, trend: '▲', pct: 9.3, sub: { k: 'surplus' }, spark: [28.0, 18.9, 20.7, 11.6, 14.4, 6.2, 4.0], icon: 'M12 20V5M6 11l6-6 6 6' },
    { key: 'steg', color: '#c3454e', value: 54.6, trend: '▼', pct: 3.9, sub: { k: 'coverRate', pct: '60,8' }, spark: [4.0, 10.5, 7.2, 17.0, 20.2, 26.7, 28.0], icon: 'M12 4v15M6 13l6 6 6-6' },
  ],
  coverPct: 60.8,
  alerts: [
    { key: 'missing', tone: ['#fff5e6', '#d78a24', '#8a5414'], badge: 'attention', siteId: 'villa-hammamet' },
    { key: 'critical', tone: ['#fff0f1', '#c3454e', '#9c2f38'], badge: 'criticalBadge', siteId: 'maison-korba' },
    { key: 'commissioning', tone: ['#edf3ff', '#3f65ae', '#315493'], badge: 'info', siteId: 'kiosque-soliman' },
  ],
  siteIds: ['residence-nabeul-centre', 'maison-korba', 'ferme-grombalia'],
  sitePos: ['80% 30%', '40% 60%', '100% 80%'],
  quality: 96.4,
  sitesCount: 7,
};

// kWh per quarter hour (all sites) from 00:00 to 14:45 — design curve; after « now » = missing (gap, never 0)
const PROD = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.27,0.77,1.4,2.13,2.93,3.8,4.68,5.59,6.49,7.38,8.22,9.03,9.76,10.43,11.01,11.5,11.89,12.17,12.35,12.4,12.35,12.17,11.89,11.5,11.01,10.43,9.76,9.03,8.22,7.38,6.49];
const CONS = [2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.37,2.54,2.71,2.88,3.03,3.2,3.35,3.5,3.65,3.78,3.91,4.04,4.15,4.27,4.36,4.45,4.53,4.6,4.66,4.71,4.75,4.78,7.19,7.2,7.19,7.18,7.15,7.11,7.06,4.6,4.53,4.45,4.36,4.27,4.15];
const AUTO = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.27,0.77,1.4,2.13,2.93,3.78,3.91,4.04,4.15,4.27,4.36,4.45,4.53,4.6,4.66,4.71,4.75,4.78,7.19,7.2,7.19,7.18,7.15,7.11,7.06,4.6,4.53,4.45,4.36,4.27,4.15];
const hh = (i: number) => `${String(Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`;
export const DAY_NOW_INDEX = 59; // 14:45

/** day curve: 96 quarter hours, null after 14:45 */
export function daySeries(): SeriesRow[] {
  return Array.from({ length: 96 }, (_, i) => ({ x: hh(i), production: i < 60 ? PROD[i] : null, consumption: i < 60 ? CONS[i] : null, selfConsumption: i < 60 ? AUTO[i] : null }));
}

// deterministic pseudo-random (no Math.random: the demo must look the same every time)
const rnd = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const D = (day: number, month: number) => `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
function dailyRows(n: number, endDate = new Date(Date.UTC(2026, 11, 7))): DailySeriesRow[] {
  const r = rnd(42);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(endDate.getTime() - (n - 1 - i) * 86400000);
    const prod = 150 + 120 * r(); const cons = 170 + 40 * r(); const self = Math.min(prod, cons) * (0.45 + 0.2 * r());
    const today = i === n - 1;
    return { iso: d.toISOString().slice(0, 10), x: D(d.getUTCDate(), d.getUTCMonth() + 1), production: today ? 211 : +prod.toFixed(1), consumption: today ? 139.2 : +cons.toFixed(1), selfConsumption: today ? 84.6 : +self.toFixed(1) };
  });
}
export const DAILY_90 = dailyRows(90);
export function weekSeries(): SeriesRow[] { return DAILY_90.slice(-7); }
export function monthSeries(): SeriesRow[] { return DAILY_90.slice(-30); }
export function yearSeries(): SeriesRow[] {
  const r = rnd(7); const M = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const f = [0.5, 0.6, 0.78, 0.9, 1.05, 1.18, 1.25, 1.2, 1.0, 0.8, 0.58, 0.5];
  return M.map((m, i) => { const p = 6200 * f[i] * (0.95 + 0.1 * r()); const c = 4400 + 500 * r(); return { x: `${m}/26`, production: +p.toFixed(0), consumption: +c.toFixed(0), selfConsumption: +(Math.min(p, c) * 0.55).toFixed(0) }; });
}
export function rangeSeries(fromIso: string, toIso: string): SeriesRow[] {
  return DAILY_90.filter((d) => d.iso >= fromIso && d.iso <= toIso);
}
export const DAILY_RANGE_MIN = DAILY_90[0].iso;
export const DAILY_RANGE_MAX = DAILY_90[DAILY_90.length - 1].iso;

/* ───────── Mon organisation ───────── */
export const ORG_DETAILS: OrgDetails = {
  legalName: 'Cap Bon Énergie SARL · B2B', taxId: '1532478/B/M/000', trialFrom: '2026-11-23', trialTo: '2026-12-08', trialDays: 15, sites: 7, users: 12,
};

/* ───────── Langues et RTL (aperçu arabe) ───────── */
export const RTL_PREVIEW_BARS: [number, number][] = [[71, 49], [77, 47], [75, 49], [53, 51], [73, 47], [76, 48], [70, 46]];
