'use client';
// Codes alarme — manufacturer alarm codes that belong to an ORGANISATION (not to the platform).
// Mirrors the backend model: { id, orgId, brand, alarmType, manufacturerCode, severity, description, createdAt }.
// Managed by the Admin client and the Installateur; the Exploitant reads them. The Super Admin never sees them.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import type { AlarmCode, AlarmCodeCtx, AlarmCodeValues } from '@/types/alarm';
import type { Severity } from '@/types/tickets';

export const BRANDS: string[] = ['Huawei', 'Kstar', 'Solax'];
export const SEVERITIES: Severity[] = ['critical', 'major', 'minor', 'info'];
const ORG = 'cap-bon-energie';

// Re-attributed from the former platform-level « codes défauts onduleurs » reference (now owned by the organisation).
const SEED: AlarmCode[] = [
  { id: 'ac-1', orgId: ORG, brand: 'Huawei', alarmType: 'Isolement', manufacturerCode: '2064', severity: 'critical', description: 'Résistance d’isolement des chaînes PV trop faible.', createdAt: '2026-12-03' },
  { id: 'ac-2', orgId: ORG, brand: 'Huawei', alarmType: 'Réseau', manufacturerCode: '2001', severity: 'minor', description: 'Tension du réseau trop élevée.', createdAt: '2026-11-28' },
  { id: 'ac-3', orgId: ORG, brand: 'Huawei', alarmType: 'Communication', manufacturerCode: '2065', severity: 'major', description: 'Communication perdue avec le datalogger.', createdAt: '2026-11-12' },
  { id: 'ac-4', orgId: ORG, brand: 'Kstar', alarmType: 'Ventilateur', manufacturerCode: 'F25', severity: 'major', description: 'Défaut du ventilateur de refroidissement de l’onduleur.', createdAt: '2026-11-20' },
  { id: 'ac-5', orgId: ORG, brand: 'Kstar', alarmType: 'Isolement', manufacturerCode: 'F14', severity: 'critical', description: 'Défaut d’isolement détecté côté courant continu.', createdAt: '2026-11-18' },
  { id: 'ac-6', orgId: ORG, brand: 'Kstar', alarmType: 'Réseau', manufacturerCode: 'F08', severity: 'minor', description: 'Fréquence du réseau hors plage.', createdAt: '2026-11-09' },
  { id: 'ac-7', orgId: ORG, brand: 'Solax', alarmType: 'Température', manufacturerCode: 'E32', severity: 'major', description: 'Surchauffe interne de l’onduleur.', createdAt: '2026-11-05' },
  { id: 'ac-8', orgId: ORG, brand: 'Solax', alarmType: 'Communication', manufacturerCode: 'E41', severity: 'major', description: 'Perte de communication avec le compteur.', createdAt: '2026-10-29' },
  { id: 'ac-9', orgId: ORG, brand: 'Solax', alarmType: 'Mise à jour', manufacturerCode: 'I02', severity: 'info', description: 'Une mise à jour du micrologiciel est disponible.', createdAt: '2026-10-21' },
  { id: 'ac-10', orgId: ORG, brand: 'Huawei', alarmType: 'Tension DC', manufacturerCode: '2011', severity: 'minor', description: 'Tension d’entrée des chaînes PV trop basse.', createdAt: '2026-10-14' },
];
defineSlice('alarmCodes', SEED);

export const sameCode = (a: Pick<AlarmCode, 'brand' | 'manufacturerCode'>, b: Pick<AlarmCode, 'brand' | 'manufacturerCode'>) => a.brand === b.brand && a.manufacturerCode.trim().toLowerCase() === b.manufacturerCode.trim().toLowerCase();

/** true when (brand, code) already exists in the organisation (ignoring `exceptId`) */
export function codeExists(orgId: string, brand: string, code: string, exceptId?: string) {
  return read('alarmCodes').some((c) => c.orgId === orgId && c.id !== exceptId && sameCode(c, { brand, manufacturerCode: code }));
}

const audit = (ctx: AlarmCodeCtx, action: string, c: AlarmCode, verb: string) => logAudit({
  actor: ctx.actor, role: ctx.role, action,
  target: `Code alarme · ${c.brand} ${c.manufacturerCode}`, detail: `${verb} — ${c.alarmType}`,
});

/** create (no id) or update a code; `ctx` = { actor, role, orgId, today } */
export function saveAlarmCode(values: AlarmCodeValues, ctx: AlarmCodeCtx, id?: string): AlarmCode {
  const clean = { brand: values.brand, alarmType: values.alarmType.trim(), manufacturerCode: values.manufacturerCode.trim(), severity: values.severity, description: values.description.trim() };
  if (id) {
    const next = { ...read('alarmCodes').find((c) => c.id === id)!, ...clean }; // id is an existing code (edit form)
    update('alarmCodes', (l) => l.map((c) => (c.id === id ? next : c)));
    audit(ctx, '#modification', next, 'Code modifié');
    return next;
  }
  const next = { id: `ac-${Date.now()}`, orgId: ctx.orgId, ...clean, createdAt: ctx.today };
  update('alarmCodes', (l) => [next, ...l]);
  audit(ctx, '#creation', next, 'Code ajouté');
  return next;
}

export function deleteAlarmCode(id: string, ctx: AlarmCodeCtx): AlarmCode | null {
  const c = read('alarmCodes').find((x) => x.id === id);
  if (!c) return null;
  update('alarmCodes', (l) => l.filter((x) => x.id !== id));
  audit(ctx, '#modification', c, 'Code supprimé');
  return c;
}
