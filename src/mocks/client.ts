'use client';
// Client app (phone, dark glass) — fictitious data of Rania Toumi (client of « Cap Bon Énergie »).
// Texts that must follow the language are i18n KEYS (namespace `client`), resolved by the screens.
// Client-only module (calls defineSlice): never import it from server code.
import { defineSlice, update } from './store';
import { fmtTime } from '@/lib/format';
import { NOW, NOW_ISO } from '@/lib/clock';
import type { ClientChatMessage, ClientInstallation, ClientRequest, ClientState, RequestStep, RequestStepInfo } from '@/types/client';
import type { DeviceSession } from '@/types/technicien';

/** the 2 installations of the client (design: « Dar Kélibia · 2 installations ») */
const INSTALLATIONS: ClientInstallation[] = [
  {
    id: 'dar-kelibia', name: 'Dar Kélibia', siteId: 'dar-kelibia', status: 'ok',
    live: { kw: 2.4, produced: 17.2, direct: 6.1, injected: 11.1, bought: 3.7 },
    bill: { period: 'novDec', net: 92.3, saving: 122.3 },
    maintenance: {
      next: { date: '2027-04-14', titleKey: 'maint.annual', descKey: 'maint.annualDesc', durationMin: 90 },
      history: [
        { id: 'mh-1', date: '2026-12-07', titleKey: 'maint.preventive', noteKey: 'maint.notes.cleaned', tech: 'Karim J.', reportKey: 'maint.reports.preventive' },
        { id: 'mh-2', date: '2026-11-03', titleKey: 'maint.repair', noteKey: 'maint.notes.inverter', reportKey: 'maint.reports.repair' },
        { id: 'mh-3', date: '2026-04-12', titleKey: 'maint.annual', noteKey: 'maint.notes.complete', reportKey: 'maint.reports.annual' },
      ],
    },
  },
  {
    id: 'atelier-kelibia', name: 'Atelier Kélibia', siteId: null, status: 'ok',
    live: { kw: 0.8, produced: 6.4, direct: 3.0, injected: 3.4, bought: 4.1 },
    bill: { period: 'novDec', net: 28.4, saving: 31.2 },
    maintenance: {
      next: { date: '2027-05-20', titleKey: 'maint.annual', descKey: 'maint.annualDesc', durationMin: 60 },
      history: [
        { id: 'mh-4', date: '2026-05-18', titleKey: 'maint.annual', noteKey: 'maint.notes.complete', reportKey: 'maint.reports.annual' },
      ],
    },
  },
];

const S = (key: string, time: string, noteKey: string, extra: Partial<RequestStepInfo> = {}): RequestStepInfo => ({ key, time, noteKey, ...extra });

/** timeline stages of a request, in order */
export const REQUEST_STEPS: RequestStep[] = ['new', 'guide', 'assigned', 'inprogress', 'resolved', 'closed'];

const REQUESTS: ClientRequest[] = [
  {
    id: 'TK-2026-1044', installationId: 'dar-kelibia', titleKey: 'requests.seed.production', openedOn: '2026-12-07', status: 'inprogress', current: 3, hasGuide: true,
    steps: { new: S('new', '11:05', 'requests.notes.alertReceived'), guide: S('guide', '11:05', 'requests.notes.guideSteps'), assigned: S('assigned', '11:40', 'requests.notes.techAssigned', { tech: 'Karim J.' }), inprogress: S('inprogress', '14:10', 'requests.notes.remoteAnalysis') },
    techRequested: false,
  },
  {
    id: 'TK-2026-0987', installationId: 'dar-kelibia', titleKey: 'requests.seed.bill', openedOn: '2026-11-22', status: 'closed', current: 5, hasGuide: false,
    subKey: 'requests.sub.answeredBy', subOrg: 'Cap Bon Énergie',
    steps: { new: S('new', '09:12', 'requests.notes.createdByYou'), assigned: S('assigned', '09:40', 'requests.notes.techAssigned', { tech: 'Med T.' }), resolved: S('resolved', '10:25', 'requests.notes.answered'), closed: S('closed', '10:30', 'requests.notes.closed') },
    techRequested: false,
  },
  {
    id: 'TK-2026-0941', installationId: 'dar-kelibia', titleKey: 'requests.seed.inverter', openedOn: '2026-11-03', status: 'resolved', current: 4, hasGuide: false,
    subKey: 'requests.sub.resolvedByYou',
    steps: { new: S('new', '07:58', 'requests.notes.alertReceived'), guide: S('guide', '07:58', 'requests.notes.guideSteps'), resolved: S('resolved', '08:20', 'requests.notes.resolvedByYou') },
    techRequested: false,
  },
];

const SESSIONS: DeviceSession[] = [
  { id: 's1', device: 'Chrome · Android', placeKey: 'sessions.places.kelibia', current: true, lastSeen: '2026-12-07T14:47:00+01:00' },
  { id: 's2', device: 'Safari · iPhone', placeKey: 'sessions.places.nabeul', current: false, lastSeen: '2026-12-05T19:20:00+01:00' },
  { id: 's3', device: 'Firefox · Windows', placeKey: 'sessions.places.tunis', current: false, lastSeen: '2026-11-28T08:05:00+01:00' },
];

/** pre-written answers of the assistant (the AI never executes any action) */
export const CHAT_SEED: ClientChatMessage[] = [
  { id: 'm1', from: 'user', key: 'assistant.seed.q1', at: '15:02' },
  { id: 'm2', from: 'ai', key: 'assistant.seed.a1', values: { kwh: 12.8, other: 21 } },
  { id: 'm3', from: 'user', key: 'assistant.seed.q2' },
  { id: 'm4', from: 'ai', key: 'assistant.seed.a2', values: { bill: 92.3 }, link: 'facture' },
];

defineSlice('client', {
  profile: { name: 'Rania Toumi', firstName: 'Rania', initials: 'RT', email: 'toumi.r@exemple.tn', phone: '+216 20 123 456' },
  installations: INSTALLATIONS,
  activeId: 'dar-kelibia',
  aiEnabled: true,
  notifPrefs: { alerts: true, bill: true, monthly: false },
  requests: REQUESTS,
  alert: { id: 'TK-2026-1044', severity: 'minor', at: '2026-12-07T11:05:00+01:00', installationId: 'dar-kelibia' },
  chat: CHAT_SEED,
  sessions: SESSIONS,
  exports: [], // data exports requested by the client (audited)
});

// ───────── actions (write into the store) ─────────
const patchRequest = (id: string, fn: (r: ClientRequest) => ClientRequest) => update('client', (s) => ({ ...s, requests: s.requests.map((r) => (r.id === id ? fn(r) : r)) }));
const nextTicketId = (s: ClientState) => `TK-2026-${1045 + s.requests.filter((r) => r.createdHere).length}`;

/** « Problème résolu » : the client closes his own alert request */
export function resolveRequest(id: string) {
  patchRequest(id, (r) => ({
    ...r, status: 'resolved', current: 4, subKey: 'requests.sub.resolvedByYou',
    steps: { ...r.steps, resolved: { key: 'resolved', time: fmtTime(NOW), noteKey: 'requests.notes.resolvedByYou' } },
  }));
}
/** « J'ai besoin d'un technicien » : escalates the request to the exploitant's technicians */
export function requestTechnician(id: string) {
  patchRequest(id, (r) => ({ ...r, techRequested: true }));
}
/** creates a request (« + Nouvelle demande ») and returns its id */
export function createRequest({ installationId, category, title, titleKey, description }: { installationId: string; category: string; title?: string | null; titleKey?: string; description: string }) {
  let id!: string; // assigned by the synchronous update() below
  update('client', (s) => {
    id = nextTicketId(s);
    const req: ClientRequest = {
      id, installationId, category, title, titleKey, description, openedOn: NOW_ISO.slice(0, 10), status: 'new', current: 0, hasGuide: false, createdHere: true, techRequested: false,
      steps: { new: { key: 'new', time: fmtTime(NOW), noteKey: 'requests.notes.createdByYou' } },
    };
    return { ...s, requests: [req, ...s.requests] };
  });
  return id;
}

/** « Signaler un problème » : the client reports a problem himself → an alert-type request « Nouvelle » (the AI takes no technical action) */
export function createAlertReport({ installationId, type, description, photo }: { installationId: string; type: string; description: string; photo?: string | null }) {
  let id!: string; // assigned by the synchronous update() below
  update('client', (s) => {
    id = nextTicketId(s);
    const req: ClientRequest = {
      id, installationId, category: type, titleKey: `report.types.${type}`, description, photo: photo || null, kind: 'alert', severity: 'minor',
      openedOn: NOW_ISO.slice(0, 10), status: 'new', current: 0, hasGuide: false, createdHere: true, techRequested: false,
      steps: { new: { key: 'new', time: fmtTime(NOW), noteKey: 'requests.notes.createdByYou' } },
    };
    return { ...s, activeId: installationId, requests: [req, ...s.requests] };
  });
  return id;
}

/** the assistant only ANSWERS (never executes anything): keyword → pre-written answer key */
const RULES = [
  { re: /(redémarr|redemarr|éteins|eteins|coupe|désactiv|desactiv|modifi|reset|restart|reboot|switch off|turn off|أعد تشغيل|أطفئ|اطفئ|غيّر|عدّل)/i, key: 'assistant.answers.noAction' },
  { re: /(entretien|maintenance|intervention|صيانة|موعد)/i, key: 'assistant.answers.maintenance', link: 'maintenances' },
  { re: /(factur|bill|dt\b|steg|ستاغ|فاتورة)/i, key: 'assistant.answers.bill', link: 'facture' },
  { re: /(product|produit|panneau|normal|solaire|solar|panel|إنتاج|ألواح|طبيعي)/i, key: 'assistant.answers.production' },
];
export function assistantAnswer(text: string): { key: string; link?: string } {
  const r = RULES.find((x) => x.re.test(text));
  return r ? { key: r.key, link: r.link } : { key: 'assistant.answers.fallback' };
}
/** « Parler à un humain » : opens a request handled by people (STARK support / exploitant) */
export function askHuman(installationId: string) {
  return createRequest({ installationId, category: 'human', title: null, titleKey: 'requests.humanTitle', description: '' });
}
