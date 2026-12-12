'use client';
// Technicien app (phone, light glass) — fictitious data of Karim Jebali (technician of « Cap Bon Énergie »
// and « Djerba Sun Install »). Texts that must follow the language are i18n KEYS (namespace `technicien`).
// Client-only module (calls defineSlice): never import it from server code.
import { defineSlice, update } from './store';
import type { DeviceSession, TechAbsence, TechDoc, TechDone, TechInvitation, TechOrg, TechTask } from '@/types/technicien';

/** organisations the technician belongs to (ids = ORGS in mocks/data.js) with their exploitant */
export const TECH_ORGS: Record<string, TechOrg> = {
  'cap-bon-energie': { exploitant: 'Med Trabelsi' },
  'djerba-sun-install': { exploitant: 'Karim Ouni' },
  'sahel-solaire-services': { exploitant: 'Lotfi Dridi' },
};

/** today's tasks (lun. 07/12/2026) — scoped by organisation AND by the technician's site perimeter */
const TASKS: TechTask[] = [
  { id: 'int-2041', orgId: 'cap-bon-energie', siteId: 'maison-korba', time: '14:30', severity: 'critical', status: 'todo', titleKey: 'tasks.titles.isolation', addressKey: 'tasks.addresses.korba' },
  { id: 'int-2042', orgId: 'cap-bon-energie', siteId: 'villa-hammamet', time: '16:00', severity: 'major', status: 'todo', titleKey: 'tasks.titles.meters', addressKey: 'tasks.addresses.hammamet' },
  { id: 'int-2043', orgId: 'cap-bon-energie', siteId: 'dar-kelibia', time: '10:00', severity: 'done', status: 'done', doneAt: '11:20', titleKey: 'tasks.titles.mnt', addressKey: 'tasks.addresses.kelibia' },
];

const DONE_THIS_MONTH: TechDone[] = [
  { id: 'd1', date: '2026-12-07', siteId: 'dar-kelibia', titleKey: 'tasks.titles.mnt' },
  { id: 'd2', date: '2026-12-04', siteId: 'residence-nabeul-centre', titleKey: 'tasks.titles.inverterCheck' },
  { id: 'd3', date: '2026-12-02', siteId: 'maison-korba', titleKey: 'tasks.titles.meterReading' },
  { id: 'd4', date: '2026-12-01', siteId: 'villa-hammamet', titleKey: 'tasks.titles.mnt' },
];

const DOCS: TechDoc[] = [
  { id: 'doc-1', titleKey: 'docs.inverters', size: '1,2 Mo' },
  { id: 'doc-2', titleKey: 'docs.diagrams', size: '3,4 Mo' },
  { id: 'doc-3', titleKey: 'docs.checklist', size: '0,3 Mo' },
];

const SESSIONS: DeviceSession[] = [
  { id: 's1', device: 'Chrome · Android', placeKey: 'sessions.places.korba', current: true, lastSeen: '2026-12-07T14:47:00+01:00' },
  { id: 's2', device: 'Safari · iPhone', placeKey: 'sessions.places.nabeul', current: false, lastSeen: '2026-12-06T18:10:00+01:00' },
];

defineSlice('technicien', {
  tasks: TASKS,
  doneThisMonth: DONE_THIS_MONTH,
  doneCount: 18,
  /** days off (ISO) — « Absent le 24/12 » */
  absences: [{ id: 'a1', date: '2026-12-24', reasonKey: 'availability.reasons.leave' }],
  docs: DOCS,
  prefs: { offline: true, offlineAt: '07:40', notifCritical: true, notifTasks: true },
  /** pending invitation to join another organisation's team */
  invitation: { orgId: 'sahel-solaire-services', name: 'Sahel Solaire Services' },
  sessions: SESSIONS,
  chat: [],
  profile: { name: 'Karim Jebali', initials: 'KJ', email: 'k.jebali@exemple.tn', phone: '+216 22 456 789' },
});

// ───────── actions (write into the store) ─────────
export const TECH_ID = 'u-karim';

/** « Changer d'organisation » : the technician's active organisation drives his whole perimeter (tasks, alarms, sites) */
export function switchOrg(orgId: string) {
  update('people', (list) => list.map((p) => (p.id === TECH_ID ? { ...p, orgId } : p)));
}
export function acceptInvitation() {
  let joined = null as TechInvitation | null; // assigned inside the update() callback (keeps TS from narrowing it to null)
  update('technicien', (s) => { joined = s.invitation; return { ...s, invitation: null }; });
  if (joined) update('people', (list) => list.map((p) => (p.id === TECH_ID ? { ...p, orgIds: [...new Set([...(p.orgIds || [p.orgId!]), joined!.orgId])] } : p)));
  return joined;
}
export function declineInvitation() {
  let declined: TechInvitation | null = null;
  update('technicien', (s) => { declined = s.invitation; return { ...s, invitation: null }; });
  return declined;
}
export function startTask(id: string) {
  update('technicien', (s) => ({ ...s, tasks: s.tasks.map((x) => (x.id === id && x.status === 'todo' ? { ...x, status: 'inprogress' } : x)) }));
}

/** the assistant only ANSWERS (never executes anything) */
const RULES = [
  { re: /(redémarr|redemarr|éteins|eteins|coupe|désactiv|desactiv|modifi|reset|restart|reboot|switch off|turn off|أعد تشغيل|أطفئ|اطفئ|عدّل)/i, key: 'assistant.answers.noAction' },
  { re: /(isolement|insulation|défaut|defaut|fault|عزل|خلل)/i, key: 'assistant.answers.isolation' },
  { re: /(onduleur|inverter|voyant|led|عاكس)/i, key: 'assistant.answers.inverter' },
];
export function techAnswer(text: string): { key: string } {
  const r = RULES.find((x) => x.re.test(text));
  return { key: r ? r.key : 'assistant.answers.fallback' };
}
