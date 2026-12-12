// Installateur family: clients, MES board.
import type { IsoDay } from './common';
import type { Person, Site } from './core';
import type { RoleId } from './roles';

/** Kind of an installer client. */
export type InstClientType = 'person' | 'pro';
/** Access state of a client account. */
export type ClientAccess = 'active' | 'invited';
/** Whether the client uses, refused or never saw the AI assistant. */
export type ClientAi = 'uses' | 'refused' | 'none';
/** A client of the installer (`instClients` slice). */
export interface InstClient {
  id: string;
  name: string;
  type: InstClientType;
  mail: string;
  tel: string;
  city: string;
  sites: number;
  access: ClientAccess;
  ai: ClientAi;
  created: IsoDay;
  createdBy?: string;
}
/** Input of createClient(). */
export interface CreateInstClientInput {
  type: InstClientType;
  first: string;
  last: string;
  mail: string;
  tel: string;
  city?: string;
  actor?: string;
  role?: RoleId;
}

/** One item of the commissioning checklist. */
export interface ChecklistItem {
  k: string;
  section: 'equipment' | 'link' | 'proof' | 'client';
  /** Only for three-phase installations. */
  tri?: boolean;
}
/** Column of the MES board. */
export type MesBoardStatus = 'planned' | 'inProgress' | 'toValidate' | 'toFix';
/** A card of the installer MES board (`mesBoard` slice). */
export interface MesCard {
  id: string;
  siteId?: string | null;
  site: string;
  ext?: boolean;
  client: string;
  kwc: number;
  phase: 'mono' | 'tri';
  status: MesBoardStatus;
  whenDate: IsoDay;
  /** Keys of the checked checklist items. */
  done: string[];
  note: string;
  noteKey?: string;
  remarks?: string;
  timeline?: Record<string, IsoDay>;
}
/** A site that can be planned for a MES. */
export interface Plannable {
  id: string;
  site: string;
  client: string;
  kwc: number;
  phase: 'mono' | 'tri';
  ext?: boolean;
}
/** Values of the « Créer un site » form. */
export interface CreateSiteForm {
  siteName: string;
  city: string;
  clientName: string;
  clientId?: string | null;
  kwc: number | string;
  phase: 'mono' | 'tri';
  address?: string;
  inverter?: unknown;
  meters?: unknown;
  gateway?: unknown;
}

/** A client as listed by the shared « Créer un site » client picker. */
export interface ClientEntry {
  id: string;
  name: string;
  email: string;
  tel: string;
}
/** Input of clientDirectory(): who is asking and the slices to read. */
export interface ClientDirectoryInput {
  role: RoleId;
  userId: string;
  orgId: string;
  perimeter?: Site[];
  people: Person[];
  instClients: InstClient[];
  sites: Site[];
}
/** Values of the « Nouveau client » form. */
export interface NewClientForm {
  name: string;
  email: string;
  tel?: string;
}
/** Who creates a client account or links it to a site. */
export interface ClientCreator {
  actor?: string;
  role?: RoleId;
  userId: string;
  orgId: string;
}
