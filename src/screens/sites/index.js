// Screens of the « sites » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
// Sites list / fiche site are ONE component each, shared by admin · exploitant · installateur (prop `role`).
import dynamic from 'next/dynamic';

const SitesPage = dynamic(() => import('./SitesPage'));
const SiteFile = dynamic(() => import('./SiteFile'));
const TechSitesPage = dynamic(() => import('./TechSitesPage'));
const NewSitePage = dynamic(() => import('./NewSitePage'));

export const screens = {
  'admin:sites': SitesPage,
  'exploitant:sites': SitesPage,
  'installateur:sites': SitesPage,
  'technicien:sites': TechSitesPage,
  // « Créer un site » : ONE form shared by admin · exploitant · installateur
  'admin:sites/nouveau': NewSitePage,
  'exploitant:sites/nouveau': NewSitePage,
  'installateur:sites/nouveau': NewSitePage,
  'admin:sites/:siteId': SiteFile,
  'exploitant:sites/:siteId': SiteFile,
  'installateur:sites/:siteId': SiteFile,
};
