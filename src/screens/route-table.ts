// Canonical list of every app route (derived from scripts/route-map.mjs).
//   role   : one of ROLE_IDS
//   path   : segments under /v2/<role>/ ('' = index); ':param' = dynamic segment
//   family : which screens/<family>/ folder owns it
//   title  : i18n key (common namespace) shown in the header / <title>
//   states : values accepted by ?etat= (variant screens are STATES of this route)
//   views  : values accepted by ?vue=, tabs: values accepted by ?onglet=
//   params : () => [{ param: 'value' }, …] to enumerate dynamic segments for static generation
import type { RoleId } from '@/types/roles';
import { SITES } from '@/mocks/data';
import { ORG_IDS } from '@/mocks/saOrgIds';

/** One app route. `params` enumerates the values of its ':param' segments (static generation + validation). */
export interface RouteEntry {
  role: RoleId;
  path: string;
  family: string;
  title: string;
  states?: string[];
  views?: string[];
  tabs?: string[];
  drawers?: string[];
  params?: () => Record<string, string>[];
}

const R = (role: RoleId, path: string, family: string, title: string, extra: Partial<RouteEntry> = {}): RouteEntry => ({ role, path, family, title, ...extra });
const siteIds = () => SITES.map((s) => ({ siteId: s.id }));

export const ROUTE_TABLE: RouteEntry[] = [
  // Super Admin
  R('super-admin', '', 'super-admin', 'nav.super-admin.dashboard'),
  R('super-admin', 'organisations', 'super-admin', 'nav.super-admin.organisations'),
  R('super-admin', 'organisations/nouvelle', 'super-admin', 'titles.newOrganisation'),
  R('super-admin', 'organisations/:orgId', 'super-admin', 'titles.organisation', { params: () => ORG_IDS.map((orgId) => ({ orgId })) }),
  R('super-admin', 'referentiels', 'super-admin', 'nav.super-admin.referentials'),
  R('super-admin', 'support', 'support', 'nav.super-admin.support'),
  R('super-admin', 'ia', 'super-admin', 'nav.super-admin.ai', { tabs: ['configuration', 'sous-traitants'] }),
  R('super-admin', 'acces', 'logs', 'nav.super-admin.access'),
  R('super-admin', 'audit', 'logs', 'nav.super-admin.audit'),
  // Admin client
  R('admin', '', 'admin', 'nav.admin.dashboard'),
  R('admin', 'energie', 'energy', 'nav.admin.energy'),
  R('admin', 'sites', 'sites', 'nav.admin.sites', { views: ['liste', 'carte'], drawers: ['assistant'] }),
  R('admin', 'sites/nouveau', 'sites', 'titles.newSite'),
  R('admin', 'sites/:siteId', 'sites', 'titles.siteFile', { params: siteIds }),
  R('admin', 'utilisateurs', 'admin', 'nav.admin.users'),
  R('admin', 'tickets', 'tickets', 'nav.admin.tickets'),
  R('admin', 'interventions', 'tickets', 'nav.admin.interventions'),
  R('admin', 'planning', 'planning', 'nav.admin.planning'),
  R('admin', 'factures', 'bills', 'nav.admin.bills'),
  R('admin', 'rapports', 'planning', 'nav.admin.reports'),
  R('admin', 'support', 'support', 'nav.admin.support'),
  R('admin', 'codes-alarme', 'alarmcodes', 'nav.admin.alarmCodes'),
  R('admin', 'ia', 'admin', 'nav.admin.ai'),
  R('admin', 'acces', 'logs', 'nav.admin.access'),
  R('admin', 'audit', 'logs', 'nav.admin.audit'),
  R('admin', 'organisation', 'admin', 'nav.admin.organisation'),
  R('admin', 'explorateur', 'energy', 'titles.explorer'),
  R('admin', 'mode-expert', 'admin', 'titles.expertRules'),
  R('admin', 'langues', 'admin', 'titles.languages'),
  // Exploitant
  R('exploitant', '', 'exploitant', 'nav.exploitant.dashboard'),
  R('exploitant', 'energie', 'energy', 'nav.exploitant.energy'),
  R('exploitant', 'sites', 'sites', 'nav.exploitant.sites', { views: ['liste', 'carte'] }),
  R('exploitant', 'sites/nouveau', 'sites', 'titles.newSite'),
  R('exploitant', 'sites/:siteId', 'sites', 'titles.siteFile', { params: siteIds }),
  R('exploitant', 'equipe', 'exploitant', 'nav.exploitant.team'),
  R('exploitant', 'tickets', 'tickets', 'nav.exploitant.tickets'),
  R('exploitant', 'interventions', 'tickets', 'nav.exploitant.interventions'),
  R('exploitant', 'planning', 'planning', 'nav.exploitant.planning'),
  R('exploitant', 'validation-mes', 'exploitant', 'nav.exploitant.mesValidation'),
  R('exploitant', 'factures', 'bills', 'nav.exploitant.bills'),
  R('exploitant', 'controle-donnees', 'exploitant', 'nav.exploitant.dataControl'),
  R('exploitant', 'rapports', 'planning', 'nav.exploitant.reports'),
  R('exploitant', 'acces', 'logs', 'nav.exploitant.access'),
  R('exploitant', 'support', 'support', 'nav.exploitant.support'),
  R('exploitant', 'codes-alarme', 'alarmcodes', 'nav.exploitant.alarmCodes'),
  // Installateur
  R('installateur', '', 'installateur', 'nav.installateur.dashboard'),
  R('installateur', 'clients', 'installateur', 'nav.installateur.clients'),
  R('installateur', 'sites', 'sites', 'nav.installateur.sites', { views: ['liste', 'carte'] }),
  R('installateur', 'sites/nouveau', 'sites', 'titles.newSite'),
  R('installateur', 'sites/:siteId', 'sites', 'titles.siteFile', { params: siteIds }),
  R('installateur', 'mise-en-service', 'installateur', 'nav.installateur.commissioning'),
  R('installateur', 'tickets', 'tickets', 'nav.installateur.tickets'),
  R('installateur', 'planning', 'planning', 'nav.installateur.planning'),
  R('installateur', 'energie', 'energy', 'nav.installateur.energy'),
  R('installateur', 'rapports', 'planning', 'nav.installateur.reports'),
  R('installateur', 'support', 'support', 'nav.installateur.support'),
  R('installateur', 'codes-alarme', 'alarmcodes', 'nav.installateur.alarmCodes'),
  // Technicien (phone)
  R('technicien', '', 'technicien', 'nav.technicien.today'),
  R('technicien', 'alarmes', 'tickets', 'nav.technicien.alarms'),
  R('technicien', 'planning', 'planning', 'nav.technicien.planning'),
  R('technicien', 'sites', 'sites', 'nav.technicien.sites'),
  R('technicien', 'plus', 'technicien', 'nav.technicien.more', { states: ['organisation'] }),
  R('technicien', 'interventions/:interventionId', 'tickets', 'titles.intervention', { params: () => [{ interventionId: 'int-2041' }, { interventionId: 'int-2042' }, { interventionId: 'int-2043' }] }),
  R('technicien', 'explorateur', 'energy', 'titles.explorer'),
  // Client (phone)
  R('client', '', 'client', 'nav.client.home'),
  R('client', 'energie', 'energy', 'nav.client.energy'),
  R('client', 'facture', 'bills', 'nav.client.bill', { states: ['vide', 'chargement', 'erreur', 'lecture-seule', 'report-en-attente', 'comparee'] }),
  R('client', 'facture/report', 'bills', 'titles.addReport'),
  R('client', 'demandes', 'client', 'nav.client.requests'),
  R('client', 'maintenances', 'client', 'titles.maintenances'),
  R('client', 'alerte', 'client', 'titles.alert'),
  R('client', 'assistant', 'client', 'titles.assistant'),
  R('client', 'compte', 'client', 'nav.client.account'),
];
