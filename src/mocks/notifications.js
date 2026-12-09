// Header bell content per role. Texts are i18n keys (common:notif.*) so they follow the language.
import { defineSlice } from './store';

const five = [
  { id: 'n1', glyph: '!', tone: 'danger', title: 'notif.critical.title', text: 'notif.critical.text', when: 'notif.critical.when', to: 'tickets', unread: true },
  { id: 'n2', glyph: '⏻', tone: 'muted', title: 'notif.offline.title', text: 'notif.offline.text', when: 'notif.offline.when', to: 'sites/villa-hammamet', unread: true },
  { id: 'n3', glyph: 'DT', tone: 'info', title: 'notif.bills.title', text: 'notif.bills.text', when: 'notif.bills.when', to: 'factures', unread: true },
  { id: 'n4', glyph: '✓', tone: 'ok', title: 'notif.mes.title', text: 'notif.mes.text', when: 'notif.mes.when', to: 'planning', unread: false },
  { id: 'n5', glyph: 'S', tone: 'violet', title: 'notif.support.title', text: 'notif.support.text', when: 'notif.support.when', to: 'support', unread: false },
];
const sa = [
  { id: 's1', glyph: '◷', tone: 'warn', title: 'notif.trials.title', text: 'notif.trials.text', when: 'notif.trials.when', to: 'organisations', unread: true },
  { id: 's2', glyph: '!', tone: 'danger', title: 'notif.source.title', text: 'notif.source.text', when: 'notif.source.when', to: 'sources', unread: true },
  { id: 's3', glyph: 'DT', tone: 'info', title: 'notif.bills.title', text: 'notif.bills.text', when: 'notif.bills.when', to: 'factures', unread: true },
  { id: 's4', glyph: 'S', tone: 'violet', title: 'notif.support2.title', text: 'notif.support2.text', when: 'notif.support2.when', to: 'support', unread: true },
];
const client = [
  { id: 'c1', glyph: 'DT', tone: 'info', title: 'notif.clientBill.title', text: 'notif.clientBill.text', when: 'notif.clientBill.when', to: 'facture', unread: true },
];
export const INITIAL_NOTIFICATIONS = { 'super-admin': sa, admin: five, exploitant: five, installateur: five.filter((n) => n.id !== 'n3'), technicien: five.slice(0, 2), client };
defineSlice('notifications', INITIAL_NOTIFICATIONS);
