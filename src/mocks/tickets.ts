'use client';
// « Work » domain — tickets, interventions (office list) and technician work sheets (« jobs »).
// Client-only module (calls defineSlice): never import it from server code.
// Texts that must follow the language are i18n KEYS prefixed with « @ » (namespace `tickets`),
// resolved by `L(t, value)` in src/screens/tickets/common.js. Free text typed by a user stays as typed.
import { defineSlice } from './store';
import type { Assignable, Intervention, Job, JobCheckItem, PartRef, TeamMember, Ticket } from '@/types/tickets';

type TicketBase = Omit<Ticket, 'comments' | 'source'>;

/** people that can be assigned (ids of mocks/data.js PEOPLE + the field technician Rami Jlassi) */
export const TEAM: Record<string, TeamMember> = {
  'u-karim': { name: 'Karim Jebali', role: 'technicien' },
  'u-sami': { name: 'Sami Bouaziz', role: 'technicien' },
  'u-rami': { name: 'Rami Jlassi', role: 'technicien' },
  'u-anis': { name: 'Anis Bouzid', role: 'installateur' },
};
export const nameOf = (id: string) => TEAM[id]?.name ?? null;
/** technicians a ticket can be assigned to (with their availability for the assign select) */
export const ASSIGNABLE: Assignable[] = [
  { id: 'u-karim', avail: 'busy', freeAt: '15:30' },
  { id: 'u-sami', avail: 'free' },
  { id: 'u-rami', avail: 'free' },
];

const D = (day: string, hm: string) => `2026-12-${day}T${hm}:00+01:00`;
const N = (day: string, hm: string) => `2026-11-${day}T${hm}:00+01:00`;

/** severity: critical | major | minor | info — status: new | assigned | in_progress | waiting | planned | closed */
const OPEN: TicketBase[] = [
  { id: 'tk-1042', ref: 'TK-2026-1042', title: '@fx.isolation', kind: 'autoAlarm', severity: 'critical', siteId: 'maison-korba', status: 'new', assignee: null, openedAt: D('07', '12:33'), alarm: true, warranty: true,
    device: 'Growatt MOD 10KTL3-X', info: 'code 202', note: '@fx.megohmmeter', events: [{ k: 'alarm', at: D('07', '12:33'), sub: '@fx.safetyStop' }, { k: 'opened', at: D('07', '12:33') }] },
  { id: 'tk-1043', ref: 'TK-2026-1043', title: '@fx.offline', kind: 'noData', severity: 'major', siteId: 'villa-hammamet', status: 'new', assignee: null, openedAt: D('07', '11:35'), alarm: true,
    device: '@fx.gateway', info: '@fx.fourSources', events: [{ k: 'alarm', at: D('07', '11:35'), sub: '@fx.noMeasure' }, { k: 'opened', at: D('07', '11:35') }] },
  { id: 'tk-1038', ref: 'TK-2026-1038', title: '@fx.highVoltage', kind: 'autoAlarm', severity: 'major', siteId: 'ferme-grombalia', status: 'in_progress', assignee: 'u-karim', openedAt: D('06', '12:47'), alarm: true,
    device: 'Growatt MID 8KTL3-X', info: 'code 117', events: [{ k: 'alarm', at: D('06', '12:47'), sub: '@fx.gridHigh' }, { k: 'opened', at: D('06', '12:47') }, { k: 'assigned', at: D('06', '13:10'), who: 'u-karim' }, { k: 'started', at: D('07', '09:05'), who: 'u-karim' }] },
  { id: 'tk-1031', ref: 'TK-2026-1031', title: '@fx.estimatedRepeated', kind: 'dataCheck', severity: 'minor', siteId: 'dar-kelibia', status: 'waiting', assignee: 'u-sami', openedAt: D('04', '14:47'), alarm: false,
    device: 'PZEM-004T', info: 'PZEM-004T', events: [{ k: 'opened', at: D('04', '14:47') }, { k: 'assigned', at: D('04', '15:20'), who: 'u-sami' }, { k: 'waiting', at: D('05', '10:00'), sub: '@fx.waitingPart' }] },
  { id: 'tk-1029', ref: 'TK-2026-1029', title: '@fx.estimatedBill', kind: 'client', severity: 'info', siteId: 'residence-nabeul-centre', status: 'assigned', assignee: 'u-sami', openedAt: D('03', '14:47'), alarm: false,
    device: null, info: null, events: [{ k: 'opened', at: D('03', '14:47') }, { k: 'assigned', at: D('03', '16:00'), who: 'u-sami' }] },
  { id: 'tk-1039', ref: 'TK-2026-1039', title: '@fx.phase3', kind: 'meter', severity: 'minor', siteId: 'villa-hammamet', status: 'planned', assignee: 'u-rami', plannedFor: '2026-12-09', openedAt: D('03', '00:15'), alarm: false,
    device: '@fx.meter', info: '@fx.meter', events: [{ k: 'opened', at: D('03', '00:15') }, { k: 'assigned', at: D('03', '08:30'), who: 'u-rami' }, { k: 'planned', at: D('03', '08:45'), sub: '09/12' }] },
  { id: 'tk-1033', ref: 'TK-2026-1033', title: '@fx.commissioning', kind: 'request', severity: 'info', siteId: 'kiosque-soliman', status: 'in_progress', assignee: 'u-anis', openedAt: N('30', '08:00'), alarm: false,
    device: null, info: null, events: [{ k: 'opened', at: N('30', '08:00') }, { k: 'assigned', at: N('30', '09:00'), who: 'u-anis' }] },
];

// 12 resolved tickets of the last 30 days; durations (h) average 30 h = « délai moyen 1 j 6 h »; 4 closed in the last 7 days
const RESOLVED_SPEC: [string, string, Ticket['severity'], string, string, number][] = [
  // [n, siteId, severity, title key, openedAt, hoursToClose]
  ['1027', 'maison-korba', 'major', '@fx.lowProduction', D('06', '08:47'), 30],
  ['1026', 'dar-kelibia', 'minor', '@fx.meterOffline', D('05', '08:47'), 36],
  ['1024', 'residence-nabeul-centre', 'major', '@fx.inverterRestart', D('03', '08:47'), 28],
  ['1022', 'villa-hammamet', 'minor', '@fx.cleaning', N('30', '08:47'), 36],
  ['1020', 'ferme-grombalia', 'critical', '@fx.isolation', N('27', '08:47'), 18],
  ['1018', 'atelier-menzel-temime', 'minor', '@fx.meterOffline', N('25', '08:47'), 30],
  ['1016', 'maison-korba', 'info', '@fx.estimatedBill', N('23', '08:47'), 24],
  ['1015', 'dar-kelibia', 'major', '@fx.lowProduction', N('21', '08:47'), 34],
  ['1013', 'villa-hammamet', 'minor', '@fx.estimatedRepeated', N('19', '08:47'), 36],
  ['1011', 'residence-nabeul-centre', 'info', '@fx.estimatedBill', N('17', '08:47'), 26],
  ['1010', 'kiosque-soliman', 'minor', '@fx.commissioning', N('14', '08:47'), 36],
  ['1008', 'ferme-grombalia', 'major', '@fx.inverterRestart', N('12', '08:47'), 30],
];
const addH = (iso: string, h: number) => new Date(new Date(iso).getTime() + h * 3600000).toISOString().replace('.000Z', '+00:00');
const RESOLVED = RESOLVED_SPEC.map(([n, siteId, severity, title, openedAt, h]: [string, string, Ticket['severity'], string, string, number], i): TicketBase => ({
  id: `tk-${n}`, ref: `TK-2026-${n}`, title, kind: severity === 'info' ? 'client' : 'autoAlarm', severity, siteId, status: 'closed', assignee: ['u-karim', 'u-sami', 'u-rami'][i % 3],
  openedAt, closedAt: addH(openedAt, h), alarm: false, device: null, info: null,
  events: [{ k: 'opened', at: openedAt }, { k: 'closed', at: addH(openedAt, h), sub: '@fx.resolved' }],
}));
// the 4 most recent are the « Résolus 7 j » of the exploitant tab (opened ≥ 30/11 → closed 03–07/12)

export const TICKETS_SEED: Ticket[] = [...OPEN, ...RESOLVED].map((x): Ticket => ({ comments: [], source: x.kind === 'client' ? 'client' : x.alarm ? 'alarm' : 'manual', ...x }));

/** interventions listed by the office roles. status: enroute | planned | toPlan | done */
const FINISHED_TXT = [
  ['@fx.cleaningCheck', '@fx.dustConnectors', '1 h 40', '@fx.prodUp'],
  ['@fx.gatewayReset', '@fx.gatewayFound', '0 h 55', '@fx.dataBack'],
  ['@fx.meterReplace', '@fx.meterFound', '2 h 10', '@fx.readingsOk'],
  ['@fx.inverterCheck', '@fx.inverterFound', '1 h 15', '@fx.noFault'],
];
const FIN_SITES = ['ferme-grombalia', 'residence-nabeul-centre', 'dar-kelibia', 'maison-korba', 'villa-hammamet', 'atelier-menzel-temime'];
const FIN_TECH = ['Sami Ben Salem', 'Karim Jebali', 'Rami Jlassi', 'Sami Bouaziz'];
const FINISHED: Intervention[] = Array.from({ length: 18 }, (_, i): Intervention => {
  const n = 318 - i;
  const t = FINISHED_TXT[i % 4];
  const day = 4 - Math.floor(i / 2); // 04/12 … then earlier days (some in November)
  const date = day >= 1 ? `2026-12-0${day}` : `2026-11-${String(30 + day).padStart(2, '0')}`;
  return {
    id: `INT-2026-0${n}`, ref: `INT-2026-0${n}`, date, from: '09:00', to: '11:00',
    siteId: FIN_SITES[i % 6], motif: t[0], techName: i === 0 ? 'Sami Ben Salem' : FIN_TECH[i % 4], tech: null, status: 'done',
    report: { motif: t[0], finding: t[1], duration: t[2], result: t[3], photos: 4 },
  };
});

export const INTERVENTIONS_SEED: Intervention[] = [
  { id: 'INT-2026-0322', ref: 'INT-2026-0322', date: '2026-12-07', from: '14:00', to: '16:00', siteId: 'villa-hammamet', motif: '@fx.offlineGateway', tech: 'u-rami', status: 'enroute' },
  { id: 'INT-2026-0323', ref: 'INT-2026-0323', date: '2026-12-09', from: '09:00', to: '11:00', siteId: 'villa-hammamet', motif: '@fx.phase3', tech: 'u-rami', status: 'planned' },
  { id: 'INT-2026-0324', ref: 'INT-2026-0324', date: '2026-12-10', from: '08:30', to: '12:00', siteId: 'kiosque-soliman', motif: '@fx.endCommissioning', tech: 'u-anis', status: 'planned' },
  { id: 'INT-2026-0325', ref: 'INT-2026-0325', date: '2026-12-15', from: null, to: null, siteId: 'maison-korba', motif: '@fx.isolation', tech: null, status: 'toPlan' },
  ...FINISHED,
];

/** technician work sheets (ids = tasks of the Technicien app: int-2041 · 2042 · 2043) */
const CHECK = (rows: [string, boolean, string?][]): JobCheckItem[] => rows.map(([label, done, sub], i) => ({ id: `c${i + 1}`, label, done, sub: sub || null }));
export const JOBS_SEED: Job[] = [
  { id: 'int-2041', ticketId: 'tk-1042', siteId: 'maison-korba', client: 'Famille Mabrouk', device: 'Growatt MOD 10KTL3-X', sn: 'GRT3A20977', status: 'in_progress', startedAt: D('07', '14:05'),
    checklist: CHECK([['@fx.c.cutInverter', true, '@job.doneAt|14:41'], ['@fx.c.measureIso', true, '@fx.c.chain2'], ['@fx.c.inspect', true, '@fx.c.defectFound'], ['@fx.c.replace', true, '@fx.c.mc4'], ['@fx.c.remeasure', false], ['@fx.c.restart', false]]),
    photos: [{ id: 'p1', pos: '60% 40%', label: '@fx.photoPanels' }, { id: 'p2', pos: '90% 80%', label: '@fx.photoInverter' }], minPhotos: 3,
    parts: [{ id: 'mc4', label: '@fx.p.mc4', qty: 2 }],
    report: 'Connecteur MC4 chaîne 2 endommagé, remplacé. Isolement mesuré à 4,2 MΩ.', reassign: null },
  { id: 'int-2042', ticketId: 'tk-1043', siteId: 'villa-hammamet', client: 'Famille Gharbi', device: '@fx.gateway', sn: 'GW-HAM-0412', status: 'planned', startedAt: null,
    checklist: CHECK([['@fx.c.powerGateway', false], ['@fx.c.checkRouter', false], ['@fx.c.restartGateway', false], ['@fx.c.checkUplink', false], ['@fx.c.confirmData', false]]),
    photos: [], minPhotos: 2, parts: [], report: '', reassign: null },
  { id: 'int-2043', ticketId: null, siteId: 'dar-kelibia', client: 'Famille Toumi', device: 'Growatt MIN 6000TL-X', sn: 'GRT1A60844', status: 'closed', startedAt: D('07', '10:00'), closedAt: D('07', '11:20'),
    checklist: CHECK([['@fx.c.visual', true, '@job.doneAt|10:12'], ['@fx.c.clean', true, '@job.doneAt|10:40'], ['@fx.c.torque', true, '@job.doneAt|10:58'], ['@fx.c.logs', true, '@job.doneAt|11:10']]),
    photos: [{ id: 'p1', pos: '30% 30%', label: '@fx.photoPanels' }, { id: 'p2', pos: '70% 60%', label: '@fx.photoInverter' }], minPhotos: 2,
    parts: [], report: 'Nettoyage des panneaux et contrôle des connecteurs. RAS.', reassign: null },
];

defineSlice('tickets', TICKETS_SEED);
defineSlice('interventions', INTERVENTIONS_SEED);
defineSlice('jobs', JOBS_SEED);

/** parts a technician can add */
export const PARTS: PartRef[] = [
  { id: 'mc4', label: '@fx.p.mc4' },
  { id: 'fuse', label: '@fx.p.fuse' },
  { id: 'cable', label: '@fx.p.cable' },
  { id: 'spd', label: '@fx.p.spd' },
  { id: 'breaker', label: '@fx.p.breaker' },
];
