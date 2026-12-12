// Super Admin: organisations of the platform, AI configuration, sub-processors, STEG tariff grids.
import type { IsoDay, IsoDateTime } from './common';
import type { OrgStatus, OrgStatusLogEntry, SiteStatus } from './core';
import type { OrgUserStatus } from './admin';
import type { RoleId } from './roles';

/** B2B (company) or B2C (individuals) organisation type. */
export type SaOrgType = 'B2B' | 'B2C';
/** Whether an organisation has the AI assistant enabled. */
export type SaOrgAi = 'on' | 'off';

/** An entry of an organisation history (creation, trial reminders…). */
export interface SaOrgHistory {
  id: string;
  key: string;
  days?: number;
  n?: number;
  ts: IsoDateTime;
  by: string;
  tone?: string;
}
/** An internal note about an organisation. */
export interface SaOrgNote {
  id: string;
  text: string;
  by: string;
  ts: IsoDateTime;
}

/** An organisation as managed by the Super Admin (`saOrgs` slice). */
export interface SaOrg {
  id: string;
  name: string;
  type: SaOrgType;
  status: OrgStatus;
  createdAt: IsoDay;
  adminName: string;
  adminEmail: string;
  adminPending: boolean;
  trialEndsAt: IsoDay | null;
  expiredAt: IsoDay | null;
  trialDays: number | null;
  sites: number;
  users: number;
  /** Production of the last 30 days in kWh (null = no data). */
  prod30: number | null;
  gov: string;
  city: string;
  offline: number;
  techs: number;
  clients: number;
  taxId: string;
  address: string;
  phone: string;
  history: SaOrgHistory[];
  notes: SaOrgNote[];
  ai: SaOrgAi;
  aiCalls: number;
  commissioning?: number;
  contactName?: string;
  contactEmail?: string;
}

/** Form values of « Créer une organisation ». */
export interface CreateOrgForm {
  name: string;
  type: SaOrgType;
  adminFirst: string;
  adminLast: string;
  adminEmail: string;
  trialDays?: number | string;
  gov: string;
  city?: string;
  taxId?: string;
  phone: string;
  contactName?: string;
  contactEmail?: string;
  note?: string;
}

/** Input of changeOrgStatus(). */
export interface ChangeOrgStatusInput {
  orgId: string;
  to: OrgStatus;
  reason: string;
  days?: number | string;
  informAdmin?: boolean;
  actor?: string;
}

/** AI features the Super Admin can switch on platform-wide. */
export type AiFeature = 'chat' | 'alertGuide' | 'billExplain' | 'reportSummary';
/** Per-organisation AI row (limit null = unlimited, active / refused null when not allowed). */
export interface SaAiOrg {
  id: string;
  allowed: boolean;
  active: number | null;
  refused: number | null;
  limit: number | null;
}
/** The `saAi` slice. */
export interface SaAiState {
  platform: boolean;
  features: Record<AiFeature, boolean>;
  retention: string;
  humanTo: string;
  language: string;
  orgs: SaAiOrg[];
  usage: { d: string; n: number }[];
  novemberMessages: number;
  humanRate: number;
}

/** Status of a sub-processor. */
export type SubStatus = 'active' | 'review' | 'withdrawn';
/** A sub-processor of the register (`saSubs` slice). */
export interface SaSub {
  id: string;
  name: string;
  service: string;
  data: string[];
  country: string;
  transfer: boolean;
  safeguards: string;
  authorityRef: string;
  agreement: { date: IsoDay; file: string } | null;
  status: SubStatus;
  reviewedAt?: IsoDay | null;
  reviewDue?: IsoDay | null;
  withdrawReason?: string;
  [extra: string]: unknown;
}

/** Status of a STEG tariff grid. */
export type TariffStatus = 'upcoming' | 'active' | 'archived';
/** One tranche of a STEG grid; values are placeholders until the official schedule is entered. */
export interface SaTariffTranche {
  from: number;
  to: number | null;
  price: string;
}
/** A STEG regulatory tariff grid (`saTariffs` slice). */
export interface SaTariff {
  id: string;
  name: string;
  status: TariffStatus;
  /** Effective date. */
  effect: IsoDay;
  tranches: SaTariffTranche[];
  fixed: string;
  contributions: string;
  vat: string;
  injection: string;
}

/** A line of the Super Admin dashboard activity feed. */
export interface SaActivity {
  id: string;
  kind: string;
  title: string;
  who: string;
  extra?: { days: number };
  when: { key: string; n?: number; at?: string; h?: number; m?: number };
}

/** Platform-wide production figures for a period (`PERIODS` of the Super Admin dashboard). */
export interface SaPeriodFigure {
  prod: number;
  delta: number;
}
/** Collection health of the Super Admin dashboard. */
export interface SaCollect {
  growatt: string;
  pzemConnected: number;
  pzemTotal: number;
  calc: string;
  last: string;
}
/** Result of changeOrgStatus(): the log entry, or why it was refused. */
export type ChangeOrgStatusResult =
  | { ok: true; entry: OrgStatusLogEntry; trialEndsAt: IsoDay | null }
  | { ok: false; error: 'reason' | 'org' };
/** Chart period of the Super Admin dashboard. */
export type SaChartPeriod = 'jour' | 'semaine' | 'mois' | 'annee' | string;

/** A user listed in the « Utilisateurs » tab of an organisation fiche. */
export interface OrgFicheUser {
  id: string;
  name: string;
  role: RoleId;
  state: OrgUserStatus;
  email: string;
  /** Last login date, null when invited. */
  last: string | null;
}
/** A site listed in the « Sites » tab of an organisation fiche. */
export interface OrgFicheSite {
  id: string;
  name: string;
  city: string;
  phase: 'tri' | 'mono';
  status: SiteStatus;
}
