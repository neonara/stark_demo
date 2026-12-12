// Roles, shells and menus (labels / phase tags / icons copied from the design nav).
// Labels are i18n keys in locales/<lng>/common.json under `nav.<role>.<key>`.

import type { IconName } from './icons';
import type { MenuItem, RoleConfig, RoleId } from '@/types/roles';

export const ROLE_IDS: RoleId[] = ['super-admin', 'admin', 'exploitant', 'installateur', 'technicien', 'client'];

const item = (key: string, slug: string, icon: IconName, phase = ''): MenuItem => ({ key, slug, icon, phase });

export const ROLES: Record<RoleId, RoleConfig> = {
  'super-admin': {
    id: 'super-admin', shell: 'desktop', base: '/v2/super-admin',
    user: { name: 'Yassine Belhaj', initials: 'YB', email: 'yassine.belhaj@exemple.tn', roleKey: 'roles.superAdmin' },
    scope: 'platform', // header shows « Toutes les organisations ▾ »
    menu: [
      item('dashboard', '', 'dash'), item('organisations', 'organisations', 'org'),
      item('referentials', 'referentiels', 'book', 'P2'),
      item('support', 'support', 'help', 'P2'), item('ai', 'ia', 'spark', 'W7'), item('access', 'acces', 'log'), item('audit', 'audit', 'shield'),
    ],
  },
  admin: {
    id: 'admin', shell: 'desktop', base: '/v2/admin',
    user: { name: 'Sana Ferchichi', initials: 'SF', email: 'sana.ferchichi@exemple.tn', roleKey: 'roles.admin' },
    menu: [
      item('dashboard', '', 'home'), item('energy', 'energie', 'zap'), item('sites', 'sites', 'panel'), item('users', 'utilisateurs', 'users'),
      item('tickets', 'tickets', 'ticket', 'P2'), item('interventions', 'interventions', 'wrench', 'P2'), item('planning', 'planning', 'cal', 'P2'),
      item('bills', 'factures', 'receipt', 'P2'), item('reports', 'rapports', 'report', 'P2'), item('alarmCodes', 'codes-alarme', 'bell'), item('support', 'support', 'help', 'P2'),
      item('ai', 'ia', 'sparkSm', 'W7'), item('access', 'acces', 'log'), item('audit', 'audit', 'shield'), item('organisation', 'organisation', 'org'),
    ],
    expertMenu: [item('explorer', 'explorateur', 'data', 'β')],
  },
  exploitant: {
    id: 'exploitant', shell: 'desktop', base: '/v2/exploitant',
    user: { name: 'Med Trabelsi', initials: 'MT', email: 'med.trabelsi@exemple.tn', roleKey: 'roles.exploitant' },
    menu: [
      item('dashboard', '', 'home'), item('energy', 'energie', 'zap'), item('sites', 'sites', 'panel'), item('team', 'equipe', 'users'),
      item('tickets', 'tickets', 'ticket', 'P2'), item('interventions', 'interventions', 'wrench', 'P2'), item('planning', 'planning', 'cal', 'P2'),
      item('mesValidation', 'validation-mes', 'check', 'P2'), item('bills', 'factures', 'receipt', 'P2'), item('dataControl', 'controle-donnees', 'data'),
      item('reports', 'rapports', 'report', 'P2'), item('alarmCodes', 'codes-alarme', 'bell'), item('access', 'acces', 'log'), item('support', 'support', 'help', 'P2'),
    ],
  },
  installateur: {
    id: 'installateur', shell: 'desktop', base: '/v2/installateur',
    user: { name: 'Anis Bouzid', initials: 'AB', email: 'anis.bouzid@exemple.tn', roleKey: 'roles.installateur' },
    menu: [
      item('dashboard', '', 'home'), item('clients', 'clients', 'users'), item('sites', 'sites', 'panel'), item('commissioning', 'mise-en-service', 'check', 'P2'),
      item('tickets', 'tickets', 'ticket', 'P2'), item('planning', 'planning', 'cal', 'P2'), item('energy', 'energie', 'zap'),
      item('reports', 'rapports', 'report', 'P2'), item('alarmCodes', 'codes-alarme', 'bell'), item('support', 'support', 'help', 'P2'),
    ],
  },
  technicien: {
    id: 'technicien', shell: 'phone', theme: 'light', base: '/v2/technicien',
    user: { name: 'Karim Jebali', initials: 'KJ', email: 'karim.jebali@exemple.tn', roleKey: 'roles.technicien' },
    tabs: [
      item('today', '', 'home'), item('alarms', 'alarmes', 'bell'), item('planning', 'planning', 'cal'), item('sites', 'sites', 'pin'), item('more', 'plus', 'more'),
    ],
  },
  client: {
    id: 'client', shell: 'phone', theme: 'dark', base: '/v2/client',
    user: { name: 'Rania Toumi', initials: 'RT', email: 'rania.toumi@exemple.tn', roleKey: 'roles.client' },
    tabs: [
      item('home', '', 'home'), item('energy', 'energie', 'zap'), item('bill', 'facture', 'receipt'), item('requests', 'demandes', 'ticket'), item('account', 'compte', 'user'),
    ],
  },
};

export const isRole = (r: string): r is RoleId => (ROLE_IDS as string[]).includes(r);
export const hrefFor = (role: RoleId, slug = '') => ROLES[role].base + (slug ? '/' + slug : '');
/** active tab/menu item for a pathname (longest slug prefix wins) */
export function activeItem(role: RoleId, pathname: string): MenuItem | null {
  const r = ROLES[role];
  const list = r.menu || r.tabs!; // every role has a desktop menu or phone tabs
  const rest = pathname.replace(r.base, '').replace(/^\//, '').split('/')[0];
  return list.find((i) => i.slug === rest) || (rest === '' ? list[0] : null) || (r.expertMenu || []).find((i) => i.slug === rest) || null;
}
