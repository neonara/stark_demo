'use client';
// Mock data of the Installateur family: clients, MES (commissioning) board, equipment of created sites.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { NOW_ISO } from '@/lib/clock';
import './exploitant';
import type { ActorCtx, MesRecord } from '@/types/exploitant';
import type { Site } from '@/types/core';
import type { ChecklistItem, CreateInstClientInput, CreateSiteForm, InstClient, MesCard, Plannable } from '@/types/installateur';
import type { RoleId } from '@/types/roles';

// access: active | invited · ai: uses | refused | none
defineSlice('instClients', [
  { id: 'cl-gharbi', name: 'Famille Gharbi', type: 'person', mail: 'gharbi.f@exemple.tn', tel: '+216 98 111 222', city: 'Hammamet', sites: 1, access: 'active', ai: 'uses', created: '2026-10-12' },
  { id: 'cl-mabrouk', name: 'Famille Mabrouk', type: 'person', mail: 'mabrouk.h@exemple.tn', tel: '+216 97 333 444', city: 'Korba', sites: 1, access: 'active', ai: 'refused', created: '2026-10-20' },
  { id: 'cl-toumi', name: 'Famille Toumi', type: 'person', mail: 'toumi.r@exemple.tn', tel: '+216 22 555 666', city: 'Kélibia', sites: 1, access: 'active', ai: 'uses', created: '2026-11-03' },
  { id: 'cl-sassi', name: 'Atelier Sassi', type: 'pro', mail: 'contact@atelier-sassi.tn', tel: '+216 72 777 888', city: 'Menzel Temime', sites: 1, access: 'active', ai: 'none', created: '2026-11-05' },
  { id: 'cl-hamdi', name: 'Kiosque Hamdi', type: 'pro', mail: 'hamdi.k@exemple.tn', tel: '+216 50 999 000', city: 'Soliman', sites: 1, access: 'invited', ai: 'none', created: '2026-11-28' },
]);

export function createClient({ type, first, last, mail, tel, city, actor, role }: CreateInstClientInput) {
  const name = `${first} ${last}`.trim();
  let id = '';
  update('instClients', (list) => {
    id = `cl-${list.length + 1}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    return [...list, { id, name, type, mail, tel, city: city || '', sites: 0, access: 'invited', ai: 'none', created: NOW_ISO.slice(0, 10) }];
  });
  logAudit({ actor, role, action: 'Accès client créé', target: name, detail: mail });
  return { id, name };
}

// ───────────────────────── Commissioning (MES) ─────────────────────────
// 18 checklist items on a three-phase site, 14 on a single-phase one (tri-only items are skipped).
export const CHECKLIST: ChecklistItem[] = [
  { k: 'inverterDeclared', section: 'equipment' }, { k: 'inverterSerial', section: 'equipment' }, { k: 'panelsDeclared', section: 'equipment' },
  { k: 'meterL1', section: 'equipment' }, { k: 'meterL2', section: 'equipment', tri: true }, { k: 'meterL3', section: 'equipment', tri: true },
  { k: 'gatewayInstalled', section: 'link' }, { k: 'sourcesLinked', section: 'link' }, { k: 'firstMeasure', section: 'link' },
  { k: 'phasesPresent', section: 'link', tri: true }, { k: 'measures24h', section: 'link' },
  { k: 'photosPanels', section: 'proof' }, { k: 'photoInverter', section: 'proof' }, { k: 'photoAcBoard', section: 'proof' },
  { k: 'photoDcBoard', section: 'proof', tri: true }, { k: 'pvSigned', section: 'proof' },
  { k: 'clientLinked', section: 'client' }, { k: 'clientBriefed', section: 'client' },
];
export const checklistFor = (phase: 'mono' | 'tri') => CHECKLIST.filter((c) => phase === 'tri' || !c.tri);
const doneFirst = (phase: 'mono' | 'tri', n: number, skip: string[] = []) => checklistFor(phase).filter((c) => !skip.includes(c.k)).slice(0, n).map((c) => c.k);

// status: planned | inProgress | toValidate | toFix
defineSlice('mesBoard', [
  { id: 'b-khelifi', site: 'Maison Khelifi', client: 'Mounir Khelifi', kwc: 10, phase: 'tri', status: 'planned', whenDate: '2026-12-15', done: [], note: '', remarks: '' },
  { id: 'b-bouargoub', site: 'Ferme Bou Argoub', client: 'Ferme Ben Ammar', kwc: 12, phase: 'tri', status: 'inProgress', whenDate: '2026-12-05', done: doneFirst('tri', 11), note: '' },
  { id: 'b-benikhiar', site: 'Atelier Béni Khiar', client: 'Atelier Sassi', kwc: 6, phase: 'mono', status: 'inProgress', whenDate: '2026-12-07', done: doneFirst('mono', 4), note: '' },
  { id: 'b-soliman', siteId: 'kiosque-soliman', site: 'Kiosque Soliman', client: 'Kiosque Hamdi', kwc: 3, phase: 'mono', status: 'toValidate', whenDate: '2026-12-06', done: doneFirst('mono', 14), note: '',
    timeline: { created: '2026-11-28', equipment: '2026-11-28', installed: '2026-12-02', sent: '2026-12-06' } },
  { id: 'b-korbous', site: 'Dar Korbous', client: 'Famille Toumi', kwc: 5, phase: 'mono', status: 'toFix', whenDate: '2026-12-04', done: doneFirst('mono', 13, ['photoAcBoard']), note: 'Photo du tableau AC manquante', noteKey: 'korbousNote' },
]);

/** sites that can be planned for a MES (design list) */
export const PLANNABLE: Plannable[] = [
  { id: 'kiosque-soliman', site: 'Kiosque Soliman', client: 'Kiosque Hamdi', kwc: 3, phase: 'mono' },
  { id: 'residence-kelibia', site: 'Résidence Kélibia', client: 'Syndic Kélibia', kwc: 8, phase: 'tri' },
  { id: 'dar-kelibia-ext', site: 'Dar Kélibia', client: 'Famille Toumi', kwc: 2, phase: 'mono', ext: true },
];

export function planMes({ option, date, remarks, actor, role }: { option: string; date: string; remarks?: string; actor?: string; role?: RoleId }) {
  const p = PLANNABLE.find((x) => x.id === option);
  if (!p) return null;
  const card: MesCard = { id: `b-${Date.now()}`, site: p.ext ? `${p.site}` : p.site, ext: !!p.ext, client: p.client, kwc: p.kwc, phase: p.phase, status: 'planned', whenDate: date, done: [], note: '', remarks: remarks || '' };
  update('mesBoard', (cards) => [...cards, card]);
  logAudit({ actor, role, action: 'MES planifiée', target: p.site, detail: date });
  return card;
}
export function startMes(id: string, { actor, role }: ActorCtx) {
  let site = '';
  update('mesBoard', (cards) => cards.map((c) => { if (c.id !== id) return c; site = c.site; return { ...c, status: 'inProgress', whenDate: NOW_ISO.slice(0, 10) }; }));
  logAudit({ actor, role, action: 'MES démarrée', target: site });
}
export function toggleMesItem(id: string, key: string) {
  update('mesBoard', (cards) => cards.map((c) => (c.id !== id ? c : { ...c, done: c.done.includes(key) ? c.done.filter((k) => k !== key) : [...c.done, key] })));
}
/** the installer sends the finished checklist: the card moves to « À valider » and the exploitant receives it */
export function sendMes(id: string, { actor, role }: ActorCtx) {
  const card = read('mesBoard').find((c) => c.id === id);
  if (!card) return;
  update('mesBoard', (cards) => cards.map((c) => (c.id === id ? { ...c, status: 'toValidate', whenDate: NOW_ISO.slice(0, 10), note: '' } : c)));
  if (read('mesValidation')) {
    const items = checklistFor(card.phase);
    const ok = (k: string) => card.done.includes(k);
    const rec: MesRecord = {
      id: `mes-${card.id}`, siteId: card.siteId || null, site: card.site, ext: !!card.ext, kwc: card.kwc, phase: card.phase, installer: actor || 'Anis Bouzid', declaredAt: NOW_ISO, status: 'toValidate', comment: '',
      items: [
        { k: 'equipment', ok: ok('inverterDeclared') && ok('inverterSerial'), d: 'equipmentDone', p: {} },
        { k: 'meter', ok: ok('sourcesLinked'), d: 'meterDone', p: {} },
        { k: 'measures', ok: ok('measures24h'), d: 'measuresDone', p: {} },
        { k: 'photos', ok: ok('photosPanels') && ok('photoInverter') && ok('photoAcBoard'), d: 'photosDone', p: {} },
        { k: 'pv', ok: ok('pvSigned'), d: 'pvDone', p: {} },
        { k: 'client', ok: ok('clientLinked'), d: 'clientDone', p: { client: card.client } },
      ],
      itemCount: items.length,
    };
    update('mesValidation', (list) => [rec, ...list.filter((m) => m.site !== card.site || m.status !== 'toValidate')]);
  }
  logAudit({ actor, role, action: 'MES envoyée à l’exploitant', target: card.site });
}

// ───────────────────────── Site creation ─────────────────────────
defineSlice('siteEquipment', {}); // siteId → { inverter, meters[], gateway }

export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Shared by admin · exploitant · installateur (same form). Adds the new site to the `sites` slice:
 *   installateur → installerId = him (the site lives in his perimeter) · exploitant → exploitantId = him (his perimeter) · admin → default exploitant.
 */
export function createSite(v: CreateSiteForm, { actor, role, userId, orgId }: { actor?: string; role?: RoleId; userId?: string; orgId?: string }) {
  const id = (() => { const base = slug(v.siteName) || 'nouveau-site'; const ids = (read('sites') || []).map((s) => s.id); let n = base; let i = 2; while (ids.includes(n)) n = `${base}-${i++}`; return n; })();
  const site: Site = {
    id, name: v.siteName, city: v.city, client: v.clientName, kwc: Number(v.kwc), phase: v.phase === 'tri' ? 'Triphasé' : 'Monophasé', status: 'commissioning',
    prod: null, last: '—', quality: 'missing', orgId: orgId || 'cap-bon-energie', exploitantId: role === 'exploitant' ? userId! : 'u-med', installerId: role === 'installateur' ? userId || 'u-anis' : null, technicienIds: [],
    address: v.address, createdAt: NOW_ISO, clientId: v.clientId || null,
  };
  update('sites', (list) => [...list, site]);
  update('siteEquipment', (m) => ({ ...m, [id]: { inverter: v.inverter, meters: v.meters, gateway: v.gateway } }));
  if (v.clientId) update('instClients', (list) => list.map((c) => (c.id === v.clientId ? { ...c, sites: c.sites + 1 } : c)));
  logAudit({ actor, role, action: 'Site créé', target: v.siteName, detail: `${v.kwc} kWc` });
  return site;
}
