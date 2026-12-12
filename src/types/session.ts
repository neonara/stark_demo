// Session value returned by useSession(role) and provided by <SessionProvider>.
import type { Org, Person, Site } from './core';
import type { RoleConfig, RoleId, RoleUser } from './roles';

/** The connected user: the design user of the role overlaid with the matching person of the store (every role's demo user is in the `people` seed). */
export type SessionUser = RoleUser & Person;

/** Who is looking (role → fictitious user), in which organisation, and what the account may do. */
export interface Session {
  role: RoleId;
  cfg: RoleConfig;
  user: SessionUser;
  org: Org | null;
  orgs: Org[];
  /** Trial over (or ?etat=lecture-seule): write controls stay visible but disabled. */
  readOnly: boolean;
  canWrite: boolean;
  /** Calendar days left of the trial (0 = last day), null when not in trial. */
  trialDaysLeft: number | null;
  /** Sites the role may see. */
  perimeter: Site[];
}
