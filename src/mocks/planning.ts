'use client';
// « Work » domain — planning MES/MNT (calendar + requests to plan), technician agenda, reports.
// Client-only module (calls defineSlice). Texts following the language are i18n KEYS prefixed with « @ »
// (namespace `planning`), resolved by `L(t, value)` in src/screens/planning/common.js.
import { defineSlice } from './store';
import type { AgendaItem, AutoReport, GeneratedReport, MesTarget, PlanEvent, PlanRequest } from '@/types/planning';

/** calendar events. type: MES (commissioning) | MNT (maintenance) — dates are plain Africa/Tunis days */
export const EVENTS_SEED: PlanEvent[] = [
  { id: 'ev-1', date: '2026-12-07', time: '14:00', type: 'MNT', siteId: 'villa-hammamet', label: '@fx.repair' },
  { id: 'ev-2', date: '2026-12-08', time: '09:00', type: 'MNT', siteId: 'residence-nabeul-centre', label: '@fx.annualCheck' },
  { id: 'ev-3', date: '2026-12-09', time: '09:00', type: 'MNT', siteId: 'villa-hammamet', label: '@fx.phase3' },
  { id: 'ev-4', date: '2026-12-10', time: '08:30', type: 'MES', siteId: 'kiosque-soliman', label: '@fx.endMes' },
  { id: 'ev-5', date: '2026-12-10', time: '14:00', type: 'MNT', siteId: 'dar-kelibia', label: '@fx.cleaning' },
  { id: 'ev-6', date: '2026-12-11', time: '09:00', type: 'MES', siteId: 'atelier-menzel-temime', label: '@fx.extension' },
];
/** requests to plan (« À planifier ») */
export const REQUESTS_SEED: PlanRequest[] = [
  { id: 'rq-1', siteId: 'maison-korba', type: 'MNT', motif: '@fx.isolation', before: '2026-12-15' },
  { id: 'rq-2', siteId: 'dar-kelibia', type: 'MNT', motif: '@fx.semestrial', before: '2026-12-31' },
];

/** installer's MES targets (the « Planifier une MES » site select) */
export const MES_TARGETS: MesTarget[] = [
  { value: 'kiosque-soliman', siteId: 'kiosque-soliman', name: 'Kiosque Soliman', kwc: 3, phase: 'mono' },
  { value: 'residence-kelibia', siteId: null, name: 'Résidence Kélibia', kwc: 8, phase: 'tri' },
  { value: 'dar-kelibia', siteId: 'dar-kelibia', name: 'Dar Kélibia', ext: 2 },
];

/** Karim Jebali's agenda (technician app). type: critical | major | maintenance | mes | unavail */
export const AGENDA_SEED: AgendaItem[] = [
  { id: 'ag-1', techId: 'u-karim', date: '2026-12-07', time: '14:30', durMin: 90, type: 'critical', title: '@fx.repairIso', siteId: 'maison-korba', jobId: 'int-2041' },
  { id: 'ag-2', techId: 'u-karim', date: '2026-12-07', time: '16:30', durMin: 60, type: 'major', title: '@fx.offlineGateway', siteId: 'villa-hammamet', jobId: null },
  { id: 'ag-3', techId: 'u-karim', date: '2026-12-08', time: '09:00', durMin: 120, type: 'maintenance', title: '@fx.phase3Full', siteId: 'villa-hammamet', jobId: null },
  { id: 'ag-4', techId: 'u-karim', date: '2026-12-09', time: '08:30', durMin: 210, type: 'mes', title: '@fx.endMesWith', who: 'Anis Bouzid', siteId: 'kiosque-soliman', jobId: null },
  { id: 'ag-5', techId: 'u-karim', date: '2026-12-10', time: '14:00', durMin: 60, type: 'maintenance', title: '@fx.cleaningPanels', siteId: 'dar-kelibia', jobId: null },
];

/** reports (period: { month: 'YYYY-MM' } | { from, to } — sites: { count } | { siteId }) */
export const REPORTS_SEED: GeneratedReport[] = [
  { id: 'rp-1', name: '@fx.monthly', format: 'PDF', pages: 12, period: { month: '2026-11' }, sites: { count: 7 }, createdAt: '2026-12-01T06:00:00+01:00', type: 'energy' },
  { id: 'rp-2', name: '@fx.availability', format: 'PDF', pages: 4, period: { month: '2026-11' }, sites: { count: 7 }, createdAt: '2026-12-01T06:00:00+01:00', type: 'availability' },
  { id: 'rp-3', name: '@fx.dailyExport', format: 'CSV', pages: null, period: { from: '2026-11-01', to: '2026-11-30' }, sites: { siteId: 'villa-hammamet' }, createdAt: '2026-11-28T17:42:00+01:00', type: 'measures' },
  { id: 'rp-4', name: '@fx.monthly', format: 'PDF', pages: 12, period: { month: '2026-10' }, sites: { count: 6 }, createdAt: '2026-11-01T06:00:00+01:00', type: 'energy' },
];
/** automatic sends. freq: monthly1 | weekly1 (Monday) — recipients = person ids */
export const AUTO_SEED: AutoReport[] = [
  { id: 'au-1', name: '@fx.monthlyShort', freq: 'monthly1', recipients: ['u-sana', 'u-med'], active: true },
  { id: 'au-2', name: '@fx.availabilityShort', freq: 'weekly1', recipients: ['u-med'], active: true },
];

defineSlice('planEvents', EVENTS_SEED);
defineSlice('planRequests', REQUESTS_SEED);
defineSlice('techAgenda', AGENDA_SEED);
defineSlice('reportsGenerated', REPORTS_SEED);
defineSlice('reportsAuto', AUTO_SEED);
