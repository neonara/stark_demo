'use client';
// Super Admin — measurement sources (inverters + PZEM meters) of every site of the platform.
// 214 sites; the first five are the ones of the design, the rest is generated deterministically
// from the organisations' site counts (src/mocks/sa.js) so that the totals always add up.
import { defineSlice } from './store';
import { ORG_SEED } from './sa';
import { SITES } from './data';

// platform-wide collector summary (shown in the 4 KPI tiles; comes from the collector, not from the table)
export const SOURCE_SUMMARY = { connected: 631, total: 642, late: 13, lateAt: { name: 'Hammamet', n: 4 }, offline24: 11, offline3d: 2, incomplete: 4 };

export const SOURCE_STATES = ['connected', 'late', 'offline', 'unattached'];
export const SOURCE_TYPES = ['inverter', 'pzem'];
export const MEASURES = ['production', 'consumption'];

const eq = (id, kind, label, serial, measure, phase, completeness, state, last, kw) => ({ id, kind, label, serial, measure, phase, completeness, state, last, kw });

const EXPLICIT = [
  { id: 'villa-hammamet', name: 'Villa Hammamet', orgId: 'cap-bon-energie', phase: 'tri', coverage: { prod: true, p1: true, p2: true, p3: true }, completeness: 48, state: 'offline', last: '07/12 11:35', hours: 3.2,
    equipments: [
      eq('GRT-HAMM01', 'inverter', 'Growatt MOD 10KTL3-X', 'GRT-HAMM01', 'production', null, 48, 'offline', '07/12 11:35', 5.03),
      eq('PZ-0194', 'pzem', 'PZEM-004T', 'PZ-0194', 'consumption', 3, 45, 'late', '07/12 10:58', 0.23),
    ] },
  { id: 'maison-korba', name: 'Maison Korba', orgId: 'cap-bon-energie', phase: 'tri', coverage: { prod: true, p1: true, p2: true, p3: true }, completeness: 100, state: 'connected', last: '07/12 14:45',
    equipments: [eq('GRT-KORB01', 'inverter', 'Growatt MOD 10KTL3-X', 'GRT-KORB01', 'production', null, 100, 'connected', '07/12 14:45', 3.84), eq('PZ-0211', 'pzem', 'PZEM-004T', 'PZ-0211', 'consumption', 1, 100, 'connected', '07/12 14:45', 0.41)] },
  { id: 'kiosque-soliman', name: 'Kiosque Soliman', orgId: 'cap-bon-energie', phase: 'mono', coverage: { prod: true, p1: false }, completeness: 57, state: 'unattached', last: '07/12 14:30',
    equipments: [eq('GRT-SOLI01', 'inverter', 'Growatt MIN 3000TL-X', 'GRT-SOLI01', 'production', null, 57, 'connected', '07/12 14:30', 1.12)] },
  { id: 'centre-commercial-sfax-nord', name: 'Centre commercial Sfax Nord', orgId: 'djerba-sun-install', phase: 'tri', coverage: { prod: true, p1: true, p2: true, p3: true }, completeness: 99.6, state: 'connected', last: '07/12 14:45',
    equipments: [eq('GRT-SFNO01', 'inverter', 'Growatt MID 25KTL3-X', 'GRT-SFNO01', 'production', null, 99.6, 'connected', '07/12 14:45', 14.2), eq('PZ-0302', 'pzem', 'PZEM-004T', 'PZ-0302', 'consumption', 1, 99.6, 'connected', '07/12 14:45', 2.2)] },
  { id: 'atelier-kairouan-sud', name: 'Atelier Kairouan Sud', orgId: 'kairouan-pv-services', phase: 'tri', coverage: { prod: true, p1: true, p2: true, p3: true }, completeness: 100, state: 'connected', last: '07/12 14:45',
    equipments: [eq('GRT-KAIR01', 'inverter', 'Growatt MOD 8KTL3-X', 'GRT-KAIR01', 'production', null, 100, 'connected', '07/12 14:45', 4.6), eq('PZ-0415', 'pzem', 'PZEM-004T', 'PZ-0415', 'consumption', 2, 100, 'connected', '07/12 14:45', 0.9)] },
];

// Cap Bon's other core sites (ids of '@/mocks/data'), all connected
const CORE_REST = SITES.filter((s) => !['villa-hammamet', 'maison-korba', 'kiosque-soliman'].includes(s.id)).map((s, i) => ({
  id: s.id, name: s.name, orgId: 'cap-bon-energie', phase: s.phase === 'Triphasé' ? 'tri' : 'mono',
  coverage: s.phase === 'Triphasé' ? { prod: true, p1: true, p2: true, p3: true } : { prod: true, p1: true },
  completeness: 100, state: 'connected', last: '07/12 14:45',
  equipments: [eq(`GRT-CB${i + 11}`, 'inverter', 'Growatt MOD 6KTL3-X', `GRT-CB${i + 11}`, 'production', null, 100, 'connected', '07/12 14:45', 2.5), eq(`PZ-05${i + 20}`, 'pzem', 'PZEM-004T', `PZ-05${i + 20}`, 'consumption', 1, 100, 'connected', '07/12 14:45', 0.6)],
}));

const KINDS = ['Villa', 'Maison', 'Résidence', 'Ferme', 'Atelier', 'Kiosque', 'Entrepôt', 'École', 'Clinique', 'Hôtel', 'Usine', 'Station'];
const PLACES = ['El Manar', 'Les Jasmins', 'Ennasr', 'Medina', 'Les Oliviers', 'Ezzahra', 'La Corniche', 'Ghazela', 'Les Palmiers', 'Ennour', 'Horizon', 'Les Dunes', 'El Amel', 'Beb Bhar', 'Sidi Ali'];
let seed = 20261207;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

function generate() {
  const left = { ...Object.fromEntries(ORG_SEED.map((o) => [o.id, o.sites])) };
  for (const s of [...EXPLICIT, ...CORE_REST]) left[s.orgId] -= 1;
  const out = [];
  let n = 0;
  for (const org of ORG_SEED) {
    for (let k = 0; k < Math.max(0, left[org.id]); k += 1) {
      n += 1;
      const phase = rnd() < 0.55 ? 'tri' : 'mono';
      const r = rnd();
      let state = 'connected';
      if (r > 0.965) state = 'unattached'; else if (r > 0.93) state = 'offline'; else if (r > 0.88) state = 'late';
      const c = state === 'connected' ? 99 + Math.round(rnd() * 10) / 10 : state === 'late' ? 90 + Math.round(rnd() * 80) / 10 : state === 'offline' ? 30 + Math.round(rnd() * 400) / 10 : 40 + Math.round(rnd() * 300) / 10;
      const completeness = Math.min(100, c);
      const name = `${KINDS[Math.floor(rnd() * KINDS.length)]} ${PLACES[Math.floor(rnd() * PLACES.length)]} ${n}`;
      const hh = state === 'connected' ? '14:45' : state === 'late' ? '14:05' : '09:50';
      const id = `gen-${n}`;
      out.push({
        id, name, orgId: org.id, phase,
        coverage: phase === 'tri' ? { prod: true, p1: true, p2: true, p3: true } : { prod: true, p1: state !== 'unattached' },
        completeness, state, last: `07/12 ${hh}`,
        equipments: [
          eq(`GRT-${String(1000 + n)}`, 'inverter', 'Growatt MOD 8KTL3-X', `GRT-${1000 + n}`, 'production', null, completeness, state === 'unattached' ? 'connected' : state, `07/12 ${hh}`, state === 'connected' ? Math.round((2 + rnd() * 6) * 100) / 100 : null),
          ...(phase === 'tri' ? [1, 2, 3] : [1]).map((p) => eq(`PZ-${2000 + n * 3 + p}`, 'pzem', 'PZEM-004T', `PZ-${2000 + n * 3 + p}`, 'consumption', p, completeness, state === 'unattached' ? 'unattached' : state, `07/12 ${hh}`, state === 'connected' ? Math.round((0.2 + rnd()) * 100) / 100 : null)),
        ],
      });
    }
  }
  return out;
}

export const SOURCE_SITES = [...EXPLICIT, ...CORE_REST, ...generate()];
defineSlice('saSources', SOURCE_SITES);
