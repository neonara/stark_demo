'use client';
// Session = who is looking (role → fictitious user) + which organisation + what it may do.
//   useSession(role) → { user, org, readOnly, canWrite, trialDaysLeft, perimeter }
// Business rules enforced here:
//   • each role sees only its perimeter (admin: org · exploitant: assigned sites ·
//     installateur: sites he installed · technicien: his sites in the chosen org · client: his site)
//   • 15-day trial, then READ-ONLY; write controls stay visible but disabled
//     (tooltip « Compte en lecture seule »). Only the Super Admin changes an org status, with a reason.
import { createContext, useContext, useMemo } from 'react';
import { useSlice } from '@/mocks/store';
import { ROLES } from '@/config/roles';
import { useQueryParam } from './query';
import { NOW_ISO } from './clock';
import type { Org, Person, Site } from '@/types/core';
import type { RoleId } from '@/types/roles';
import type { Session } from '@/types/session';

export const READ_ONLY_TITLE = 'Compte en lecture seule'; // overridden by i18n at the call site (common:readOnly)

const Ctx = createContext<Session | null>(null);
export const SessionProvider = Ctx.Provider;
/** The session of the enclosing <RoleShell>: every /v2/<role> screen renders inside one (shared UI that may render outside keeps `ctx?.`). */
export const useRoleCtx = (): Session => useContext(Ctx)!;

export function trialDaysLeft(org: Org | null | undefined) {
  if (!org || org.status !== 'trial' || !org.trialEndsAt) return null;
  // Calendar days between "today" (Africa/Tunis) and the trial end date: 0 = last day.
  const today = NOW_ISO.slice(0, 10);
  const diff = (Date.parse(org.trialEndsAt + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000;
  return Math.max(0, Math.round(diff));
}

export function sitesInPerimeter(role: RoleId, sites: Site[], people: Person[], userId: string, orgId: string | null | undefined): Site[] {
  const me = people.find((p) => p.id === userId);
  switch (role) {
    case 'super-admin': return []; // RGPD: no company data in the Super Admin perimeter
    case 'admin': return sites.filter((s) => s.orgId === orgId);
    case 'exploitant': return sites.filter((s) => s.orgId === orgId && s.exploitantId === userId);
    case 'installateur': return sites.filter((s) => s.installerId === userId);
    case 'technicien': return sites.filter((s) => s.orgId === orgId && (s.technicienIds || []).includes(userId));
    case 'client': return sites.filter((s) => (me?.siteIds || []).includes(s.id));
    default: return [];
  }
}

const USER_ID: Record<RoleId, string> = { 'super-admin': 'u-yassine', admin: 'u-sana', exploitant: 'u-med', installateur: 'u-anis', technicien: 'u-karim', client: 'u-rania' };

export function useSession(role: RoleId): Session {
  const [orgs] = useSlice('orgs');
  const [people] = useSlice('people');
  const [sites] = useSlice('sites');
  const [etat] = useQueryParam('etat');
  return useMemo(() => {
    const userId = USER_ID[role];
    const me = people.find((p) => p.id === userId)!; // every role's demo user is in the people seed (never removed)
    const cfg = ROLES[role];
    const org = orgs.find((o) => o.id === me?.orgId) || null;
    // ?etat=lecture-seule forces the read-only scenario (design variants must stay reachable)
    const readOnly = role !== 'super-admin' && (etat === 'lecture-seule' || org?.status === 'read-only');
    return {
      role, cfg, user: { ...cfg.user, ...me }, org, orgs, readOnly, canWrite: !readOnly,
      trialDaysLeft: trialDaysLeft(org),
      perimeter: sitesInPerimeter(role, sites, people, userId, org?.id),
    };
  }, [role, orgs, people, sites, etat]);
}
