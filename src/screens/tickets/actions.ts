'use client';
// Write actions on the tickets / interventions / jobs slices (all go through the store, sensitive ones are audited).
import { useRoleCtx } from '@/lib/session';
import { NOW_ISO } from '@/lib/clock';
import { update } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { nameOf } from '@/mocks/tickets';
import { nextRef } from './common';
import type { Severity, Ticket } from '@/types/tickets';

const patch = (id: string, fn: (tk: Ticket) => Ticket) => update('tickets', (list) => list.map((tk) => (tk.id === id ? fn(tk) : tk)));

export function useTicketActions() {
  const ctx = useRoleCtx();
  const actor = ctx?.user?.name || '—';
  const role = ctx?.role;
  const audit = (action: string, target: string, detail = '') => logAudit({ actor, role, action, target, detail });

  return {
    /** new ticket reported by a human (never by the AI assistant) */
    create({ siteId, severity, title, description }: { siteId: string; severity: Severity; title: string; description: string }) {
      let created!: Ticket;
      update('tickets', (list) => {
        const ref = nextRef(list);
        created = { id: `tk-${ref.slice(-4)}`, ref, title, kind: 'manual', severity, siteId, status: 'new', assignee: null, openedAt: NOW_ISO, alarm: false, device: null, info: null, source: 'manual', note: '', description,
          comments: [], events: [{ k: 'opened', at: NOW_ISO, by: actor }] };
        return [created, ...list];
      });
      audit('Ticket créé', created.ref, severity);
      return created;
    },
    assign(id: string, techId: string, note = '') {
      let ref = '';
      patch(id, (tk) => { ref = tk.ref; return { ...tk, assignee: techId, note, status: tk.status === 'new' ? 'assigned' : tk.status, events: [...tk.events, { k: 'assigned', at: NOW_ISO, who: techId }] }; });
      audit('Ticket affecté', ref, nameOf(techId) || techId);
    },
    hold(id: string, reason = '') {
      let ref = '';
      patch(id, (tk) => { ref = tk.ref; return { ...tk, status: 'waiting', events: [...tk.events, { k: 'waiting', at: NOW_ISO, sub: reason }] }; });
      audit('Ticket mis en attente', ref, reason);
    },
    close(id: string, resolution: string) {
      let ref = '';
      patch(id, (tk) => { ref = tk.ref; return { ...tk, status: 'closed', alarm: false, closedAt: NOW_ISO, resolution, events: [...tk.events, { k: 'closed', at: NOW_ISO, sub: resolution, by: actor }] }; });
      audit('Ticket clôturé', ref, resolution);
    },
    comment(id: string, text: string) {
      patch(id, (tk) => ({ ...tk, comments: [...tk.comments, { id: `c-${tk.comments.length + 1}`, at: NOW_ISO, by: actor, text }] }));
    },
    /** technician takes the ticket in charge */
    take(id: string, techId: string) {
      let ref = '';
      patch(id, (tk) => { ref = tk.ref; return { ...tk, assignee: techId, status: 'in_progress', events: [...tk.events, { k: 'started', at: NOW_ISO, who: techId }] }; });
      audit('Ticket pris en charge', ref, nameOf(techId) || techId);
    },
  };
}
