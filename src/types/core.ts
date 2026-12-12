// Core entities of the client store: organisations, people, sites, audit trail, preferences.
import type { IsoDay, IsoDateTime, Lang } from './common';
import type { RoleId } from './roles';

/** Kind of core organisation. */
export type OrgKind = 'exploitant' | 'installateur';
/** Lifecycle of an organisation: 15-day trial, then read-only; only the Super Admin changes it. */
export type OrgStatus = 'trial' | 'active' | 'read-only' | 'suspended';

/** An organisation of the core `orgs` slice (the Super Admin list is `SaOrg`). */
export interface Org {
  id: string;
  name: string;
  kind: OrgKind;
  status: OrgStatus;
  trialEndsAt: IsoDay | null;
  trialDays?: number;
  contact: string;
}

/** A fictitious person of the core `people` slice. */
export interface Person {
  id: string;
  name: string;
  role: RoleId;
  /** Active organisation (null for the Super Admin). */
  orgId: string | null;
  /** Every organisation a technician works for. */
  orgIds?: string[];
  email: string;
  tel?: string;
  /** false = disabled account. */
  active?: boolean;
  /** Client accounts: the sites the client owns. */
  siteIds?: string[];
  createdBy?: string;
  invited?: boolean;
}

/** Operating status of a site. */
export type SiteStatus = 'ok' | 'fault' | 'offline' | 'commissioning' | 'disabled';
/** Data completeness of a site. */
export type DataQuality = 'complete' | 'estimated' | 'missing';
/** Electrical phase of a site as written in the core data. */
export type SitePhase = 'Triphasé' | 'Monophasé';

/** A solar installation of the core `sites` slice; the ids drive each role's perimeter. */
export interface Site {
  id: string;
  name: string;
  city: string;
  /** Client name as displayed. */
  client: string;
  kwc: number;
  phase: SitePhase;
  status: SiteStatus;
  /** Production of the day in kWh (null = no data yet). */
  prod: number | null;
  /** Last measure, « 07/12 14:45 ». */
  last: string;
  quality: DataQuality;
  orgId: string;
  exploitantId: string;
  installerId: string | null;
  technicienIds: string[];
  address?: string;
  createdAt?: IsoDateTime;
  clientId?: string | null;
}

/** One line of the append-only audit trail written by logAudit(). */
export interface AuditEntry {
  id: string;
  /** Display date-time. */
  at: string;
  /** Epoch milliseconds. */
  ts: number;
  /** Undefined when the caller had no user name. */
  actor?: string;
  role?: RoleId;
  action: string;
  target?: string;
  detail: string;
}

/** Input of logAudit(). */
export interface AuditInput {
  actor?: string;
  role?: RoleId;
  action: string;
  target?: string;
  detail?: string;
}

/** Interface preferences of the `prefs` slice. */
export interface Prefs {
  expert: boolean;
  lang: Lang;
}

/** What a Super Admin status change did to the trial. */
export type OrgStatusChangeKind = OrgStatus | 'extend';

/** One entry of the `orgStatusLog` slice (a status change is always written with a reason). */
export interface OrgStatusLogEntry {
  id: string;
  orgId: string;
  orgName: string;
  from: OrgStatus;
  to: OrgStatus;
  kind: OrgStatusChangeKind;
  reason: string;
  days: number | null;
  trialEndsAt: IsoDay | null;
  informAdmin: boolean;
  actor: string;
  at: IsoDateTime;
  ts: number;
}

/** Result of the mock authenticate(): the person, or why the login failed. */
/** Why a login failed. */
export type AuthFailureReason = 'invalid' | 'suspended';
/**
 * Result of the mock authenticate(): the person, or why the login failed. Discriminated on `ok`; the absent
 * member is declared `?: undefined` so `r.reason` / `r.person` also read safely without strictNullChecks narrowing.
 */
export type AuthResult =
  | { ok: true; person: Person; reason?: undefined }
  | { ok: false; reason: AuthFailureReason; person?: undefined };
