'use client';
// Client directory used by the shared « Créer un site » form (admin · exploitant · installateur).
// A "client" is a person of role `client` in the `people` slice. The installer's list (`instClients`) and the names typed
// on existing sites are merged in, so every role only ever sees ITS OWN clients (perimeter).
import { read, update } from './store';
import { logAudit } from './audit';
import { NOW_ISO } from '@/lib/clock';
import './core';
import './installateur';
import type { Person, Site } from '@/types/core';
import type { ClientCreator, ClientDirectoryInput, ClientEntry, InstClient, NewClientForm } from '@/types/installateur';

const norm = (s: unknown) => String(s || '').trim().toLowerCase();
const slugify = (s: string) => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** every client record known to the platform (used to detect an e-mail that already exists) */
function allRecords(people: Person[], instClients: InstClient[]) {
  return [
    ...people.filter((p) => p.role === 'client').map((p) => ({ id: p.id, name: p.name, email: p.email || '', tel: p.tel || '', orgId: p.orgId, createdBy: p.createdBy, siteIds: p.siteIds || [] })),
    ...instClients.map((c) => ({ id: c.id, name: c.name, email: c.mail || '', tel: c.tel || '', orgId: 'cap-bon-energie', createdBy: c.createdBy, siteIds: [] })),
  ];
}

/**
 * The clients the current user may pick (perimeter-aware).
 *   admin        → every client of the organisation
 *   exploitant   → clients of his sites + clients he created
 *   installateur → his own clients list + clients of the sites he installed + clients he created
 */
export function clientDirectory({ role, userId, orgId, perimeter, people, instClients, sites }: ClientDirectoryInput): ClientEntry[] {
  const perimeterIds = new Set((perimeter || []).map((s) => s.id));
  const perimeterNames = new Set((perimeter || []).map((s) => norm(s.client)));
  const orgSites = sites.filter((s) => s.orgId === orgId);
  const out: ClientEntry[] = [];
  const seen = { id: new Set(), email: new Set(), name: new Set() };
  const add = (c: ClientEntry) => {
    if (seen.id.has(c.id) || (c.email && seen.email.has(norm(c.email))) || seen.name.has(norm(c.name))) return;
    seen.id.add(c.id); seen.name.add(norm(c.name)); if (c.email) seen.email.add(norm(c.email));
    out.push(c);
  };
  const mine = (c: { createdBy?: string }) => c.createdBy === userId;
  const record = (c: Pick<ClientEntry, 'id' | 'name'> & Partial<ClientEntry>): ClientEntry => ({ id: c.id, name: c.name, email: c.email || '', tel: c.tel || '' });

  // the installer's own list first: it is the richer record of a client (name, e-mail, phone)
  instClients.forEach((c) => {
    const r = record({ id: c.id, name: c.name, email: c.mail, tel: c.tel });
    if (role === 'admin' || role === 'installateur' || mine(c) || (role === 'exploitant' && perimeterNames.has(norm(c.name)))) add(r);
  });
  // people of role client
  people.filter((p) => p.role === 'client' && p.orgId === orgId).forEach((p) => {
    const linked = (p.siteIds || []).map((id) => orgSites.find((s) => s.id === id)).filter(Boolean) as Site[];
    // « Rania Toumi » is the user of the site « Famille Toumi »: do not list the same household twice
    if (linked.some((s) => seen.name.has(norm(s.client)) && norm(s.client) !== norm(p.name))) return;
    const inPerimeter = linked.some((s) => perimeterIds.has(s.id));
    if (role === 'admin' || mine(p) || inPerimeter) add(record(p));
  });
  // clients only known by the name written on a site
  (role === 'admin' ? orgSites : perimeter || []).forEach((s) => { if (s.client) add({ id: s.clientId || `name:${slugify(s.client)}`, name: s.client, email: '', tel: '' }); });
  return out.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
}

/** an existing client with this e-mail (case-insensitive), anywhere on the platform */
export function findClientByEmail(email: string, people: Person[], instClients: InstClient[]) {
  const e = norm(email);
  if (!e) return null;
  return allRecords(people, instClients).find((c) => norm(c.email) === e) || null;
}

/** creates the client account (invited, no password yet), records the audit entry and "sends" the invitation e-mail */
export function createClientAccount({ name, email, tel }: NewClientForm, { actor, role, userId, orgId }: ClientCreator) {
  const base = `cl-${slugify(name) || 'client'}`;
  const ids = new Set([...read('people').map((p) => p.id), ...read('instClients').map((c) => c.id)]);
  let id = base; let n = 2;
  while (ids.has(id)) id = `${base}-${n++}`;
  update('people', (list) => [...list, { id, name, role: 'client', orgId, email, tel: tel || '', siteIds: [], createdBy: userId, active: false, invited: true }]);
  // same person on the installer's « Clients » page (access « invited »)
  update('instClients', (list) => [...list, { id, name, type: 'person', mail: email, tel: tel || '', city: '', sites: 0, access: 'invited', ai: 'none', created: NOW_ISO.slice(0, 10), createdBy: userId }]);
  logAudit({ actor, role, action: 'Accès client créé', target: name, detail: `Invitation envoyée à ${email}` });
  return { id, name, email, tel: tel || '' };
}

/** after the site exists: the client is linked to it (people.siteIds + sites.clientId), whatever the client came from */
export function linkClientToSite(clientId: string | null | undefined, clientName: string, siteId: string, { orgId, userId }: Pick<ClientCreator, 'orgId' | 'userId'>) {
  if (!clientId) return;
  const inst = read('instClients').find((c) => c.id === clientId);
  update('people', (list) => {
    if (list.some((p) => p.id === clientId)) return list.map((p) => (p.id === clientId ? { ...p, siteIds: [...new Set([...(p.siteIds || []), siteId])] } : p));
    return [...list, { id: clientId, name: clientName, role: 'client', orgId, email: inst?.mail || '', tel: inst?.tel || '', siteIds: [siteId], createdBy: userId }];
  });
  update('sites', (list) => list.map((s) => (s.id === siteId ? { ...s, clientId } : s)));
}
