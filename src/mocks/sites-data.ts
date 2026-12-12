// Pure fictitious data of the « sites » family (no store, safe to import anywhere).
// Extends the core SITES of mocks/data.js — same ids, never changed. Texts that must follow the
// language are i18n KEYS of the `sites` namespace (data.*); names, serial numbers and dates stay data.
// A missing measurement is `null` (never 0).
import type { DataQuality, SiteStatus } from '@/types/core';
import type { Assignee, SiteDevice, SiteExt } from '@/types/sites';

/** pin positions of the illustrative Cap Bon map, in % of the 900×716 drawing: [x, y] */
export const MAP_PINS: Record<string, [number, number]> = {
  'villa-hammamet': [37.91, 82.14],
  'maison-korba': [59.82, 57.43],
  'residence-nabeul-centre': [48.64, 74.86],
  'ferme-grombalia': [27.27, 54.29],
  'dar-kelibia': [81.18, 19.0],
  'atelier-menzel-temime': [71.55, 28.57],
  'kiosque-soliman': [26.36, 40.29],
};
/** where the technician stands on the Cap Bon map (the « Vous » dot) */
export const MAP_ME: [number, number] = [37.78, 78.21];

/** display order of the data-quality values */
export const QUALITY_TONE: Record<DataQuality, string> = { complete: 'ok', estimated: 'yellow', missing: 'warn' };
/** the colour of the quality label in the list (design: #168760 / #7a5a00 / #a8661a) */
export const QUALITY_COLOR: Record<DataQuality, string> = { complete: '#168760', estimated: '#7a5a00', missing: '#a8661a' };
/** pin / dot colour per site status (design) */
export const STATUS_COLOR: Record<SiteStatus, string> = { ok: '#168760', fault: '#c3454e', offline: '#71809b', commissioning: '#d78a24', disabled: '#8a96ac' };
export const STATUS_ORDER: SiteStatus[] = ['ok', 'fault', 'offline', 'commissioning'];

const dev = (name: string, sn: string, role: string, phase: number | null, installed: string): SiteDevice => ({ name, sn, role, phase, installed });

/** per-site extension. `today.cut` = time of the last measurement (null = no measurement at all) */
export const EXT: Record<string, SiteExt> = {
  'villa-hammamet': {
    quality: 'missing', since: '3 h 12', coords: [36.4002, 10.6167], gov: 'Nabeul', street: 'villa', access: 'villa', orient: ['south', 30], km: 12, min: 20,
    commissioning: { date: '14/10/2026', by: 'Med Trabelsi' }, nextMaintenance: '14/04/2027', clientAccess: true, sea: 'hammamet', seaM: 300,
    today: { cut: '11:35', totals: { prod: 19.8, auto: 6.9, inj: 12.9, steg: 4.3 } },
    devices: [dev('Growatt MOD 10KTL3-X', 'GRT3A21045', 'inverter', null, '14/10/2026'), dev('PZEM-004T', 'PZ-0192', 'meter', 1, '14/10/2026'), dev('PZEM-004T', 'PZ-0193', 'meter', 2, '14/10/2026'), dev('PZEM-004T', 'PZ-0194', 'meter', 3, '14/10/2026')],
    srcState: [['offline', 48, '07/12/2026 11:35'], ['offline', 48, '07/12/2026 11:35'], ['offline', 48, '07/12/2026 11:35'], ['late', 45, '07/12/2026 10:58']],
    gaps: [{ k: 'since', time: '11:35' }, { k: 'phase', n: 3, date: '03/12' }], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '14/10/2026', '2,4 Mo'], ['photoPanels', 'photo', '14/10/2026', '3,1 Mo'], ['photoInverter', 'photo', '14/10/2026', '1,8 Mo'], ['photoMeters', 'photo', '14/10/2026', '1,6 Mo'], ['photoAccess', 'photo', '12/10/2026', '2,0 Mo'], ['docDiagram', 'doc', '12/10/2026', '0,8 Mo'], ['docDatasheet', 'doc', '12/10/2026', '1,2 Mo'], ['docCommissioning', 'doc', '14/10/2026', '0,4 Mo'], ['docClientForm', 'doc', '10/10/2026', '0,2 Mo']],
    mes: [['requested', '08/10/2026', 'Anis Bouzid'], ['checked', '12/10/2026', 'Karim Jebali'], ['validated', '14/10/2026', 'Med Trabelsi']],
    tech: { km: 2, intervention: { time: '16:30', tone: 'warn' } },
  },
  'maison-korba': {
    quality: 'complete', since: '2 h 14', coords: [36.5762, 10.8612], gov: 'Nabeul', street: 'korba', access: 'korba', orient: ['south', 28], km: 18, min: 28,
    commissioning: { date: '02/09/2026', by: 'Med Trabelsi' }, nextMaintenance: '02/03/2027', clientAccess: true, sea: 'hammamet',
    today: { cut: '14:30', totals: { prod: 21.4, auto: 8.1, inj: 13.3, steg: 5.2 } },
    devices: [dev('Growatt MOD 10KTL3-X', 'GRT3A21046', 'inverter', null, '02/09/2026'), dev('PZEM-004T', 'PZ-0201', 'meter', 1, '02/09/2026'), dev('PZEM-004T', 'PZ-0202', 'meter', 2, '02/09/2026'), dev('PZEM-004T', 'PZ-0203', 'meter', 3, '02/09/2026')],
    srcState: [['fault', 96, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45']],
    gaps: [], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '02/09/2026', '2,6 Mo'], ['photoInverter', 'photo', '02/09/2026', '1,9 Mo'], ['photoMeters', 'photo', '02/09/2026', '1,5 Mo'], ['docDiagram', 'doc', '30/08/2026', '0,9 Mo'], ['docCommissioning', 'doc', '02/09/2026', '0,4 Mo']],
    mes: [['requested', '25/08/2026', 'Anis Bouzid'], ['checked', '30/08/2026', 'Karim Jebali'], ['validated', '02/09/2026', 'Med Trabelsi']],
    tech: { km: 18, intervention: { time: '14:30', tone: 'danger' } },
  },
  'residence-nabeul-centre': {
    quality: 'complete', since: null, coords: [36.4513, 10.7356], gov: 'Nabeul', street: 'residence', access: 'residence', orient: ['south', 25], km: 6, min: 12,
    commissioning: { date: '21/06/2026', by: 'Med Trabelsi' }, nextMaintenance: '21/12/2026', clientAccess: true, sea: 'hammamet',
    today: { cut: '14:30', totals: { prod: 58.2, auto: 31.0, inj: 27.2, steg: 14.6 } },
    devices: [dev('Huawei SUN2000-15KTL', 'HW2K15A0871', 'inverter', null, '21/06/2026'), dev('PZEM-004T', 'PZ-0301', 'meter', 1, '21/06/2026'), dev('PZEM-004T', 'PZ-0302', 'meter', 2, '21/06/2026'), dev('PZEM-004T', 'PZ-0303', 'meter', 3, '21/06/2026')],
    srcState: [['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45'], ['ok', 99, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45']],
    gaps: [], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '21/06/2026', '3,0 Mo'], ['photoPanels', 'photo', '21/06/2026', '2,8 Mo'], ['photoInverter', 'photo', '21/06/2026', '1,7 Mo'], ['docDiagram', 'doc', '18/06/2026', '1,0 Mo'], ['docDatasheet', 'doc', '18/06/2026', '1,4 Mo'], ['docCommissioning', 'doc', '21/06/2026', '0,4 Mo']],
    mes: [['requested', '10/06/2026', 'Anis Bouzid'], ['checked', '17/06/2026', 'Sami Bouaziz'], ['validated', '21/06/2026', 'Med Trabelsi']],
    tech: { km: 11, intervention: null },
  },
  'ferme-grombalia': {
    quality: 'complete', since: null, coords: [36.5995, 10.5016], gov: 'Nabeul', street: 'ferme', access: 'ferme', orient: ['southEast', 20], km: 24, min: 32,
    commissioning: { date: '12/05/2026', by: 'Med Trabelsi' }, nextMaintenance: '12/11/2026', clientAccess: false, sea: 'tunis',
    today: { cut: '14:30', totals: { prod: 30.1, auto: 12.3, inj: 17.8, steg: 7.9 } },
    devices: [dev('Growatt MOD 8KTL3-X', 'GRT3A20877', 'inverter', null, '12/05/2026'), dev('PZEM-004T', 'PZ-0401', 'meter', 1, '12/05/2026'), dev('PZEM-004T', 'PZ-0402', 'meter', 2, '12/05/2026'), dev('PZEM-004T', 'PZ-0403', 'meter', 3, '12/05/2026')],
    srcState: [['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45'], ['ok', 98, '07/12/2026 14:45']],
    gaps: [], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '12/05/2026', '2,2 Mo'], ['photoInverter', 'photo', '12/05/2026', '1,6 Mo'], ['docDiagram', 'doc', '08/05/2026', '0,7 Mo'], ['docCommissioning', 'doc', '12/05/2026', '0,4 Mo']],
    mes: [['requested', '30/04/2026', 'Anis Bouzid'], ['checked', '07/05/2026', 'Sami Bouaziz'], ['validated', '12/05/2026', 'Med Trabelsi']],
    tech: { km: 27, intervention: null },
  },
  'dar-kelibia': {
    quality: 'estimated', since: null, coords: [36.8477, 11.0939], gov: 'Nabeul', street: 'dar', access: 'dar', orient: ['south', 30], km: 62, min: 55,
    commissioning: { date: '03/04/2026', by: 'Med Trabelsi' }, nextMaintenance: '03/10/2027', clientAccess: true, sea: 'tunis',
    today: { cut: '14:30', totals: { prod: 24.6, auto: 9.4, inj: 15.2, steg: 3.1 } },
    devices: [dev('Growatt MIN 6000TL-X', 'GRT1B30512', 'inverter', null, '03/04/2026'), dev('PZEM-004T', 'PZ-0501', 'meter', null, '03/04/2026')],
    srcState: [['ok', 100, '07/12/2026 14:45'], ['ok', 93, '07/12/2026 14:45']],
    gaps: [{ k: 'day', date: '05/12' }], gapsEstimated: true,
    docs: [['photoRoof', 'photo', '03/04/2026', '2,1 Mo'], ['photoMeters', 'photo', '03/04/2026', '1,4 Mo'], ['docDiagram', 'doc', '31/03/2026', '0,6 Mo'], ['docClientForm', 'doc', '29/03/2026', '0,2 Mo']],
    mes: [['requested', '20/03/2026', 'Anis Bouzid'], ['checked', '31/03/2026', 'Karim Jebali'], ['validated', '03/04/2026', 'Med Trabelsi']],
    tech: { km: 63, intervention: null },
  },
  'atelier-menzel-temime': {
    quality: 'complete', since: null, coords: [36.7798, 10.9845], gov: 'Nabeul', street: 'atelier', access: 'atelier', orient: ['south', 25], km: 41, min: 45,
    commissioning: { date: '06/12/2026', by: 'Med Trabelsi' }, nextMaintenance: '06/06/2027', clientAccess: true, sea: 'tunis',
    today: { cut: '14:30', totals: { prod: 22.9, auto: 14.2, inj: 8.7, steg: 6.0 } },
    devices: [dev('Huawei SUN2000-6KTL', 'HW2K06B1190', 'inverter', null, '06/12/2026'), dev('PZEM-004T', 'PZ-0601', 'meter', null, '06/12/2026')],
    srcState: [['ok', 100, '07/12/2026 14:45'], ['ok', 100, '07/12/2026 14:45']],
    gaps: [], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '05/12/2026', '2,3 Mo'], ['photoInverter', 'photo', '05/12/2026', '1,7 Mo'], ['docDiagram', 'doc', '02/12/2026', '0,7 Mo'], ['docCommissioning', 'doc', '06/12/2026', '0,4 Mo']],
    mes: [['requested', '24/11/2026', 'Anis Bouzid'], ['checked', '02/12/2026', 'Sami Bouaziz'], ['validated', '06/12/2026', 'Med Trabelsi']],
    tech: { km: 52, intervention: null },
  },
  'kiosque-soliman': {
    quality: 'missing', since: null, coords: [36.6905, 10.4922], gov: 'Nabeul', street: 'kiosque', access: 'kiosque', orient: ['south', 20], km: 41, min: 42,
    commissioning: null, nextMaintenance: null, clientAccess: false, sea: 'tunis',
    today: { cut: null, totals: { prod: null, auto: null, inj: null, steg: null } },
    devices: [dev('Growatt MIN 3000TL-X', 'GRT1B31208', 'inverter', null, '04/12/2026'), dev('PZEM-004T', 'PZ-0701', 'meter', null, '04/12/2026')],
    srcState: [['pending', null, null], ['pending', null, null]],
    gaps: [{ k: 'none' }], gapsEstimated: false,
    docs: [['photoRoof', 'photo', '04/12/2026', '2,0 Mo'], ['docDiagram', 'doc', '02/12/2026', '0,6 Mo'], ['docClientForm', 'doc', '01/12/2026', '0,2 Mo']],
    mes: [['requested', '03/12/2026', 'Anis Bouzid'], ['scheduled', '09/12/2026', 'Karim Jebali']],
    tech: { km: 41, intervention: null, mes: '09/12' },
  },
};

/** defaults for a site created from the UI (no measurement yet) */
export const DEFAULT_EXT: SiteExt = {
  quality: 'missing', since: null, coords: [36.45, 10.73], gov: 'Nabeul', street: null, access: null, orient: null, km: null, min: null, commissioning: null, nextMaintenance: null,
  clientAccess: false, sea: 'hammamet', today: { cut: null, totals: { prod: null, auto: null, inj: null, steg: null } }, devices: [], srcState: [], gaps: [{ k: 'none' }], gapsEstimated: false, docs: [], mes: [], tech: { km: null, intervention: null },
};
export const extOf = (siteOrId: string | { id: string } | null | undefined): SiteExt => EXT[typeof siteOrId === 'string' ? siteOrId : siteOrId?.id as string] || DEFAULT_EXT; // no id → undefined → DEFAULT_EXT

/** people who can be assigned to a site. `id` of a person already in PEOPLE is reused */
export const EXPLOITANTS: Assignee[] = [
  { id: 'u-med', name: 'Med Trabelsi', kind: 'exploitant', fem: false, base: 0 },
  { id: 'u-ines', name: 'Ines Gharsalli', kind: 'exploitant', fem: true, base: 2 },
  { id: 'ext-sahel-maintenance', name: 'Sahel Maintenance', kind: 'subcontractor', until: '31/12/2026' },
];
export const TECHNICIANS: Assignee[] = [
  { id: 'tech-rami', name: 'Rami Jlassi', kind: 'technician', week: 3, current: true },
  { id: 'tech-sami', name: 'Sami Ben Salem', kind: 'technician', week: 1 },
  { id: 'ext-sahel-maintenance', name: 'Sahel Maintenance', kind: 'subcontractor', until: '31/12/2026' },
];
export const exploitantName = (id: string) => EXPLOITANTS.find((e) => e.id === id)?.name || '—';

// ───────────────────────── today's curve (every 30 minutes, kW) ─────────────────────────
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const NOW_MIN = 14 * 60 + 47;
const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const sun = (h: number) => (h < 6.5 || h > 18.5 ? 0 : Math.sin((Math.PI * (h - 6.5)) / 12));
const load = (h: number) => 0.35 + 0.25 * Math.sin((Math.PI * (h - 4)) / 10) ** 2 + (h > 6.5 && h < 8.5 ? 0.35 : 0) + (h > 18.5 && h < 22.5 ? 0.7 : 0);

/**
 * Points { x:'HH:MM', production, consumption } for the whole day. A point after the last measurement,
 * or in the future, is `null` — never 0. The curve is scaled so that its energy matches the day totals.
 */
export function todaySeries(siteId: string | { id: string }) {
  const e = extOf(siteId);
  const cut = e.today.cut ? toMin(e.today.cut) : null;
  const pts = [];
  for (let m = 0; m < 24 * 60; m += 30) pts.push({ x: hh(m), m, p: sun(m / 60), c: load(m / 60) });
  const present = (m: number) => cut !== null && m <= cut && m <= NOW_MIN;
  const sp = pts.filter((p) => present(p.m)).reduce((s, p) => s + p.p * 0.5, 0);
  const sc = pts.filter((p) => present(p.m)).reduce((s, p) => s + p.c * 0.5, 0);
  const { prod, auto, steg } = e.today.totals;
  const kp = prod != null && sp ? prod / sp : 0;
  const kc = auto != null && steg != null && sc ? (auto + steg) / sc : 0;
  return pts.map((p) => ({
    x: p.x,
    production: present(p.m) ? Math.round(p.p * kp * 100) / 100 : null,
    consumption: present(p.m) ? Math.round(p.c * kc * 100) / 100 : null,
  }));
}
/** the shaded « missing data » zone: from the first missing slot (after the last measurement) to the current slot */
export function missingBand(siteId: string | { id: string }) {
  const e = extOf(siteId);
  if (!e.today.cut) return null;
  const cut = toMin(e.today.cut);
  if (cut >= NOW_MIN - 30) return null; // measurement is up to date
  const first = Math.floor(cut / 30) * 30 + 30;
  const last = Math.floor(NOW_MIN / 30) * 30;
  return { x1: hh(first), x2: hh(last) };
}
