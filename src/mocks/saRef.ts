'use client';
// Super Admin — référentiels: the STEG regulatory tariff grids (P2). (Alarm codes belong to each organisation: see alarmCodes.js.)
// Tariff values are placeholders to replace by the official STEG schedule (as in the design):
// the platform sells nothing, there are no prices, plans or online payment here.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { SA_ACTOR, TODAY } from './sa';
import type { SaTariff, TariffStatus } from '@/types/sa';

const grid = (id: string, name: string, status: TariffStatus, effect: string, extra: Partial<SaTariff> = {}): SaTariff => ({
  id, name, status, effect,
  tranches: [{ from: 0, to: 200, price: '[PRIX 1]' }, { from: 201, to: 300, price: '[PRIX 2]' }, { from: 301, to: 500, price: '[PRIX 3]' }, { from: 501, to: null, price: '[PRIX 4]' }],
  fixed: '[MONTANT]', contributions: '[MONTANT]', vat: '[TAUX]', injection: '[RÈGLE]', ...extra,
});
const TARIFFS: SaTariff[] = [
  grid('t-bt-res-2027', 'btResidential', 'upcoming', '2027-01-01'),
  grid('t-bt-res-2026', 'btResidential', 'active', '2026-01-01'),
  grid('t-bt-pro-2026', 'btProfessional', 'active', '2026-01-01'),
  grid('t-bt-res-2025', 'btResidential', 'archived', '2025-01-01'),
];
defineSlice('saTariffs', TARIFFS);

const audit = (action: string, target: string, detail = '') => logAudit({ actor: SA_ACTOR, role: 'super-admin', action, target, detail });

export function saveTariff(g: SaTariff) {
  update('saTariffs', (l) => l.map((x) => (x.id === g.id ? g : x)));
  audit('Grille tarifaire STEG enregistrée', g.name, g.effect);
}
export function duplicateTariff(id: string) {
  const g = read('saTariffs').find((x) => x.id === id);
  if (!g) return null;
  const copy: SaTariff = { ...g, id: `t-${Date.now()}`, status: 'upcoming', effect: '2027-01-01', tranches: g.tranches.map((t) => ({ ...t })) };
  update('saTariffs', (l) => [copy, ...l]);
  audit('Grille tarifaire STEG dupliquée', g.name, g.effect);
  return copy;
}
export function addTariff(name = 'btResidential') {
  const copy = grid(`t-${Date.now()}`, name, 'upcoming', '2027-07-01');
  update('saTariffs', (l) => [copy, ...l]);
  audit('Nouvelle grille tarifaire STEG', name, copy.effect);
  return copy;
}
