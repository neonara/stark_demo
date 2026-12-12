// « Work » domain: tickets, interventions (office list) and technician work sheets (jobs).
import type { IsoDay, IsoDateTime, I18nKey } from './common';

/** Ticket severity. */
export type Severity = 'critical' | 'major' | 'minor' | 'info';
/** Ticket workflow status. */
export type TicketStatus = 'new' | 'assigned' | 'in_progress' | 'waiting' | 'planned' | 'closed';
/** What opened the ticket. */
export type TicketKind = 'autoAlarm' | 'noData' | 'dataCheck' | 'client' | 'meter' | 'request' | 'manual';
/** Where the ticket comes from. */
export type TicketSource = 'client' | 'alarm' | 'manual';

/** One step of a ticket timeline. */
export interface TicketEvent {
  k: 'alarm' | 'opened' | 'assigned' | 'started' | 'waiting' | 'planned' | 'closed' | string;
  at: IsoDateTime;
  /** Detail: an « @ » i18n key or free text. */
  sub?: string;
  /** Person id. */
  who?: string;
  /** Display name of the author (events written by the screens). */
  by?: string;
}

/** A comment typed on a ticket. */
export interface TicketComment {
  id?: string;
  by?: string;
  at?: IsoDateTime;
  text: string;
  [extra: string]: unknown;
}

/** A ticket of the `tickets` slice. Texts starting with « @ » are i18n keys of the `tickets` namespace. */
export interface Ticket {
  id: string;
  ref: string;
  title: I18nKey | string;
  kind: TicketKind;
  severity: Severity;
  siteId: string;
  status: TicketStatus;
  /** Person id of the assigned technician. */
  assignee: string | null;
  openedAt: IsoDateTime;
  closedAt?: IsoDateTime;
  plannedFor?: IsoDay;
  alarm: boolean;
  warranty?: boolean;
  device: string | null;
  info: string | null;
  note?: string;
  /** Text typed when the ticket was created. */
  description?: string;
  /** Mandatory note written when the ticket is closed. */
  resolution?: string;
  events: TicketEvent[];
  comments: TicketComment[];
  source: TicketSource;
}

/** Status of an intervention listed by the office roles. */
export type InterventionStatus = 'enroute' | 'planned' | 'toPlan' | 'done';

/** Report written by the technician when an intervention is finished. */
export interface InterventionReport {
  motif: string;
  finding: string;
  duration: string;
  result: string | null;
  photos: number;
}

/** An intervention of the `interventions` slice. */
export interface Intervention {
  id: string;
  ref: string;
  date: IsoDay;
  /** « HH:mm », null when still to plan. */
  from: string | null;
  to: string | null;
  siteId: string;
  motif: I18nKey | string;
  /** Person id of the technician (null when none yet). */
  tech: string | null;
  techName?: string | null;
  status: InterventionStatus;
  report?: InterventionReport;
}

/** One line of a job checklist. */
export interface JobCheckItem {
  id: string;
  label: I18nKey | string;
  done: boolean;
  sub: string | null;
}
/** A photo attached to a job (mock: a position in the placeholder image). */
export interface JobPhoto {
  id: string;
  pos: string;
  label: string;
  [extra: string]: unknown;
}
/** A part used on a job. */
export interface JobPart {
  id: string;
  label: string;
  qty: number;
}
/** Status of a technician work sheet. */
export type JobStatus = 'planned' | 'in_progress' | 'closed';

/** A technician work sheet of the `jobs` slice. */
export interface Job {
  id: string;
  ticketId: string | null;
  siteId: string;
  client: string;
  device: string;
  sn: string;
  status: JobStatus;
  startedAt: IsoDateTime | null;
  closedAt?: IsoDateTime;
  checklist: JobCheckItem[];
  photos: JobPhoto[];
  minPhotos: number;
  parts: JobPart[];
  report: string;
  reassign: unknown;
}

/** A person that can be assigned a ticket (constant TEAM). */
export interface TeamMember {
  name: string;
  role: 'technicien' | 'installateur';
}
/** Availability of a technician in the assign select. */
export interface Assignable {
  id: string;
  avail: 'busy' | 'free';
  freeAt?: string;
}
/** A spare part a technician can add. */
export interface PartRef {
  id: string;
  label: string;
}
