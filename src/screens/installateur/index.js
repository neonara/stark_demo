// Screens of the « installateur » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params, session } — see docs/CONVENTIONS.md.
import dynamic from 'next/dynamic';

export const screens = {
  'installateur:': dynamic(() => import('./DashboardPage')),
  'installateur:clients': dynamic(() => import('./ClientsPage')),
  'installateur:sites/nouveau': dynamic(() => import('./NewSitePage')),
  'installateur:mise-en-service': dynamic(() => import('./CommissioningPage')),
};
