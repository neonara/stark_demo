// Screens of the « super-admin » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Each page component receives { role, params } — see docs/CONVENTIONS.md.
// RGPD: the Super Admin only sees organisation records, platform counts and STEG tariffs (see scripts/rgpd-check.mjs).
import dynamic from 'next/dynamic';

export const screens = {
  'super-admin:': dynamic(() => import('./DashboardPage')),
  'super-admin:organisations': dynamic(() => import('./OrganisationsPage')),
  'super-admin:organisations/nouvelle': dynamic(() => import('./CreateOrganisationPage')),
  'super-admin:organisations/:orgId': dynamic(() => import('./OrganisationFichePage')),
  'super-admin:referentiels': dynamic(() => import('./ReferentielsPage')),
  'super-admin:ia': dynamic(() => import('./IaPage')),
};
