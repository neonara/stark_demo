// Pure fictitious data (no store, safe to import from server code such as the route table).
// Every person is fictitious with an @exemple.tn address. No real URLs / keys / secrets.
// Screens own their domain data in their own src/mocks/<domain>.js and reference these ids.

import type { Org, Person, Site } from '@/types/core';

export const ORGS: Org[] = [
  { id: 'cap-bon-energie', name: 'Cap Bon Énergie', kind: 'exploitant', status: 'trial', trialEndsAt: '2026-12-08', trialDays: 15, contact: 'contact@exemple.tn' },
  { id: 'djerba-sun-install', name: 'Djerba Sun Install', kind: 'installateur', status: 'active', trialEndsAt: null, contact: 'contact.djerba@exemple.tn' },
  { id: 'sahel-solaire-services', name: 'Sahel Solaire Services', kind: 'exploitant', status: 'active', trialEndsAt: null, contact: 'contact.sahel@exemple.tn' },
];

export const PEOPLE: Person[] = [
  { id: 'u-yassine', name: 'Yassine Belhaj', role: 'super-admin', orgId: null, email: 'yassine.belhaj@exemple.tn' },
  { id: 'u-sana', name: 'Sana Ferchichi', role: 'admin', orgId: 'cap-bon-energie', email: 'sana.ferchichi@exemple.tn' },
  { id: 'u-med', name: 'Med Trabelsi', role: 'exploitant', orgId: 'cap-bon-energie', email: 'med.trabelsi@exemple.tn' },
  { id: 'u-anis', name: 'Anis Bouzid', role: 'installateur', orgId: 'cap-bon-energie', email: 'anis.bouzid@exemple.tn' },
  { id: 'u-karim', name: 'Karim Jebali', role: 'technicien', orgId: 'cap-bon-energie', orgIds: ['cap-bon-energie', 'djerba-sun-install'], email: 'karim.jebali@exemple.tn' },
  { id: 'u-sami', name: 'Sami Bouaziz', role: 'technicien', orgId: 'cap-bon-energie', email: 'sami.bouaziz@exemple.tn' },
  { id: 'u-nizar', name: 'Nizar Belhaj', role: 'technicien', orgId: 'cap-bon-energie', email: 'nizar.belhaj@exemple.tn', active: false },
  { id: 'u-rania', name: 'Rania Toumi', role: 'client', orgId: 'cap-bon-energie', email: 'rania.toumi@exemple.tn', siteIds: ['dar-kelibia'] },
];

// The 7 sites of « Cap Bon Énergie » as shown in the design (Sites list).
// installerId / exploitantId / technicienIds drive the PERIMETER of each role.
export const SITES: Site[] = [
  { id: 'villa-hammamet', name: 'Villa Hammamet', city: 'Hammamet', client: 'Famille Gharbi', kwc: 10, phase: 'Triphasé', status: 'offline', prod: 19.8, last: '07/12 11:35', quality: 'missing', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-karim'] },
  { id: 'maison-korba', name: 'Maison Korba', city: 'Korba', client: 'Famille Mabrouk', kwc: 10, phase: 'Triphasé', status: 'fault', prod: 21.4, last: '07/12 14:45', quality: 'complete', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-karim'] },
  { id: 'residence-nabeul-centre', name: 'Résidence Nabeul Centre', city: 'Nabeul', client: 'Syndic Ennour', kwc: 15, phase: 'Triphasé', status: 'ok', prod: 58.2, last: '07/12 14:45', quality: 'complete', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-karim', 'u-sami'] },
  { id: 'ferme-grombalia', name: 'Ferme Grombalia', city: 'Grombalia', client: 'Ferme Ben Ammar', kwc: 8, phase: 'Triphasé', status: 'ok', prod: 30.1, last: '07/12 14:45', quality: 'complete', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-sami'] },
  { id: 'dar-kelibia', name: 'Dar Kélibia', city: 'Kélibia', client: 'Famille Toumi', kwc: 6, phase: 'Monophasé', status: 'ok', prod: 24.6, last: '07/12 14:45', quality: 'complete', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-karim'] },
  { id: 'atelier-menzel-temime', name: 'Atelier Menzel Temime', city: 'Menzel Temime', client: 'Atelier Sassi', kwc: 6, phase: 'Monophasé', status: 'ok', prod: 22.9, last: '07/12 14:45', quality: 'complete', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-sami'] },
  { id: 'kiosque-soliman', name: 'Kiosque Soliman', city: 'Soliman', client: 'Kiosque Hamdi', kwc: 3, phase: 'Monophasé', status: 'commissioning', prod: null, last: '07/12 14:30', quality: 'missing', orgId: 'cap-bon-energie', exploitantId: 'u-med', installerId: 'u-anis', technicienIds: ['u-karim'] },
];
