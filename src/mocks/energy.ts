'use client';
// Energy domain (client-only: registers slices). Pure curves/series live in energy-data.js / energy-explorer.js.
import { defineSlice } from './store';

export * from './energy-data';

/** views saved from the data explorer (« Mes vues 2 ») — the owner is the connected user of the role */
defineSlice('energyViews', [
  { id: 'v1', name: 'Puissances et tensions · 24 h', siteId: 'villa-hammamet', measureIds: ['acPower', 'activePower', 'voltage'], phases: [1, 2], period: '24h', owner: 'u-sana' },
  { id: 'v2', name: 'Production onduleur · 7 jours', siteId: 'residence-nabeul-centre', measureIds: ['acPower', 'dayEnergy'], phases: ['total'], period: '7d', owner: 'u-sana' },
]);
