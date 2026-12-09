'use client';
// Client-only: registers the slices of the « sites » family and holds the actions that write to the store.
// The core `sites` slice (mocks/core.js) stays the single source of the list: edits, creation, (de)activation
// and assignment write to it, so every role's perimeter sees the change. Never import from server code.
import { defineSlice, read, update, useSlice } from './store';
import { logAudit } from './audit';
import './core';
import { EXPLOITANTS, TECHNICIANS } from './sites-data';

/** siteOps: technician assignment, intervention requests, status before deactivation, chatbot refusal */
defineSlice('siteOps', { technician: {}, requests: [], prevStatus: {}, deactivation: {} });
defineSlice('assistant', { refused: false, messages: null });

const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const who = (ctx) => ctx?.user?.name || '—';

export function updateSite(ctx, id, patch, action = 'site update') {
  update('sites', (list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const s = read('sites').find((x) => x.id === id);
  logAudit({ actor: who(ctx), role: ctx?.role, action, target: s?.name || id, detail: Object.keys(patch).join(', ') });
}

export function createSite(ctx, v) {
  const sites = read('sites');
  let id = slug(v.name) || 'site';
  let n = 2;
  while (sites.some((s) => s.id === id)) id = `${slug(v.name)}-${n++}`;
  const site = {
    id, name: v.name, city: v.city, client: v.client, kwc: Number(v.kwc), phase: v.phase, status: 'commissioning', prod: null, last: '—', quality: 'missing',
    orgId: ctx.org?.id, exploitantId: 'u-med', installerId: null, technicienIds: [],
  };
  update('sites', (list) => [...list, site]);
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site create', target: site.name });
  return site;
}

export function deactivateSite(ctx, id, reason) {
  const s = read('sites').find((x) => x.id === id);
  if (!s || s.status === 'disabled') return;
  update('siteOps', (o) => ({ ...o, prevStatus: { ...o.prevStatus, [id]: s.status }, deactivation: { ...o.deactivation, [id]: reason } }));
  update('sites', (list) => list.map((x) => (x.id === id ? { ...x, status: 'disabled' } : x)));
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site deactivate', target: s.name, detail: reason });
}
export function reactivateSite(ctx, id) {
  const s = read('sites').find((x) => x.id === id);
  if (!s) return;
  const prev = read('siteOps').prevStatus[id] || 'ok';
  update('sites', (list) => list.map((x) => (x.id === id ? { ...x, status: prev } : x)));
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site reactivate', target: s.name });
}

export function assignExploitant(ctx, id, exploitantId) {
  const e = EXPLOITANTS.find((x) => x.id === exploitantId);
  update('sites', (list) => list.map((x) => (x.id === id ? { ...x, exploitantId } : x)));
  const s = read('sites').find((x) => x.id === id);
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site assign exploitant', target: s?.name || id, detail: e?.name });
}
export function assignTechnician(ctx, id, techId) {
  const t = TECHNICIANS.find((x) => x.id === techId);
  update('siteOps', (o) => ({ ...o, technician: { ...o.technician, [id]: techId } }));
  const s = read('sites').find((x) => x.id === id);
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site assign technician', target: s?.name || id, detail: t?.name });
}
export function requestIntervention(ctx, id, toId, byEmail) {
  const e = EXPLOITANTS.find((x) => x.id === toId);
  update('siteOps', (o) => ({ ...o, requests: [...o.requests, { id: `req-${o.requests.length + 1}`, siteId: id, to: toId, byEmail, by: who(ctx) }] }));
  const s = read('sites').find((x) => x.id === id);
  logAudit({ actor: who(ctx), role: ctx?.role, action: 'site request intervention', target: s?.name || id, detail: e?.name });
}

export function useSiteOps() { return useSlice('siteOps')[0]; }
