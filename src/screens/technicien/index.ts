// Screens of the « technicien » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
// Alarms / planning / sites / interventions / explorer of the Technicien app belong to other families.
import dynamic from 'next/dynamic';

export const screens = {
  'technicien:': dynamic(() => import('./TasksPage')),
  'technicien:plus': dynamic(() => import('./MorePage')),
};
