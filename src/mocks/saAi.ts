'use client';
// Super Admin — AI configuration (W7) and sub-processor register.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { SA_ACTOR, TODAY } from './sa';
import type { AiFeature, SaAiState, SaSub } from '@/types/sa';

export const AI_FEATURES: AiFeature[] = ['chat', 'alertGuide', 'billExplain', 'reportSummary'];
defineSlice('saAi', {
  platform: true,
  features: { chat: true, alertGuide: true, billExplain: true, reportSummary: false },
  retention: '90', humanTo: 'org-then-n2', language: 'user',
  // per organisation: allowed, active functions, clients who refused, monthly limit (null = unlimited)
  orgs: [
    { id: 'cap-bon-energie', allowed: true, active: 3, refused: 1, limit: 2000 },
    { id: 'djerba-sun-install', allowed: true, active: 4, refused: 2, limit: null },
    { id: 'sfax-energie-solaire', allowed: true, active: 2, refused: 1, limit: 1000 },
    { id: 'kairouan-pv-services', allowed: false, active: null, refused: null, limit: null },
  ],
  // messages per day, 1–7 December (the 7th is the day in progress)
  usage: [{ d: '01', n: 118 }, { d: '02', n: 131 }, { d: '03', n: 92 }, { d: '04', n: 150 }, { d: '05', n: 124 }, { d: '06', n: 71 }, { d: '07', n: 109 }],
  novemberMessages: 3412, humanRate: 6.2,
});

const audit = (action: string, target?: string, detail = '') => logAudit({ actor: SA_ACTOR, role: 'super-admin', action, target, detail });
export function patchAi(patch: Partial<SaAiState>, auditAction?: string, target?: string, detail?: string) {
  update('saAi', (s) => ({ ...s, ...patch }));
  if (auditAction) audit(auditAction, target, detail);
}
export const setAiFeature = (key: AiFeature, on: boolean) => { update('saAi', (s) => ({ ...s, features: { ...s.features, [key]: on } })); audit('Fonction IA modifiée', key, on ? 'on' : 'off'); };
export function setAiOrg(id: string, allowed: boolean) {
  update('saAi', (s) => ({ ...s, orgs: s.orgs.map((o) => (o.id === id ? { ...o, allowed, active: allowed ? (o.active ?? 3) : null, refused: allowed ? (o.refused ?? 0) : null } : o)) }));
  audit('IA organisation modifiée', id, allowed ? 'on' : 'off');
}

// sub-processors (« registre des tiers qui traitent les données de la plateforme »)
// data: identity | energy | conversations · status: active | review | withdrawn · agreement: { date, file } | null
const SUBS: SaSub[] = [
  { id: 's-atlas', name: 'Atlas Cloud SA', service: 'Hébergement', data: ['identity', 'energy'], country: 'Tunisie', transfer: false, safeguards: '', authorityRef: '', agreement: { date: '2026-12-01', file: 'accord-atlas-cloud.pdf' }, status: 'active', reviewedAt: '2026-12-01', reviewDue: '2027-12-01' },
  { id: 's-ai', name: '[FOURNISSEUR IA]', service: 'Assistant IA', data: ['conversations'], country: '[PAYS]', transfer: true, safeguards: '', authorityRef: '', agreement: null, status: 'review', reviewedAt: null, reviewDue: '2026-12-15' },
  { id: 's-mail', name: 'Courrier Plus SARL', service: 'Envoi des e-mails', data: ['identity'], country: 'Tunisie', transfer: false, safeguards: '', authorityRef: '', agreement: { date: '2026-11-15', file: 'accord-courrier-plus.pdf' }, status: 'active', reviewedAt: '2026-11-15', reviewDue: '2027-11-15' },
  { id: 's-old', name: 'Ancien hébergeur', service: 'Hébergement', data: ['energy'], country: 'Tunisie', transfer: false, safeguards: '', authorityRef: '', agreement: { date: '2025-01-10', file: 'accord-ancien-hebergeur.pdf' }, status: 'withdrawn', reviewedAt: '2026-06-30', reviewDue: null, withdrawReason: 'Contrat terminé, données migrées chez Atlas Cloud SA.' },
];
defineSlice('saSubs', SUBS);

export function saveSub(s: SaSub) {
  const list = read('saSubs');
  const exists = list.some((x) => x.id === s.id);
  const next = { ...s };
  if (s.status === 'review' && s.name && !/^\[.*\]$/.test(s.name) && s.agreement && !/^\[.*\]$/.test(s.country)) { next.status = 'active'; next.reviewedAt = TODAY; }
  update('saSubs', exists ? list.map((x) => (x.id === s.id ? next : x)) : [...list, next]);
  audit(exists ? 'Sous-traitant modifié' : 'Sous-traitant ajouté', next.name);
  return next;
}
export function withdrawSub(id: string, reason: string) {
  const s = read('saSubs').find((x) => x.id === id);
  update('saSubs', (l) => l.map((x) => (x.id === id ? { ...x, status: 'withdrawn', reviewedAt: TODAY, reviewDue: null, withdrawReason: reason.trim() } : x)));
  audit('Sous-traitant retiré', s?.name || id, reason.trim());
}
