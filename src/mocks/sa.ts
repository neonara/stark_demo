'use client';
// Super Admin — organisations of the platform + the actions that change them.
//   defineSlice('saOrgs')   28 organisations (the 3 core ones reuse the ids of '@/mocks/data')
//   changeOrgStatus()       ALWAYS with a reason → writes orgStatusLog + audit, and syncs the core
//                           « orgs » slice (which drives the read-only mode of the other roles)
// Client-only module (calls defineSlice).
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { NOW, NOW_ISO } from '@/lib/clock';
import { fmtDateTime } from '@/lib/format';
import dayjs from 'dayjs';
import type { OrgStatus, OrgStatusLogEntry } from '@/types/core';
import type { ChangeOrgStatusInput, ChangeOrgStatusResult, CreateOrgForm, SaActivity, SaChartPeriod, SaCollect, SaOrg, SaOrgType, SaPeriodFigure } from '@/types/sa';

export const GOVERNORATES = ['Ariana', 'Béja', 'Ben Arous', 'Bizerte', 'Gabès', 'Gafsa', 'Jendouba', 'Kairouan', 'Kasserine', 'Kébili', 'Le Kef', 'Mahdia', 'La Manouba', 'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sidi Bouzid', 'Siliana', 'Sousse', 'Tataouine', 'Tozeur', 'Tunis', 'Zaghouan'];
export const TODAY = NOW_ISO.slice(0, 10); // 2026-12-07 (Africa/Tunis)
export const addDays = (iso: string, n: number) => dayjs(iso).add(n, 'day').format('YYYY-MM-DD');
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
export const SA_ACTOR = 'Yassine Belhaj';

// [id, name, type, status, createdAt, trialEndsAt|expiredAt, adminName, sites, users, prod30, governorate, offline]
const T: [string, string, SaOrgType, OrgStatus, string, string | null, string, number, number, number | null, string, number][] = [
  ['cap-bon-energie', 'Cap Bon Énergie', 'B2B', 'trial', '2026-11-23', '2026-12-08', 'Sana Ferchichi', 7, 12, 4210.5, 'Nabeul', 1],
  ['sahel-solaire-services', 'Sahel Solaire Services', 'B2B', 'trial', '2026-11-26', '2026-12-11', 'Walid Mejri', 3, 4, 1102.8, 'Sousse', 0],
  ['bizerte-photovolt', 'Bizerte Photovolt', 'B2C', 'trial', '2026-11-27', '2026-12-12', 'Rim Chaabane', 2, 3, 640.2, 'Bizerte', 0],
  ['tozeur-sun-sarl', 'Tozeur Sun SARL', 'B2B', 'trial', '2026-11-27', '2026-12-12', 'Hédi Laabidi', 1, 2, null, 'Tozeur', 0],
  ['kairouan-pv-services', 'Kairouan PV Services', 'B2B', 'read-only', '2026-11-13', '2026-11-28', 'Nadia Ghodbane', 5, 8, 2980.0, 'Kairouan', 1],
  ['djerba-sun-install', 'Djerba Sun Install', 'B2B', 'active', '2026-03-02', null, 'Karim Ouni', 41, 57, 38412.7, 'Médenine', 2],
  ['sfax-energie-solaire', 'Sfax Énergie Solaire', 'B2C', 'active', '2026-05-14', null, 'Amel Kchaou', 18, 26, 15890.3, 'Sfax', 1],
  ['gabes-energie-verte', 'Gabès Énergie Verte', 'B2B', 'suspended', '2026-06-09', null, 'Mourad Hamdi', 6, 9, 3015.6, 'Gabès', 3],
  ['monastir-solaire-plus', 'Monastir Solaire Plus', 'B2B', 'trial', '2026-12-06', '2026-12-21', 'Salma Gharbi', 2, 3, 912.4, 'Monastir', 0],
  ['sousse-energie-durable', 'Sousse Énergie Durable', 'B2C', 'trial', '2026-12-01', '2026-12-16', 'Anouar Zouari', 1, 2, 288.9, 'Sousse', 0],
  ['nabeul-solaire-pro', 'Nabeul Solaire Pro', 'B2B', 'active', '2026-01-15', null, 'Hatem Ben Salah', 12, 19, 9120.4, 'Nabeul', 0],
  ['hammamet-eco-energie', 'Hammamet Éco Énergie', 'B2C', 'active', '2026-02-09', null, 'Ines Ayari', 9, 14, 6411.0, 'Nabeul', 0],
  ['gafsa-photovoltaique', 'Gafsa Photovoltaïque', 'B2B', 'active', '2026-03-18', null, 'Slim Jlassi', 7, 11, 5320.7, 'Gafsa', 1],
  ['medenine-soleil', 'Médenine Soleil', 'B2B', 'active', '2026-03-25', null, 'Lotfi Karray', 5, 7, 3880.1, 'Médenine', 0],
  ['tataouine-energies', 'Tataouine Énergies', 'B2B', 'active', '2026-04-02', null, 'Sarra Dridi', 3, 5, 1450.9, 'Tataouine', 0],
  ['beja-agri-solaire', 'Béja Agri Solaire', 'B2B', 'active', '2026-04-21', null, 'Faten Mnif', 11, 16, 7742.6, 'Béja', 0],
  ['jendouba-pv-services', 'Jendouba PV Services', 'B2B', 'active', '2026-05-06', null, 'Ramzi Saidi', 4, 6, 2210.3, 'Jendouba', 0],
  ['le-kef-energie-verte', 'Le Kef Énergie Verte', 'B2B', 'active', '2026-05-27', null, 'Dorra Hamrouni', 6, 9, 3560.8, 'Le Kef', 0],
  ['siliana-solar-group', 'Siliana Solar Group', 'B2B', 'active', '2026-06-15', null, 'Marwen Tlili', 2, 4, 940.5, 'Siliana', 0],
  ['zaghouan-energie', 'Zaghouan Énergie', 'B2C', 'active', '2026-06-30', null, 'Yosra Cherif', 3, 4, 1204.2, 'Zaghouan', 0],
  ['mahdia-sun-tech', 'Mahdia Sun Tech', 'B2B', 'active', '2026-07-12', null, 'Chokri Baccouche', 8, 12, 4905.7, 'Mahdia', 1],
  ['ariana-eco-habitat', 'Ariana Éco Habitat', 'B2C', 'active', '2026-07-28', null, 'Leila Ben Youssef', 4, 5, 1688.4, 'Ariana', 0],
  ['tunis-solaire-conseil', 'Tunis Solaire Conseil', 'B2B', 'active', '2026-08-10', null, 'Bilel Nasri', 14, 22, 10870.9, 'Tunis', 1],
  ['ben-arous-industrie-pv', 'Ben Arous Industrie PV', 'B2B', 'active', '2026-09-03', null, 'Kamel Rekik', 9, 13, 8230.3, 'Ben Arous', 0],
  ['sidi-bouzid-agri-pv', 'Sidi Bouzid Agri PV', 'B2B', 'active', '2026-09-24', null, 'Hanen Ouertani', 5, 8, 3105.6, 'Sidi Bouzid', 0],
  ['kebili-oasis-energie', 'Kébili Oasis Énergie', 'B2B', 'active', '2026-10-14', null, 'Mehdi Soussi', 2, 3, 760.0, 'Kébili', 0],
  ['kasserine-solaire', 'Kasserine Solaire', 'B2B', 'read-only', '2026-10-30', '2026-11-30', 'Nejib Ferjani', 14, 20, 1830.2, 'Kasserine', 0],
  ['manouba-energie-propre', 'Manouba Énergie Propre', 'B2C', 'read-only', '2026-11-17', '2026-12-02', 'Rym Haddad', 10, 15, 602.5, 'La Manouba', 0],
];

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '');
const initials = (name: string) => name.split(/\s+/).filter((w) => w.length > 1 || /[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
export const orgInitials = (name: string) => initials(name);

const CAP_BON: Partial<SaOrg> = {
  adminEmail: 's.ferchichi@capbon-energie.tn',
  taxId: '1532478/B/M/000', address: 'Rue Habib Bourguiba, Nabeul', city: 'Nabeul', phone: '+216 72 000 000', techs: 3, clients: 5, adminPending: false, commissioning: 1,
  history: [
    { id: 'h1', key: 'create', days: 15, ts: '2026-11-23T10:12:00+01:00', by: 'Yassine B. (STARK)' },
    { id: 'h2', key: 'reminder', n: 5, ts: '2026-12-03T08:00:00+01:00', by: 'system', tone: 'sun' },
    { id: 'h3', key: 'reminder', n: 1, ts: '2026-12-07T08:00:00+01:00', by: 'system', tone: 'warn' },
  ],
  notes: [{ id: 'n1', text: 'Contact obtenu au salon ENR Tunis.', by: 'Yassine B. (STARK)', ts: '2026-11-23T10:15:00+01:00' }],
  ai: 'off',
};

export const ORG_SEED: SaOrg[] = T.map(([id, name, type, status, createdAt, end, adminName, sites, users, prod30, gov, offline]): SaOrg => {
  const isCore = id === 'cap-bon-energie';
  const trialDays = status === 'trial' || status === 'read-only' ? Math.max(15, daysBetween(createdAt, end!)) : null; // trial / read-only rows always have an end date
  const base: SaOrg = {
    id, name, type, status, createdAt, adminName,
    adminEmail: `${slug(adminName).split('.').map((p, i, a) => (i === 0 ? p[0] : p)).join('.')}@exemple.tn`,
    adminPending: id === 'sahel-solaire-services',
    trialEndsAt: status === 'trial' ? end : null,
    expiredAt: status === 'read-only' ? end : null,
    trialDays,
    sites, users, prod30, gov, city: gov, offline,
    techs: Math.max(0, Math.round(users * 0.25)), clients: Math.max(0, Math.round(users * 0.42)),
    taxId: `${1000000 + ((id.length * 7919) % 900000)}/${'ABCDEFG'[id.length % 7]}/M/000`,
    address: `Avenue de la République, ${gov}`,
    phone: '+216 71 000 000',
    history: [{ id: 'h1', key: 'create', days: trialDays || 15, ts: `${createdAt}T09:30:00+01:00`, by: 'Yassine B. (STARK)' }],
    notes: [],
    ai: 'off',
    aiCalls: 0,
  };
  return isCore ? { ...base, ...CAP_BON } : base;
});
// a few orgs have the AI enabled (see saAi.js: per-org table)
for (const o of ORG_SEED) if (['djerba-sun-install', 'sfax-energie-solaire'].includes(o.id)) o.ai = 'on';
// AI calls over the last 30 days: a platform COUNT (RGPD: the Super Admin never sees what was asked or answered)
for (const o of ORG_SEED) o.aiCalls = o.ai === 'on' ? 140 + ((o.sites * 37 + o.users * 11) % 860) : 0;

// sites of the platform (dashboard « 214 sites surveillés ») – sum of org.sites
defineSlice('saOrgs', ORG_SEED);

export const CORE_STATUS: Record<OrgStatus, OrgStatus> = { trial: 'trial', active: 'active', 'read-only': 'read-only', suspended: 'suspended' };

/** days left of a trial (calendar days, Africa/Tunis); null if the org is not in trial */
export function trialLeft(o: Pick<SaOrg, 'status' | 'trialEndsAt'> | null | undefined): number | null {
  if (!o || o.status !== 'trial' || !o.trialEndsAt) return null;
  return Math.max(0, daysBetween(TODAY, o.trialEndsAt));
}

export function findOrg(orgs: SaOrg[], id: string) { return orgs.find((o) => o.id === id) || null; }

/** the status change: always with a reason. to ∈ trial|active|read-only|suspended. */
export function changeOrgStatus({ orgId, to, reason, days, informAdmin = true, actor = SA_ACTOR }: ChangeOrgStatusInput): ChangeOrgStatusResult {
  const trimmed = String(reason || '').trim();
  if (trimmed.length < 10) return { ok: false, error: 'reason' };
  const org = findOrg(read('saOrgs'), orgId);
  if (!org) return { ok: false, error: 'org' };
  const from = org.status;
  let trialEndsAt = org.trialEndsAt;
  let expiredAt = org.expiredAt;
  if (to === 'trial') {
    const base = trialEndsAt && trialEndsAt > TODAY ? trialEndsAt : TODAY;
    trialEndsAt = addDays(base, Number(days) || 0);
    expiredAt = null;
  } else if (to === 'active') {
    trialEndsAt = null;
    expiredAt = null;
  } else if (to === 'read-only') {
    expiredAt = TODAY;
    trialEndsAt = null;
  }
  update('saOrgs', (list) => list.map((o) => (o.id === orgId ? { ...o, status: to, trialEndsAt, expiredAt } : o)));
  // keep the core session slice in step: it is what makes the other roles read-only / suspended
  update('orgs', (list) => list.map((o) => (o.id === orgId ? { ...o, status: CORE_STATUS[to], trialEndsAt } : o)));
  const kind = to === 'trial' && from === 'trial' ? 'extend' : to;
  const entry: OrgStatusLogEntry = { id: `log-${(read('orgStatusLog') || []).length + 1}`, orgId, orgName: org.name, from, to, kind, reason: trimmed, days: to === 'trial' ? Number(days) || 0 : null, trialEndsAt, informAdmin, actor, at: NOW_ISO, ts: Date.now() };
  update('orgStatusLog', (list) => [entry, ...list]);
  logAudit({ actor, role: 'super-admin', action: `Changement de statut : ${from} → ${to}`, target: org.name, detail: trimmed });
  return { ok: true, entry, trialEndsAt };
}

export function resendInvitation(orgId: string) {
  const org = findOrg(read('saOrgs'), orgId);
  if (!org) return null;
  logAudit({ actor: SA_ACTOR, role: 'super-admin', action: 'Invitation renvoyée', target: org.name, detail: org.adminEmail });
  return org;
}

export function updateOrgInfo(orgId: string, patch: Partial<SaOrg>) {
  const org = findOrg(read('saOrgs'), orgId);
  update('saOrgs', (list) => list.map((o) => (o.id === orgId ? { ...o, ...patch } : o)));
  if (org) logAudit({ actor: SA_ACTOR, role: 'super-admin', action: 'Fiche organisation modifiée', target: org.name });
}

export function addOrgNote(orgId: string, text: string) {
  const note = { id: `n-${Date.now()}`, text: text.trim(), by: 'Yassine B. (STARK)', ts: NOW_ISO };
  update('saOrgs', (list) => list.map((o) => (o.id === orgId ? { ...o, notes: [...(o.notes || []), note] } : o)));
}

const slugId = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** create an organisation in trial (admin invited by e-mail). Returns the new org. */
export function createOrg(f: CreateOrgForm) {
  const list = read('saOrgs');
  let id = slugId(f.name) || 'organisation';
  if (list.some((o) => o.id === id)) id = `${id}-${list.length + 1}`;
  const days = Number(f.trialDays) || 15;
  const org: SaOrg = {
    id, name: f.name.trim(), type: f.type, status: 'trial', createdAt: TODAY, adminName: `${f.adminFirst} ${f.adminLast}`.trim(),
    adminEmail: f.adminEmail.trim(), adminPending: true, trialEndsAt: addDays(TODAY, days), expiredAt: null, trialDays: days,
    sites: 0, users: 1, prod30: null, aiCalls: 0, gov: f.gov, city: f.city || f.gov, offline: 0, techs: 0, clients: 0,
    taxId: f.taxId || '', address: f.city || f.gov, phone: f.phone, contactName: f.contactName, contactEmail: f.contactEmail,
    history: [{ id: 'h1', key: 'create', days, ts: NOW_ISO, by: 'Yassine B. (STARK)' }],
    notes: f.note ? [{ id: 'n1', text: f.note.trim(), by: 'Yassine B. (STARK)', ts: NOW_ISO }] : [],
    ai: 'off',
  };
  update('saOrgs', (l) => [...l, org]);
  logAudit({ actor: SA_ACTOR, role: 'super-admin', action: 'Organisation créée', target: org.name, detail: `Essai ${days} jours · invitation ${org.adminEmail}` });
  return org;
}

export const fmtLogAt = (iso: string, lng = 'fr') => fmtDateTime(new Date(iso), lng);
export { NOW };

// ───────────────────────── dashboard (platform-wide aggregates) ─────────────────────────
export const PERIODS: Record<number, SaPeriodFigure> = {
  7: { prod: 66874, delta: 3.1 },
  30: { prod: 286412, delta: 4.8 },
  90: { prod: 842960, delta: 6.2 },
};
export const DASH_COLLECT: SaCollect = { growatt: 'ok', pzemConnected: 631, pzemTotal: 642, calc: 'ok', last: '14:45' };
export const DASH_ACTIVITY: SaActivity[] = [
  { id: 'a1', kind: 'created', title: 'orgCreated', who: 'Tozeur Sun SARL', extra: { days: 15 }, when: { key: 'hoursAgo', n: 2 } },
  { id: 'a2', kind: 'extended', title: 'trialExtended', who: 'Sahel Solaire Services', extra: { days: 4 }, when: { key: 'hoursAgo', n: 3 } },
  { id: 'a5', kind: 'activated', title: 'orgActivated', who: 'Sfax Énergie Solaire', when: { key: 'yesterday', at: '16:20' } },
];

// deterministic generators for the charts (kWh, all organisations)
const bell = (h: number, peak: number, w: number) => Math.max(0, peak * Math.exp(-(((h - 12.6) / w) ** 2)));
export function dayCurve() {
  const out = [];
  const nowIdx = 14 * 4 + 3; // 14:45
  for (let i = 0; i <= 96; i += 1) {
    const h = i / 4;
    const x = `${String(Math.floor(h)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`;
    if (i > nowIdx) { out.push({ x, production: null, consumption: null, selfConsumption: null }); continue; }
    const prod = h < 6.2 || h > 19 ? 0 : Math.round(bell(h, 540, 3.1) * 10) / 10;
    const cons = Math.round((150 + 80 * Math.exp(-(((h - 13) / 3.6) ** 2)) + (i % 7)) * 10) / 10;
    out.push({ x, production: prod, consumption: cons, selfConsumption: Math.round(Math.min(prod, cons) * 0.97 * 10) / 10 });
  }
  return out;
}
const wiggle = (i: number, a: number) => Math.sin(i * 1.7) * a + Math.cos(i * 0.6) * a * 0.6;
export function seriesFor(period: SaChartPeriod) {
  if (period === 'jour') return { kind: 'day', rows: dayCurve() };
  if (period === 'semaine') {
    const labels = ['01/12', '02/12', '03/12', '04/12', '05/12', '06/12', '07/12'];
    return { kind: 'week', rows: labels.map((x, i) => {
      const p = i === 6 ? null : 9400 + wiggle(i, 700);
      const c = i === 6 ? null : 6800 + wiggle(i + 2, 300);
      return { x, production: p && Math.round(p), consumption: c && Math.round(c), selfConsumption: p && c && Math.round(Math.min(p, c) * 0.72) };
    }) };
  }
  if (period === 'mois') {
    return { kind: 'month', rows: Array.from({ length: 30 }, (_, i) => {
      const d = i + 8; const dd = d > 30 ? d - 30 : d; const mm = d > 30 ? '12' : '11';
      const p = 9500 + wiggle(i, 1400); const c = 6900 + wiggle(i + 3, 380);
      if (i === 29) return { x: `${String(dd).padStart(2, '0')}/${mm}`, production: null, consumption: null, selfConsumption: null };
      return { x: `${String(dd).padStart(2, '0')}/${mm}`, production: Math.round(p), consumption: Math.round(c), selfConsumption: Math.round(Math.min(p, c) * 0.74) };
    }) };
  }
  // année 2026: décembre est en cours (donnée absente = trou, jamais 0)
  const keys = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  return { kind: 'year', rows: keys.map((k, i) => {
    if (k === '12') return { x: k, production: null, consumption: null, selfConsumption: null };
    const season = 1 + 0.45 * Math.sin(((i + 1) / 12) * Math.PI * 2);
    const p = 270000 * season; const c = 205000 + wiggle(i, 9000);
    return { x: k, production: Math.round(p), consumption: Math.round(c), selfConsumption: Math.round(Math.min(p, c) * 0.7) };
  }) };
}
