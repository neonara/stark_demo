'use client';
// Mock data of the Support family. Two linked slices:
//   supportRequests : what an organisation member sees (Admin client · Exploitant · Installateur)
//   supportL2       : the same requests escalated to STARK (Super Admin « Support niveau 2 »)
// Seed texts live in the `support` locale (key `k` → seed.<k>.*); texts typed by the user are stored as is.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { NOW_ISO } from '@/lib/clock';
import type { CreateSupportInput, L2Status, ReplyL2Input, SupportMessage, SupportRequest, SupportStatus } from '@/types/support';
import type { ActorCtx } from '@/types/exploitant';

const T = (k: string, from: SupportMessage['from'], extra: Partial<SupportMessage> = {}): SupportMessage => ({ k, from, ...extra });

// status: waitStark | answered | inProgress | resolved · category: account | data | reports | bills | other
defineSlice('supportRequests', [
  { id: 'SUP-2026-0185', scope: 'admin', k: 'r0185', category: 'account', status: 'waitStark', openedAt: '2026-12-03T15:20:00+01:00', lastAt: '2026-12-07T14:02:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0179', scope: 'admin', k: 'r0179', category: 'account', status: 'answered', openedAt: '2026-12-05T09:10:00+01:00', lastAt: '2026-12-06T17:30:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0158', scope: 'admin', k: 'r0158', category: 'bills', status: 'resolved', openedAt: '2026-11-22T11:00:00+01:00', lastAt: '2026-11-25T10:00:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0188', scope: 'exploitant', k: 'r0188', category: 'account', status: 'answered', openedAt: '2026-12-04T10:12:00+01:00', lastAt: '2026-12-07T16:40:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0181', scope: 'exploitant', k: 'r0181', category: 'reports', status: 'inProgress', openedAt: '2026-12-05T08:30:00+01:00', lastAt: '2026-12-06T11:05:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0163', scope: 'exploitant', k: 'r0163', category: 'data', status: 'resolved', openedAt: '2026-11-26T14:00:00+01:00', lastAt: '2026-11-28T09:00:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0190', scope: 'installateur', k: 'r0190', category: 'data', status: 'waitStark', openedAt: '2026-12-05T09:30:00+01:00', lastAt: '2026-12-07T09:47:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
  { id: 'SUP-2026-0176', scope: 'installateur', k: 'r0176', category: 'account', status: 'resolved', openedAt: '2026-11-30T15:00:00+01:00', lastAt: '2026-12-01T10:00:00+01:00',
    messages: [T('m1', 'me'), T('m2', 'stark', { who: 'Sana K.' })] },
]);

// priority: high | normal | low · status: new | inProgress | waiting | escalated | resolved · category: data | account | bills | ai
defineSlice('supportL2', [
  { id: 'SUP-0142', k: 'l0142', org: 'Cap Bon Énergie', requester: 'admin', category: 'data', priority: 'high', status: 'inProgress', assignee: 'Yassine B.', ageH: 2,
    context: { org: 'Cap Bon Énergie' },
    messages: [
      { k: 'm1', from: 'org', who: 'Sana Ferchichi', role: 'admin', at: '07/12 18:02', attachment: 'capture-ecran.png' },
      { k: 'm2', from: 'note', who: 'Yassine B.', at: '18:40' },
      { k: 'm3', from: 'stark', who: 'Yassine B.', at: '19:05' },
    ] },
  { id: 'SUP-0141', k: 'l0141', org: 'Djerba Sun Install', requester: 'admin', category: 'account', priority: 'normal', status: 'new', assignee: null, ageH: 5, context: { org: 'Djerba Sun Install' },
    messages: [{ k: 'm1', from: 'org', who: 'Hela Jaziri', role: 'admin', at: '07/12 14:15' }] },
  { id: 'SUP-0139', k: 'l0139', org: 'Sfax Énergie Solaire', requester: 'admin', category: 'bills', priority: 'normal', status: 'waiting', assignee: 'Amira K.', ageH: 24, context: { org: 'Sfax Énergie Solaire' },
    messages: [{ k: 'm1', from: 'org', who: 'Slim Chaabane', role: 'admin', at: '06/12 16:30' }, { k: 'm2', from: 'stark', who: 'Amira K.', at: '06/12 17:10' }] },
  { id: 'SUP-0137', k: 'l0137', org: 'Cap Bon Énergie', requester: 'admin', category: 'ai', priority: 'low', status: 'escalated', assignee: 'Amira K.', ageH: 48, context: { org: 'Cap Bon Énergie' },
    messages: [{ k: 'm1', from: 'org', who: 'Sana Ferchichi', role: 'admin', at: '05/12 15:20' }] },
]);
defineSlice('supportL2Stats', { open: 9, high: 2, waiting: 3, firstReply: '2 h 40', resolved30: 41, resolvedDelta: 6 });

const num = (id: string) => parseInt(id.replace(/\D/g, '').slice(-4), 10) || 0;
export const nextRequestId = () => `SUP-2026-${String(Math.max(0, ...read('supportRequests').map((r) => num(r.id))) + 1).padStart(4, '0')}`;
const nextL2Id = () => `SUP-${String(Math.max(0, ...read('supportL2').map((r) => num(r.id))) + 1).padStart(4, '0')}`;

/** a member writes a new request: it is listed in « Mes demandes » AND escalated to STARK (level 2) */
export function createRequest({ role, org, user, category, siteName, subject, description, attachment, escalate = false }: CreateSupportInput) {
  const id = nextRequestId();
  const l2 = nextL2Id();
  // RGPD: STARK (level 2) only receives what an Admin client chooses to escalate
  const toL2 = role === 'admin' && !!escalate;
  const base: SupportRequest = { id, scope: role, subject, category, status: toL2 ? 'waitStark' : 'inProgress', openedAt: NOW_ISO, lastAt: NOW_ISO, site: siteName || '', l2: toL2 ? l2 : undefined,
    messages: [{ from: 'me', text: description, attachment: attachment || '' }] };
  update('supportRequests', (list) => [base, ...list]);
  if (toL2) update('supportL2', (list) => [{
    id: l2, subject, org: org?.name || '—', requester: role, category: category === 'reports' || category === 'other' ? 'data' : category, priority: 'normal', status: 'new', assignee: null, ageH: 0, ref: id,
    context: { org: org?.name || '—' },
    messages: [{ from: 'org', who: user?.name || '—', role, at: '07/12 14:47', text: description, attachment: attachment || '' }],
  }, ...list]);
  if (toL2) update('supportL2Stats', (s) => ({ ...s, open: s.open + 1 }));
  logAudit({ actor: user?.name, role, action: toL2 ? 'Demande support transmise à STARK' : 'Demande support créée', target: id, detail: subject });
  return base;
}

/** a member replies in his thread */
export function replyRequest(id: string, text: string) {
  update('supportRequests', (list) => list.map((r) => (r.id !== id ? r : {
    ...r, lastAt: NOW_ISO, status: r.status === 'answered' ? 'waitStark' : r.status, messages: [...r.messages, { from: 'me', text }],
  })));
  const ref = read('supportL2').find((x) => x.ref === id);
  if (ref) update('supportL2', (list) => list.map((x) => (x.id !== ref.id ? x : { ...x, messages: [...x.messages, { from: 'org', who: '', at: '07/12 14:47', text }] })));
}

const TO_MEMBER: Record<L2Status, SupportStatus> = { new: 'waitStark', inProgress: 'inProgress', waiting: 'answered', escalated: 'inProgress', resolved: 'resolved' };
/** Super Admin answers (or writes an internal note) on a level-2 request */
export function replyL2(id: string, { text, internal, actor, role }: ReplyL2Input) {
  const entry = read('supportL2').find((x) => x.id === id);
  if (!entry) return;
  update('supportL2', (list) => list.map((x) => (x.id !== id ? x : {
    ...x, assignee: x.assignee || 'Yassine B.', status: x.status === 'new' ? 'inProgress' : x.status,
    messages: [...x.messages, { from: internal ? 'note' : 'stark', who: 'Yassine B.', at: '07/12 14:47', text }],
  })));
  if (!internal && entry.ref) {
    update('supportRequests', (list) => list.map((r) => (r.id !== entry.ref ? r : { ...r, status: 'answered', lastAt: NOW_ISO, messages: [...r.messages, { from: 'stark', who: 'Yassine B.', text }] })));
  }
  logAudit({ actor, role, action: internal ? 'Note interne support' : 'Réponse support niveau 2', target: id });
}
export function setL2Status(id: string, status: L2Status, { actor, role }: ActorCtx = {}) {
  const entry = read('supportL2').find((x) => x.id === id);
  if (!entry) return;
  update('supportL2', (list) => list.map((x) => (x.id !== id ? x : { ...x, status, assignee: x.assignee || 'Yassine B.' })));
  if (entry.ref) update('supportRequests', (list) => list.map((r) => (r.id !== entry.ref ? r : { ...r, status: TO_MEMBER[status], lastAt: NOW_ISO })));
  const wasOpen = entry.status !== 'resolved';
  if (status === 'resolved' && wasOpen) update('supportL2Stats', (s) => ({ ...s, open: Math.max(0, s.open - 1), resolved30: s.resolved30 + 1 }));
  if (status !== 'resolved' && !wasOpen) update('supportL2Stats', (s) => ({ ...s, open: s.open + 1, resolved30: Math.max(0, s.resolved30 - 1) }));
  logAudit({ actor, role, action: 'Statut support modifié', target: id, detail: status });
}
