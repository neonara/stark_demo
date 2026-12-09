// Screens of the « super-admin » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params } — see docs/CONVENTIONS.md.
// (energie, factures, support, acces, audit of the Super Admin are shared pages owned by other streams)
import dynamic from 'next/dynamic';

export const screens = {
  'super-admin:': dynamic(() => import('./DashboardPage')),
  'super-admin:organisations': dynamic(() => import('./OrganisationsPage')),
  'super-admin:organisations/nouvelle': dynamic(() => import('./CreateOrganisationPage')),
  'super-admin:organisations/:orgId': dynamic(() => import('./OrganisationFichePage')),
  'super-admin:sources': dynamic(() => import('./SourcesPage')),
  'super-admin:referentiels': dynamic(() => import('./ReferentielsPage')),
  'super-admin:ia': dynamic(() => import('./IaPage')),
};
