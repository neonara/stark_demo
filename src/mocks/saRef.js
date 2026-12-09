'use client';
// Super Admin — référentiels: inverter fault codes (P2) and the STEG regulatory tariff grids (P2).
// Tariff values are placeholders to replace by the official STEG schedule (as in the design):
// the platform sells nothing, there are no prices, plans or online payment here.
import { defineSlice, read, update } from './store';
import { logAudit } from './audit';
import { SA_ACTOR, TODAY } from './sa';

export const SEVERITIES = ['critical', 'major', 'minor', 'info'];

/** severity: critical|major|minor|info · models: array or 'all' · guide: array of 3-5 steps (client wording) */
const CODES = [
  { id: 'c-202', code: '202', brand: 'Growatt', models: ['MOD', 'MIN'], technical: 'Isolement PV faible', client: 'Problème d’isolement des panneaux', severity: 'critical', autoTicket: true, clientClose: false, modifiedAt: '2026-12-03',
    guide: ['Ne touchez pas à l’installation et éloignez les enfants.', 'Notez si l’écran de l’onduleur affiche un voyant rouge.', 'Un technicien va être envoyé : vous serez prévenu.'] },
  { id: 'c-117', code: '117', brand: 'Growatt', models: 'all', technical: 'Tension réseau élevée', client: 'La tension du réseau est trop haute', severity: 'minor', autoTicket: false, clientClose: true, modifiedAt: '2026-11-28',
    guide: ['Vérifiez que l’onduleur est allumé.', 'Attendez 30 minutes : la tension revient souvent seule.', 'Si l’alerte revient, demandez de l’aide depuis l’application.', 'Un technicien pourra vous rappeler.'] },
  { id: 'c-104', code: '104', brand: 'Growatt', models: ['MOD'], technical: 'Défaut ventilateur', client: 'Le ventilateur de l’onduleur est bloqué', severity: 'major', autoTicket: true, clientClose: false, modifiedAt: '2026-11-20',
    guide: ['Vérifiez que rien ne bouche les grilles de l’onduleur.', 'Ne touchez pas au ventilateur.', 'Un technicien interviendra sous 48 heures.'] },
  { id: 'c-300', code: '300', brand: 'Growatt', models: 'all', technical: 'Communication perdue', client: 'L’onduleur n’envoie plus de données', severity: 'major', autoTicket: true, clientClose: true, modifiedAt: '2026-11-12',
    guide: ['Vérifiez que la box internet est allumée.', 'Redémarrez la box, puis patientez 10 minutes.', 'Si rien ne change, un technicien sera prévenu.'] },
  { id: 'c-021', code: '021', brand: 'Growatt', models: ['MIN'], technical: 'Mise à jour disponible', client: 'Une mise à jour est prête', severity: 'info', autoTicket: false, clientClose: false, modifiedAt: '2026-11-02', guide: [] },
];
defineSlice('saCodes', CODES);

const grid = (id, name, status, effect, extra = {}) => ({
  id, name, status, effect,
  tranches: [{ from: 0, to: 200, price: '[PRIX 1]' }, { from: 201, to: 300, price: '[PRIX 2]' }, { from: 301, to: 500, price: '[PRIX 3]' }, { from: 501, to: null, price: '[PRIX 4]' }],
  fixed: '[MONTANT]', contributions: '[MONTANT]', vat: '[TAUX]', injection: '[RÈGLE]', ...extra,
});
const TARIFFS = [
  grid('t-bt-res-2027', 'btResidential', 'upcoming', '2027-01-01'),
  grid('t-bt-res-2026', 'btResidential', 'active', '2026-01-01'),
  grid('t-bt-pro-2026', 'btProfessional', 'active', '2026-01-01'),
  grid('t-bt-res-2025', 'btResidential', 'archived', '2025-01-01'),
];
defineSlice('saTariffs', TARIFFS);

const audit = (action, target, detail = '') => logAudit({ actor: SA_ACTOR, role: 'super-admin', action, target, detail });

export function saveCode(code) {
  const list = read('saCodes');
  const exists = list.some((c) => c.id === code.id);
  const next = { ...code, modifiedAt: TODAY };
  update('saCodes', exists ? list.map((c) => (c.id === code.id ? next : c)) : [next, ...list]);
  audit(exists ? 'Code défaut modifié' : 'Code défaut ajouté', `${next.brand} · ${next.code}`);
  return next;
}

/** CSV: code;marque;libellé technique;libellé client;sévérité — returns the number of imported codes */
export function importCodes(rows) {
  const list = read('saCodes');
  const byKey = new Map(list.map((c) => [`${c.brand}|${c.code}`.toLowerCase(), c]));
  let n = 0;
  const added = [];
  for (const r of rows) {
    const key = `${r.brand}|${r.code}`.toLowerCase();
    const prev = byKey.get(key);
    const next = { id: prev?.id || `c-${r.code}-${list.length + added.length + 1}`, models: 'all', autoTicket: false, clientClose: false, guide: [], ...prev, ...r, modifiedAt: TODAY };
    if (prev) update('saCodes', (l) => l.map((c) => (c.id === prev.id ? next : c))); else added.push(next);
    n += 1;
  }
  if (added.length) update('saCodes', (l) => [...added, ...l]);
  audit('Import CSV de codes défauts', 'Codes défauts onduleurs', String(n));
  return n;
}

export function saveTariff(g) {
  update('saTariffs', (l) => l.map((x) => (x.id === g.id ? g : x)));
  audit('Grille tarifaire STEG enregistrée', g.name, g.effect);
}
export function duplicateTariff(id) {
  const g = read('saTariffs').find((x) => x.id === id);
  if (!g) return null;
  const copy = { ...g, id: `t-${Date.now()}`, status: 'upcoming', effect: '2027-01-01', tranches: g.tranches.map((t) => ({ ...t })) };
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
