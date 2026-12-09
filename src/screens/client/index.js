// Screens of the « client » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
// Energy / bills screens of the Client app belong to the « energy » and « bills » families.
import dynamic from 'next/dynamic';

export const screens = {
  'client:': dynamic(() => import('./HomePage')),
  'client:alerte': dynamic(() => import('./AlertPage')),
  'client:assistant': dynamic(() => import('./AssistantPage')),
  'client:maintenances': dynamic(() => import('./MaintenancesPage')),
  'client:demandes': dynamic(() => import('./RequestsPage')),
  'client:compte': dynamic(() => import('./AccountPage')),
};
