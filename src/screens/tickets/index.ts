// Screens of the « tickets » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
import dynamic from 'next/dynamic';

const Tickets = dynamic(() => import('./TicketsPage'));
const Interventions = dynamic(() => import('./InterventionsPage'));

export const screens = {
  'admin:tickets': Tickets,
  'exploitant:tickets': Tickets,
  'installateur:tickets': Tickets,
  'admin:interventions': Interventions,
  'exploitant:interventions': Interventions,
  'technicien:alarmes': dynamic(() => import('./TechAlarmsPage')),
  'technicien:interventions/:interventionId': dynamic(() => import('./TechInterventionPage')),
};
