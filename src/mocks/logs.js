'use client';
// Mock data of the « logs » family: access history (login attempts) and audit log.
// The audit table also shows LIVE entries: everything written by logAudit() (slice « audit ») is merged on top.
// Pure functions + static rows live here (no slice of its own except the selected rows state kept in components).
import { useSlice } from './store';
import './core';

/** 'YYYY-MM-DDTHH:mm' (Africa/Tunis wall clock) → '07/12/2026 21:12' */
export const fmtLocal = (ts) => `${ts.slice(8, 10)}/${ts.slice(5, 7)}/${ts.slice(0, 4)} ${ts.slice(11, 16)}`;
export const dayOf = (ts) => `${ts.slice(8, 10)}/${ts.slice(5, 7)}/${ts.slice(0, 4)}`;
const MIN = 60000;
export const toMs = (ts) => Date.parse(`${ts}:00Z`);
const iso = (ms) => new Date(ms).toISOString().slice(0, 16);

// deterministic pseudo-random: the demo must look identical on every load
const lcg = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const pick = (r, list) => list[Math.floor(r() * list.length)];

/* ───────────────────────── Historique d’accès ───────────────────────── */
// dev: [browser|'@app', os] — '@app' is translated (« Application »).
// result: success | failed | blocked | refused

const SA_DESIGN = [
  { ts: '2026-12-07T21:12', name: 'Sana Ferchichi', email: 's.ferchichi@capbon-energie.tn', role: 'admin', org: 'Cap Bon Énergie', result: 'success', ip: '197.15.42.10', dev: ['Chrome', 'Windows'], loc: 'Nabeul' },
  { ts: '2026-12-07T20:58', name: null, email: 'k.ouni@djerbasun.tn', role: 'admin', org: 'Djerba Sun Install', result: 'failed', repeated: true, ip: '41.226.11.7', dev: ['Firefox', 'Linux'], loc: 'Tunis' },
  { ts: '2026-12-07T20:57', name: null, email: 'k.ouni@djerbasun.tn', role: 'admin', org: 'Djerba Sun Install', result: 'blocked', ip: '41.226.11.7', dev: ['Firefox', 'Linux'], loc: 'Tunis' },
  { ts: '2026-12-07T18:02', name: 'Med Trabelsi', email: 'm.trabelsi@capbon-energie.tn', role: 'exploitant', org: 'Cap Bon Énergie', result: 'success', ip: '197.15.40.3', dev: ['Chrome', 'Android'], loc: 'Nabeul' },
  { ts: '2026-12-07T09:02', name: 'Mourad Hamdi', email: 'm.hamdi@gev.tn', role: 'admin', org: 'Gabès Énergie Verte', result: 'refused', ip: '196.203.5.2', dev: ['Safari', 'iOS'], loc: 'Gabès' },
  { ts: '2026-12-07T08:05', name: 'Karim Jebali', email: 'k.jebali@exemple.tn', role: 'technicien', org: 'Cap Bon Énergie', result: 'success', ip: '41.229.8.14', dev: ['Chrome', 'Android'], loc: 'Korba' },
];
const SA_POOL = [
  ['Sana Ferchichi', 's.ferchichi@capbon-energie.tn', 'admin', 'Cap Bon Énergie', 'Nabeul', '197.15.42.'],
  ['Med Trabelsi', 'm.trabelsi@capbon-energie.tn', 'exploitant', 'Cap Bon Énergie', 'Nabeul', '197.15.40.'],
  ['Anis Bouzid', 'a.bouzid@capbon-energie.tn', 'installateur', 'Cap Bon Énergie', 'Hammamet', '197.14.12.'],
  ['Karim Jebali', 'k.jebali@exemple.tn', 'technicien', 'Cap Bon Énergie', 'Korba', '41.229.8.'],
  ['Sami Bouaziz', 's.bouaziz@exemple.tn', 'technicien', 'Cap Bon Énergie', 'Nabeul', '41.229.9.'],
  ['Kamel Ouni', 'k.ouni@djerbasun.tn', 'admin', 'Djerba Sun Install', 'Tunis', '41.226.11.'],
  ['Hela Mansour', 'h.mansour@djerbasun.tn', 'exploitant', 'Djerba Sun Install', 'Djerba', '41.62.20.'],
  ['Ines Gharsalli', 'i.gharsalli@sahel-solaire.tn', 'exploitant', 'Sahel Solaire Services', 'Sousse', '196.203.7.'],
  ['Walid Tlili', 'w.tlili@sahel-solaire.tn', 'technicien', 'Sahel Solaire Services', 'Monastir', '196.203.8.'],
  ['Mourad Hamdi', 'm.hamdi@gev.tn', 'admin', 'Gabès Énergie Verte', 'Gabès', '196.203.5.'],
];
const BROWSERS = [['Chrome', 'Windows'], ['Chrome', 'Android'], ['Firefox', 'Linux'], ['Safari', 'iOS'], ['Safari', 'macOS'], ['Edge', 'Windows']];

function genSaAccess(n) {
  const r = lcg(11); const out = [];
  let ms = toMs('2026-12-06T20:40');
  for (let i = 0; i < n; i++) {
    ms -= (25 + Math.floor(r() * 330)) * MIN;
    const [name, email, role, org, loc, ipp] = pick(r, SA_POOL);
    const roll = r();
    const result = roll < 0.8 ? 'success' : roll < 0.92 ? 'failed' : roll < 0.97 ? 'blocked' : 'refused';
    out.push({ ts: iso(ms), name: result === 'failed' && r() < 0.5 ? null : name, email, role, org, result, repeated: result === 'failed' && r() < 0.3, ip: ipp + (1 + Math.floor(r() * 250)), dev: pick(r, BROWSERS), loc });
  }
  return out;
}
export const ACCESS_SA = [...SA_DESIGN, ...genSaAccess(46)].map((x, i) => ({ id: `as-${i + 1}`, ...x }));

const ADMIN_DESIGN = [
  { ts: '2026-12-08T08:41', name: 'Sana Ferchichi', email: 's.ferchichi@exemple.tn', role: 'admin', dev: ['Chrome', 'Windows'], ip: '196.203.•••.12', result: 'success' },
  { ts: '2026-12-08T07:58', name: 'Rami Jlassi', email: 'r.jlassi@exemple.tn', role: 'technicien', dev: ['@app', 'Android'], ip: '41.226.•••.87', result: 'success' },
  { ts: '2026-12-07T22:13', name: null, email: 'k.ayed@exemple.tn', role: null, dev: ['Firefox', 'Linux'], ip: '102.157.•••.4', result: 'failed' },
  { ts: '2026-12-07T22:12', name: null, email: 'k.ayed@exemple.tn', role: null, dev: ['Firefox', 'Linux'], ip: '102.157.•••.4', result: 'failed' },
  { ts: '2026-12-07T22:12', name: null, email: 'k.ayed@exemple.tn', role: null, dev: ['Firefox', 'Linux'], ip: '102.157.•••.4', result: 'blocked' },
  { ts: '2026-12-07T18:05', name: 'Med Trabelsi', email: 'm.trabelsi@exemple.tn', role: 'exploitant', dev: ['Safari', 'macOS'], ip: '196.203.•••.40', result: 'success' },
  { ts: '2026-12-07T09:30', name: 'Anis Bouzid', email: 'a.bouzid@exemple.tn', role: 'installateur', dev: ['Chrome', 'Android'], ip: '197.14.•••.221', result: 'success' },
  { ts: '2026-12-06T19:47', name: 'Famille Gharbi', email: 'gharbi@exemple.tn', role: 'client', dev: ['@app', 'iOS'], ip: '41.62.•••.9', result: 'success', clientOnly: true },
];
const ADMIN_POOL = [
  ['Sana Ferchichi', 's.ferchichi@exemple.tn', 'admin', '196.203.•••.', true],
  ['Rami Jlassi', 'r.jlassi@exemple.tn', 'technicien', '41.226.•••.', true],
  ['Karim Jebali', 'k.jebali@exemple.tn', 'technicien', '41.229.•••.', true],
  ['Sami Bouaziz', 's.bouaziz@exemple.tn', 'technicien', '41.229.•••.', true],
  ['Med Trabelsi', 'm.trabelsi@exemple.tn', 'exploitant', '196.203.•••.', true],
  ['Anis Bouzid', 'a.bouzid@exemple.tn', 'installateur', '197.14.•••.', true],
  ['Famille Gharbi', 'gharbi@exemple.tn', 'client', '41.62.•••.', false],
  ['Famille Mabrouk', 'mabrouk.h@exemple.tn', 'client', '41.62.•••.', false],
];
function genAdminAccess(n) {
  const r = lcg(23); const out = [];
  let ms = toMs('2026-12-01T08:10');
  for (let i = 0; i < n; i++) {
    ms -= (60 + Math.floor(r() * 1000)) * MIN;
    const [name, email, role, ipp, team] = pick(r, ADMIN_POOL);
    const roll = r();
    const result = roll < 0.88 ? 'success' : roll < 0.97 ? 'failed' : 'blocked';
    out.push({ ts: iso(ms), name: result === 'failed' && r() < 0.4 ? null : name, email, role: result === 'failed' && !name ? role : role, dev: pick(r, BROWSERS).map((v, k) => (k === 0 && r() < 0.25 ? '@app' : v)), ip: ipp + (1 + Math.floor(r() * 250)), result, clientOnly: !team });
  }
  return out;
}
export const ACCESS_ADMIN = [...ADMIN_DESIGN, ...genAdminAccess(34)].map((x, i) => ({ id: `aa-${i + 1}`, ...x }));
/** the Exploitant sees his team only (technicians, installers, himself, unknown attempts) — never admins or clients */
export const ACCESS_EXPLOITANT = ACCESS_ADMIN.filter((x) => !x.clientOnly && x.role !== 'admin');

export const ACCESS_KPIS_SA = { ok: 486, failed: 37, blocked: 2, refused: 5, refusedOrg: 'Gabès Énergie Verte' };

/* ───────────────────────── Journal d’audit ───────────────────────── */
// Super Admin view. action = key under logs:audit.act ; reason = key under logs:audit.reasons (or null)
const SAD = [
  { ts: '2026-12-07T21:20', author: 'Yassine B.', authorKind: 'sa', org: 'Cap Bon Énergie', cat: 'organisation', action: 'extendTrial', obj: 'Cap Bon Énergie', reason: 'awaitingPo', ip: '197.15.1.4', sentence: 'extend', before: [{ k: 'endTrial', date: '08/12/2026' }, { k: 'statusTrial' }], after: [{ k: 'endTrial', date: '12/12/2026' }, { k: 'statusTrial' }], req: 'req-7f3a21' },
  { ts: '2026-12-07T19:40', author: 'Yassine B.', authorKind: 'sa', org: 'Cap Bon Énergie', cat: 'source', action: 'verifySource', obj: 'PZ-0194', reason: null, ip: '197.15.1.4', sentence: 'verify', req: 'req-7f3a1c' },
  { ts: '2026-12-07T16:12', author: 'Sana Ferchichi', authorKind: 'admin', org: 'Cap Bon Énergie', cat: 'user', action: 'invited', obj: 'Karim Jebali', reason: null, ip: '197.15.42.10', sentence: 'invite', req: 'req-7f39d8' },
  { ts: '2026-12-07T11:35', author: null, authorKind: 'system', org: 'Cap Bon Énergie', cat: 'data', action: 'lossDetected', obj: 'Villa Hammamet', reason: null, ip: null, sentence: 'loss', req: null },
  { ts: '2026-12-02T10:05', author: 'Amira K.', authorKind: 'sa', org: 'Gabès Énergie Verte', cat: 'organisation', action: 'suspended', obj: 'Gabès Énergie Verte', reason: 'orgRequest', ip: '197.15.1.9', sentence: 'suspend', before: [{ k: 'statusActive' }], after: [{ k: 'statusSuspended' }], req: 'req-7d1e40' },
  { ts: '2026-11-28T00:00', author: null, authorKind: 'system', org: 'Kairouan PV Services', cat: 'organisation', action: 'readOnly', obj: 'Kairouan PV Services', reason: 'trialEnded', ip: null, sentence: 'readonly', before: [{ k: 'statusTrial' }], after: [{ k: 'statusReadOnly' }], req: null },
];
function genSaAudit() {
  const out = [];
  const T = [
    ['2026-11-26T15:20', 'Yassine B.', 'sa', 'Djerba Sun Install', 'organisation', 'activated', 'Djerba Sun Install', 'customerCall', 'readonly'],
    ['2026-11-24T09:48', 'Amira K.', 'sa', 'Sahel Solaire Services', 'organisation', 'extendTrial', 'Sahel Solaire Services', 'awaitingPo', 'extend'],
    ['2026-11-21T17:02', 'Sana Ferchichi', 'admin', 'Cap Bon Énergie', 'user', 'invited', 'Sami Bouaziz', null, 'invite'],
    ['2026-11-19T11:15', null, 'system', 'Djerba Sun Install', 'data', 'lossDetected', 'Villa Djerba', null, 'loss'],
    ['2026-11-17T08:30', 'Yassine B.', 'sa', 'Cap Bon Énergie', 'source', 'verifySource', 'PZ-0188', null, 'verify'],
    ['2026-11-14T14:12', 'Amira K.', 'sa', 'Gabès Énergie Verte', 'organisation', 'reactivated', 'Gabès Énergie Verte', 'orgRequest', 'readonly'],
    ['2026-11-12T10:44', 'Med Trabelsi', 'exploitant', 'Cap Bon Énergie', 'user', 'invited', 'Rami Jlassi', null, 'invite'],
    ['2026-11-09T16:05', null, 'system', 'Sahel Solaire Services', 'data', 'lossDetected', 'Hôtel Sousse Palm', null, 'loss'],
    ['2026-11-06T09:20', 'Yassine B.', 'sa', 'Djerba Sun Install', 'source', 'verifySource', 'PZ-0171', null, 'verify'],
    ['2026-11-04T13:37', 'Amira K.', 'sa', 'Kairouan PV Services', 'organisation', 'extendTrial', 'Kairouan PV Services', 'awaitingPo', 'extend'],
  ];
  T.forEach((x, i) => out.push({ ts: x[0], author: x[1], authorKind: x[2], org: x[3], cat: x[4], action: x[5], obj: x[6], reason: x[7], ip: x[2] === 'system' ? null : `197.15.1.${10 + i}`, sentence: x[8], req: x[2] === 'system' ? null : `req-${(0x7a0000 + i * 4097).toString(16)}` }));
  return out;
}
export const AUDIT_SA = [...SAD, ...genSaAudit()].map((x, i) => ({ id: `sa-${i + 1}`, ...x }));
export const AUDIT_SA_DESIGN_COUNT = SAD.length;

// Admin client view. type = key under logs:audit.type ; objKind = logs:audit.obj ; detail = { k:'change', label, from, to } | { k:'text', key, ... }
const AD = [
  { ts: '2026-12-08T08:52', user: 'Sana Ferchichi', type: 'modification', objKind: 'site', objName: 'Dar Kélibia', detail: { k: 'change', label: 'power', from: '5 kWc', to: '6 kWc' } },
  { ts: '2026-12-07T16:20', user: 'Med Trabelsi', type: 'affectation', objKind: 'ticket', objName: 'TK-2026-1043', detail: { k: 'change', label: 'technician', from: '—', to: 'Rami Jlassi' } },
  { ts: '2026-12-07T15:02', user: 'Sana Ferchichi', type: 'invitation', objKind: 'user', objName: null, detail: { k: 'text', key: 'inviteSent', email: 'k.ayed@exemple.tn', roleKey: 'technicien' } },
  { ts: '2026-12-06T11:15', user: 'Med Trabelsi', type: 'validation', objKind: 'mes', objName: 'Atelier Menzel Temime', detail: { k: 'text', key: 'commissioned' } },
  { ts: '2026-12-05T10:41', user: 'Sana Ferchichi', type: 'parametre', objKind: 'ai', objName: null, detail: { k: 'change', label: 'installers', from: '@enabled', to: '@disabled' } },
  { ts: '2026-12-04T17:30', user: '@stark', type: 'statut', objKind: 'organisation', objName: null, detail: { k: 'change', label: 'trialEnd', from: '04/12', to: '08/12' } },
  { ts: '2026-12-03T09:12', user: 'Anis Bouzid', type: 'creation', objKind: 'site', objName: 'Kiosque Soliman', detail: { k: 'text', key: 'siteCreated' } },
  { ts: '2026-12-01T06:00', user: '@system', type: 'automatique', objKind: 'reports', objName: null, detail: { k: 'text', key: 'monthlyReport' } },
  // older than 30 days (visible with 90 days / 12 months)
  { ts: '2026-11-05T14:25', user: 'Med Trabelsi', type: 'validation', objKind: 'mes', objName: 'Ferme Grombalia', detail: { k: 'text', key: 'commissioned' } },
  { ts: '2026-11-03T10:10', user: 'Sana Ferchichi', type: 'modification', objKind: 'site', objName: 'Maison Korba', detail: { k: 'change', label: 'power', from: '8 kWc', to: '10 kWc' } },
  { ts: '2026-10-29T16:40', user: 'Anis Bouzid', type: 'creation', objKind: 'site', objName: 'Atelier Menzel Temime', detail: { k: 'text', key: 'siteCreated' } },
  { ts: '2026-10-22T09:03', user: 'Sana Ferchichi', type: 'invitation', objKind: 'user', objName: null, detail: { k: 'text', key: 'inviteSent', email: 'r.jlassi@exemple.tn', roleKey: 'technicien' } },
  { ts: '2026-10-15T11:55', user: 'Med Trabelsi', type: 'affectation', objKind: 'ticket', objName: 'TK-2026-0987', detail: { k: 'change', label: 'technician', from: '—', to: 'Karim Jebali' } },
  { ts: '2026-10-08T08:30', user: '@system', type: 'automatique', objKind: 'reports', objName: null, detail: { k: 'text', key: 'monthlyReport' } },
];
export const AUDIT_ADMIN = AD.map((x, i) => ({ id: `ad-${i + 1}`, ...x }));
export const AUDIT_ADMIN_DESIGN_COUNT = 8;

/* ───────── live entries (logAudit → slice « audit ») merged with the design rows ───────── */
/** « 07/12/2026 14:47 » (fmtDateTime of NOW) → 'YYYY-MM-DDTHH:mm' */
export function atToTs(at) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})/.exec(at || '');
  return m ? `${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}` : '2026-12-07T14:47';
}
/** normalised live entry: { id, ts, sortKey, actor, role, action, target, detail, live:true, type } */
export function liveEntries(audit) {
  return (audit || []).map((e, i, arr) => {
    const raw = String(e.action || '');
    const type = raw.startsWith('#') ? raw.slice(1) : /^export/i.test(raw) ? 'export' : 'autre';
    return { id: `live-${e.id}`, live: true, ts: atToTs(e.at), sortKey: `9${String(arr.length - i).padStart(6, '0')}`, actor: e.actor, role: e.role, type, actionText: raw.startsWith('#') ? '' : raw, target: e.target, detail: e.detail || '' };
  });
}
/** the audit slice, merged: hook for the screens */
export function useLiveAudit() {
  const [audit] = useSlice('audit');
  return liveEntries(audit);
}

/* ───────── period windows ───────── */
const WINDOW_MS = { h24: 24 * 60 * MIN, d7: 7 * 24 * 60 * MIN, d30: 30 * 24 * 60 * MIN, d90: 90 * 24 * 60 * MIN, y1: 365 * 24 * 60 * MIN };
/** keeps rows within `period` before the newest row (the demo data is frozen around 07–08/12/2026) */
export function inPeriod(ts, period, refTs) {
  if (!period || !WINDOW_MS[period]) return true;
  return toMs(refTs) - toMs(ts) <= WINDOW_MS[period];
}
