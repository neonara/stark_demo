// Pure generators (no store) for the tabs of an organisation's fiche: users and sites.
import { PEOPLE, SITES } from './data';
import type { OrgUserStatus } from '@/types/admin';
import type { SiteStatus } from '@/types/core';
import type { RoleId } from '@/types/roles';
import type { OrgFicheSite, OrgFicheUser, SaOrg } from '@/types/sa';

const FIRST = ['Amine', 'Salma', 'Walid', 'Ines', 'Hatem', 'Rim', 'Slim', 'Sarra', 'Lotfi', 'Dorra', 'Marwen', 'Yosra', 'Chokri', 'Leila', 'Bilel', 'Hanen', 'Kamel', 'Nour', 'Fedi', 'Meriem'];
const LAST = ['Ben Ali', 'Gharbi', 'Mejri', 'Ayari', 'Jlassi', 'Karray', 'Dridi', 'Mnif', 'Saidi', 'Tlili', 'Cherif', 'Nasri', 'Rekik', 'Soussi', 'Haddad', 'Zouari', 'Ferjani', 'Baccouche', 'Mansouri', 'Ouertani'];
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '.');

// role: admin | exploitant | installateur | technicien | client · state: active | disabled | invited
export function usersOf(org: Pick<SaOrg, 'id' | 'adminName' | 'adminPending' | 'adminEmail' | 'techs' | 'clients' | 'users'>): OrgFicheUser[] {
  const out: OrgFicheUser[] = [];
  const push = (name: string, role: RoleId, state: OrgUserStatus = 'active', email?: string) => out.push({ id: `${org.id}-${out.length}`, name, role, state, email: email || `${norm(name)}@exemple.tn`, last: state === 'invited' ? null : `0${(out.length % 7) + 1}/12/2026` });
  if (org.id === 'cap-bon-energie') {
    for (const p of PEOPLE.filter((x) => x.orgId === org.id || x.orgIds?.includes(org.id))) push(p.name, p.role, p.active === false ? 'disabled' : 'active', p.email);
    push('Hela Mansouri', 'exploitant');
    for (const n of ['Hichem Gharbi', 'Nadia Mabrouk', 'Wassim Ennour', 'Sofien Ben Ammar']) push(n, 'client');
    return out;
  }
  push(org.adminName, 'admin', org.adminPending ? 'invited' : 'active', org.adminEmail);
  let i = 0;
  const next = () => `${FIRST[i % FIRST.length]} ${LAST[(i * 7 + 3) % LAST.length]}${i++ >= 20 ? ` ${i}` : ''}`;
  const techs = Math.min(org.techs || 0, org.users - 1);
  const clients = Math.min(org.clients || 0, org.users - 1 - techs);
  const rest = org.users - 1 - techs - clients;
  for (let k = 0; k < rest; k += 1) push(next(), k % 3 === 2 ? 'installateur' : 'exploitant');
  for (let k = 0; k < techs; k += 1) push(next(), 'technicien');
  for (let k = 0; k < clients; k += 1) push(next(), 'client');
  return out;
}

export const siteStatusOf = (s: string): SiteStatus => (({ connected: 'ok', late: 'ok', offline: 'offline', unattached: 'commissioning' } as Record<string, SiteStatus>)[s] || 'ok');
export function coreSitesOf(orgId: string): OrgFicheSite[] {
  return SITES.filter((s) => s.orgId === orgId).map((s) => ({ id: s.id, name: s.name, city: s.city, phase: s.phase === 'Triphasé' ? 'tri' : 'mono', status: s.status }));
}
