'use client';
// Estimated STEG bills (P2): estimates per client site + REPORT history (versions).
// Fictitious data only. Shared by the Admin / Exploitant / Super Admin « Factures à valider » page
// and the Client « Ma facture STEG » screens, so a validation made by one role is seen by the others.
//   estimates[].status : 'provisional' | 'validated' | 'compared'
//   reports[].status   : 'pending' | 'validated' | 'rejected' | 'replaced' | 'todo'
// The REPORT that enters an estimate's credit is the VALIDATED REPORT of the previous billing period
// (see reportUsed()); a pending / rejected one never counts.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { NOW_ISO } from '@/lib/clock';
import type { AddReportInput, BillActor, BillEstimate, BillReport, FirstTimeBill, ReportGroup } from '@/types/bills';
import type { RoleId } from '@/types/roles';

/** The bills screens are « frozen » on the day of the last calculation (design: calculé le 08/12/2026). */
export const BILL_DAY = '2026-12-08';
const T = (day: string, time = '07:00') => `${day}T${time}:00+01:00`;
const CB = 'Cap Bon Énergie';

const seedEstimates: BillEstimate[] = [
  { id: 'ham-11', siteId: 'villa-hammamet', client: 'Famille Gharbi', site: 'Villa Hammamet', city: 'Hammamet', org: CB, start: '2026-11-01', end: '2026-12-31', imp: 268, inj: 160, rep0: 92, complete: false, measured: 33, total: 37, gapFrom: '2026-12-03', gapTo: '2026-12-07', status: 'provisional', at: T('2026-12-08') },
  { id: 'kel-11', siteId: 'dar-kelibia', client: 'Rania Toumi', site: 'Dar Kélibia', city: 'Kélibia', org: CB, start: '2026-11-01', end: '2026-12-31', imp: 236, inj: 151, rep0: 58, complete: true, status: 'provisional', at: T('2026-12-08') },
  { id: 'nab-11', siteId: 'residence-nabeul-centre', client: 'Syndic Ennour', site: 'Résidence Nabeul Centre', city: 'Nabeul', org: CB, start: '2026-11-01', end: '2026-12-31', imp: 640, inj: 288, rep0: 0, complete: true, status: 'provisional', at: T('2026-12-08') },
  { id: 'ham-09', siteId: 'villa-hammamet', client: 'Famille Gharbi', site: 'Villa Hammamet', city: 'Hammamet', org: CB, start: '2026-09-01', end: '2026-10-31', imp: 742, inj: 466, rep0: 140, complete: true, status: 'validated', by: 'Sana Ferchichi', byAt: T('2026-11-03', '11:05'), at: T('2026-11-01') },
  { id: 'kel-09', siteId: 'dar-kelibia', client: 'Rania Toumi', site: 'Dar Kélibia', city: 'Kélibia', org: CB, start: '2026-09-01', end: '2026-10-31', imp: 598, inj: 351, rep0: 95, complete: false, measured: 58, total: 61, gapFrom: '2026-09-14', gapTo: '2026-09-16', status: 'provisional', at: T('2026-11-01') },
  { id: 'nab-09', siteId: 'residence-nabeul-centre', client: 'Syndic Ennour', site: 'Résidence Nabeul Centre', city: 'Nabeul', org: CB, start: '2026-09-01', end: '2026-10-31', imp: 1820, inj: 905, rep0: 210, complete: true, status: 'provisional', rejection: { by: 'Sana Ferchichi', at: T('2026-11-04', '10:00'), reason: 'REPORT de septembre à confirmer avec le syndic.' }, at: T('2026-11-01') },
  { id: 'kel-07', siteId: 'dar-kelibia', client: 'Rania Toumi', site: 'Dar Kélibia', city: 'Kélibia', org: CB, start: '2026-07-01', end: '2026-08-31', imp: 690, inj: 405, rep0: 102, complete: true, status: 'validated', by: 'Med Trabelsi', byAt: T('2026-09-02', '10:15'), at: T('2026-09-01') },
  { id: 'kel-05', siteId: 'dar-kelibia', client: 'Rania Toumi', site: 'Dar Kélibia', city: 'Kélibia', org: CB, start: '2026-05-01', end: '2026-06-30', imp: 520, inj: 310, rep0: 64, complete: true, status: 'compared', by: 'Med Trabelsi', byAt: T('2026-07-02', '09:40'), real: 28.41, proof: 'facture-steg-mai-juin.jpg', at: T('2026-07-01') },
  { id: 'kai-09', siteId: 'atelier-kairouan-sud', client: 'Atelier Sud', site: 'Atelier Kairouan Sud', city: 'Kairouan', org: 'Kairouan PV Services', start: '2026-09-01', end: '2026-10-31', imp: 980, inj: 402, rep0: 35, complete: false, measured: 49, total: 61, gapFrom: '2026-10-20', gapTo: '2026-10-31', status: 'provisional', at: T('2026-11-01') },
  { id: 'sfx-09', siteId: 'centre-commercial-sfax-nord', client: 'Société Sfax Nord', site: 'Centre commercial Sfax Nord', city: 'Sfax', org: 'Djerba Sun Install', start: '2026-09-01', end: '2026-10-31', imp: 3150, inj: 1210, rep0: 0, complete: true, status: 'provisional', at: T('2026-11-01') },
];

const R = (o: Partial<BillReport> & Pick<BillReport, 'id' | 'siteId' | 'billStart' | 'billEnd' | 'version' | 'status' | 'kwh' | 'enteredBy' | 'at'>): BillReport => ({ proof: null, invoiceNo: null, issuedAt: null, note: null, noteShort: null, reason: null, replacedAt: null, validatedAt: null, rejection: null, sessionNew: false, ...o });
const seedReports: BillReport[] = [
  // Dar Kélibia — bill 01/09 → 31/10/2026
  R({ id: 'rep-kel-0910-2', siteId: 'dar-kelibia', billStart: '2026-09-01', billEnd: '2026-10-31', version: 2, status: 'pending', kwh: 61, enteredBy: { kind: 'client', name: 'Rania Toumi' }, at: T('2026-12-08', '20:31'), proof: 'facture-sept-oct.pdf' }),
  R({ id: 'rep-kel-0910-1', siteId: 'dar-kelibia', billStart: '2026-09-01', billEnd: '2026-10-31', version: 1, status: 'validated', kwh: 58, enteredBy: { kind: 'client', name: 'Rania Toumi' }, at: T('2026-11-11', '09:12'), proof: 'facture-sept-oct.pdf', invoiceNo: 'EX-1026-41502', issuedAt: '2026-11-10' }),
  R({ id: 'rep-kel-0708-1', siteId: 'dar-kelibia', billStart: '2026-07-01', billEnd: '2026-08-31', version: 1, status: 'validated', kwh: 95, enteredBy: { kind: 'exploitant', name: 'Med Trabelsi' }, at: T('2026-09-15', '10:00'), note: 'Cliente sans accès internet ce mois-là : facture lue au téléphone.', noteShort: 'Cliente sans accès internet ce mois-là' }),
  R({ id: 'rep-kel-0506-2', siteId: 'dar-kelibia', billStart: '2026-05-01', billEnd: '2026-06-30', version: 2, status: 'validated', kwh: 102, enteredBy: { kind: 'client', name: 'Rania Toumi' }, at: T('2026-07-14', '09:00'), reason: 'Erreur de saisie corrigée' }),
  R({ id: 'rep-kel-0506-1', siteId: 'dar-kelibia', billStart: '2026-05-01', billEnd: '2026-06-30', version: 1, status: 'replaced', replacedByVersion: 2, kwh: 120, enteredBy: { kind: 'client', name: 'Rania Toumi' }, at: T('2026-07-12', '18:20'), replacedAt: T('2026-07-14', '09:00') }),
  // Villa Hammamet
  R({ id: 'rep-ham-0910-1', siteId: 'villa-hammamet', billStart: '2026-09-01', billEnd: '2026-10-31', version: 1, status: 'validated', kwh: 92, enteredBy: { kind: 'client', name: 'Famille Gharbi' }, at: T('2026-11-09', '17:40') }),
  R({ id: 'rep-ham-0708-1', siteId: 'villa-hammamet', billStart: '2026-07-01', billEnd: '2026-08-31', version: 1, status: 'validated', kwh: 140, enteredBy: { kind: 'client', name: 'Famille Gharbi' }, at: T('2026-09-07', '12:10') }),
  // Résidence Nabeul Centre
  R({ id: 'rep-nab-0708-1', siteId: 'residence-nabeul-centre', billStart: '2026-07-01', billEnd: '2026-08-31', version: 1, status: 'validated', kwh: 210, enteredBy: { kind: 'client', name: 'Syndic Ennour' }, at: T('2026-09-06', '15:30') }),
  R({ id: 'rep-nab-0910-0', siteId: 'residence-nabeul-centre', billStart: '2026-09-01', billEnd: '2026-10-31', version: null, status: 'todo', kwh: null, enteredBy: null, at: null }),
];

defineSlice('bills', { estimates: seedEstimates, reports: seedReports });

/* ───────────── helpers (pure) ───────────── */
const addDay = (iso: string) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

/** the VALIDATED REPORT (kWh) that is counted in the credit of an estimate: the one written on the previous bill of the site */
export function reportUsed(row: Pick<BillEstimate, 'siteId' | 'start' | 'rep0'>, reports: BillReport[]): number {
  const prev = reports.filter((r) => r.siteId === row.siteId && r.billEnd && addDay(r.billEnd) === row.start);
  if (!prev.length) return row.rep0 ?? 0;
  const ok = prev.filter((r) => r.status === 'validated').sort((a, b) => b.version! - a.version!)[0]; // a validated REPORT always has a version and kWh (only « todo » has null)
  return ok ? ok.kwh! : 0; // no validated REPORT → nothing in the credit (never a guess)
}
/** latest validated version first, then others — grouped by bill period, as the client sees them */
export function groupReports(reports: BillReport[], siteId: string): ReportGroup[] {
  const mine = reports.filter((r) => r.siteId === siteId);
  const groups: ReportGroup[] = [];
  for (const r of mine) {
    let g = groups.find((x) => x.billStart === r.billStart);
    if (!g) { g = { billStart: r.billStart, billEnd: r.billEnd, items: [] }; groups.push(g); }
    g.items.push(r);
  }
  return groups;
}
export const pendingReport = (reports: BillReport[], siteId: string) => reports.find((r) => r.siteId === siteId && r.status === 'pending');

/* ───────────── actions (write to the store + audit) ───────────── */
const nowIso = () => NOW_ISO;
const audit = (actor: string, role: RoleId, action: string, target: string, detail = '') => logAudit({ actor, role, action, target, detail });

export function validateEstimate(id: string, who: BillActor) {
  const row = read('bills').estimates.find((e) => e.id === id);
  if (!row || row.status !== 'provisional' || !row.complete) return false; // an incomplete estimate can never be validated
  update('bills', (s) => ({ ...s, estimates: s.estimates.map((e) => (e.id === id ? { ...e, status: 'validated', by: who.name, byAt: nowIso(), self: true, rejection: null } : e)) }));
  audit(who.name, who.role, 'Validation d’une estimation', `${row.client} · ${row.site}`, `${row.start} → ${row.end}`);
  return true;
}
export function rejectEstimate(id: string, reason: string, who: BillActor) {
  const row = read('bills').estimates.find((e) => e.id === id);
  if (!row || row.status !== 'provisional') return false;
  update('bills', (s) => ({ ...s, estimates: s.estimates.map((e) => (e.id === id ? { ...e, rejection: { by: who.name, at: nowIso(), reason, self: true } } : e)) }));
  audit(who.name, who.role, 'Rejet d’une estimation', `${row.client} · ${row.site}`, reason);
  return true;
}
export function validateReport(id: string, who: BillActor) {
  const rec = read('bills').reports.find((r) => r.id === id);
  if (!rec || rec.status !== 'pending') return null;
  update('bills', (s) => ({
    ...s,
    reports: s.reports.map((r) => {
      if (r.id === id) return { ...r, status: 'validated', validatedAt: nowIso(), validatedBy: who.name, justNow: true };
      if (r.siteId === rec.siteId && r.billStart === rec.billStart && r.status === 'validated') return { ...r, status: 'replaced', replacedAt: nowIso(), replacedByVersion: rec.version! }; // rec is pending: it has a version
      return r;
    }),
  }));
  audit(who.name, who.role, 'Validation d’un REPORT', `${rec.siteId}`, `${rec.kwh} kWh · version ${rec.version}`);
  return rec;
}
export function rejectReport(id: string, reason: string, who: BillActor) {
  const rec = read('bills').reports.find((r) => r.id === id);
  if (!rec || rec.status !== 'pending') return null;
  update('bills', (s) => ({ ...s, reports: s.reports.map((r) => (r.id === id ? { ...r, status: 'rejected', rejection: { by: who.name, at: nowIso(), reason } } : r)) }));
  audit(who.name, who.role, 'Refus d’un REPORT', `${rec.siteId}`, reason);
  return rec;
}
/** client or exploitant adds a REPORT: a client entry waits for validation, an exploitant entry is validated at once */
export function addReport({ siteId, billStart, billEnd, kwh, invoiceNo = null, issuedAt = null, proof = null, kind, name, note = null, role }: AddReportInput) {
  const existing = read('bills').reports.filter((r) => r.siteId === siteId && r.billStart === billStart && r.version);
  const version = existing.reduce((m, r) => Math.max(m, r.version!), 0) + 1; // existing keeps only reports with a version
  const prevValidated = existing.find((r) => r.status === 'validated');
  const rec = R({
    id: `rep-${siteId}-${Date.now()}`, siteId, billStart, billEnd, version, kwh, invoiceNo, issuedAt, proof, note, noteShort: note,
    enteredBy: { kind, name }, at: nowIso(), sessionNew: true,
    status: kind === 'exploitant' ? 'validated' : 'pending',
  });
  update('bills', (s) => ({
    ...s,
    reports: [rec, ...s.reports.filter((r) => !(r.status === 'todo' && r.siteId === siteId && r.billStart === billStart))].map((r) => (kind === 'exploitant' && prevValidated && r.id === prevValidated.id ? { ...r, status: 'replaced', replacedAt: nowIso(), replacedByVersion: version } : r)),
  }));
  audit(name, role, kind === 'exploitant' ? 'Saisie d’un REPORT pour le client' : 'Ajout d’un REPORT', siteId, `${kwh} kWh · version ${version}`);
  return rec;
}
/** client records the real STEG invoice amount to compare it with the estimate */
export function saveRealInvoice(id: string, amount: number, proof: string | null | undefined, who: BillActor) {
  const row = read('bills').estimates.find((e) => e.id === id);
  if (!row || !row.complete) return false;
  update('bills', (s) => ({ ...s, estimates: s.estimates.map((e) => (e.id === id ? { ...e, status: 'compared', real: amount, proof: proof || null, by: who.name, byAt: nowIso() } : e)) }));
  audit(who.name, who.role, 'Facture réelle saisie', `${row.client} · ${row.site}`, `${amount} DT`);
  return true;
}
export const TODAY_ISO = NOW_ISO;

/** « première fois » (client without any estimate yet) — Client ?etat=vide */
export const FIRST_TIME: FirstTimeBill = { site: 'Maison Sidi Bou Saïd', inService: '2026-12-05', periodStart: '2026-12-01', periodEnd: '2027-01-31', measuredDays: 3, totalDays: 62 };
