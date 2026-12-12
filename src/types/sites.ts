// « Sites » family: per-site extension data, assignment, equipment and the technician / assistant slices.
import type { Measure } from './common';
import type { DataQuality, SitePhase, SiteStatus } from './core';
import type { RoleId } from './roles';

/** A device installed on a site. */
export interface SiteDevice {
  name: string;
  sn: string;
  role: 'inverter' | 'meter' | string;
  /** Phase the device measures (null for the inverter). */
  phase: number | null;
  installed: string;
}
/** Totals of the day in kWh (null = not measured). */
export interface TodayTotals {
  prod: Measure;
  auto: Measure;
  inj: Measure;
  steg: Measure;
}
/** A gap of a site; `k` selects the i18n sentence, the rest are its parameters. */
export interface SiteGap {
  k: string;
  [param: string]: unknown;
}
/** Extension of a core site (map, devices, documents, MES history, today's totals). */
export interface SiteExt {
  quality: DataQuality;
  since: string | null;
  coords: [number, number];
  gov: string;
  street: string | null;
  access: string | null;
  orient: [string, number] | null;
  km: number | null;
  min: number | null;
  commissioning: { date: string; by: string } | null;
  nextMaintenance: string | null;
  clientAccess: boolean;
  sea: string;
  seaM?: number;
  /** `cut` = time of the last measurement (null = no measurement at all). */
  today: { cut: string | null; totals: TodayTotals };
  devices: SiteDevice[];
  /** [state, completeness %, last reception] (null = nothing received yet). */
  srcState: [string, number | null, string | null][];
  gaps: SiteGap[];
  gapsEstimated: boolean;
  /** [i18n key, 'photo' | 'doc', date, size]. */
  docs: [string, string, string, string][];
  /** [step, date, who]. */
  mes: [string, string, string][];
  tech: { km: number | null; intervention?: { time: string; tone: string } | null; mes?: string };
}
/** Kind of an assignable person. */
export type AssigneeKind = 'exploitant' | 'technician' | 'subcontractor';
/** A person (or subcontractor) that can be assigned to a site. */
export interface Assignee {
  id: string;
  name: string;
  kind: AssigneeKind;
  fem?: boolean;
  base?: number;
  week?: number;
  current?: boolean;
  until?: string;
}
/** An intervention request sent from a site. */
export interface SiteRequest {
  id: string;
  siteId: string;
  to: string;
  /** Whether the person was also notified by e-mail. */
  byEmail: boolean;
  by: string;
}
/** The `siteOps` slice. */
export interface SiteOps {
  /** siteId → assigned technician id. */
  technician: Record<string, string>;
  requests: SiteRequest[];
  /** siteId → status before deactivation. */
  prevStatus: Record<string, SiteStatus>;
  /** siteId → deactivation reason. */
  deactivation: Record<string, string>;
}
/** A message of the « Assistant STARK » drawer (admin). */
export interface AssistantMessage {
  id: string;
  from: 'user' | 'ai';
  text?: string;
  kind?: string;
  [extra: string]: unknown;
}
/** The `assistant` slice. */
export interface AssistantState {
  refused: boolean;
  messages: AssistantMessage[] | null;
}
/** Equipment declared when a site is created (`siteEquipment` slice, keyed by site id). */
export interface SiteEquipment {
  inverter: unknown;
  meters: unknown;
  gateway: unknown;
}

/** Kind of canned answer of the « Assistant STARK » drawer. */
export type AssistantIntent = 'technical' | 'human' | 'noAction' | 'bills' | 'tomorrow' | 'underproduction' | 'status' | 'fallback';
/** A suggestion chip of the assistant drawer. */
export interface AssistantSuggestion {
  id: string;
  kind: string;
}
/** Context given to the site actions: the session user, role and organisation. */
export interface SiteActionCtx {
  user?: { name?: string };
  role?: RoleId;
  org?: { id?: string } | null;
}
/** Values of the « Créer un site » modal of the Sites screen. */
export interface NewSiteValues {
  name: string;
  city: string;
  client: string;
  kwc: number | string;
  phase: SitePhase;
}
