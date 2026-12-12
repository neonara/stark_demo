// Client phone app: installations, requests, assistant, sessions.
import type { IsoDay, IsoDateTime } from './common';
import type { DeviceSession } from './technicien';

/** Live figures of an installation (kW / kWh). */
export interface ClientLive {
  kw: number;
  produced: number;
  direct: number;
  injected: number;
  bought: number;
}
/** A maintenance visit. */
export interface MaintenanceVisit {
  id: string;
  date: IsoDay;
  titleKey: string;
  noteKey: string;
  tech?: string;
  reportKey: string;
}
/** An installation of the client (`client.installations`). */
export interface ClientInstallation {
  id: string;
  name: string;
  siteId: string | null;
  status: string;
  live: ClientLive;
  bill: { period: string; net: number; saving: number };
  maintenance: {
    next: { date: IsoDay; titleKey: string; descKey: string; durationMin: number };
    history: MaintenanceVisit[];
  };
}
/** Stage of a request timeline. */
export type RequestStep = 'new' | 'guide' | 'assigned' | 'inprogress' | 'resolved' | 'closed';
/** One step reached by a request. */
export interface RequestStepInfo {
  key: string;
  time: string;
  noteKey: string;
  tech?: string;
  [extra: string]: unknown;
}
/** A request of the client (`client.requests`). */
export interface ClientRequest {
  id: string;
  installationId: string;
  titleKey?: string;
  title?: string | null;
  description?: string;
  category?: string;
  openedOn: IsoDay;
  status: RequestStep;
  /** Index of the current step. */
  current: number;
  hasGuide: boolean;
  subKey?: string;
  subOrg?: string;
  steps: Partial<Record<RequestStep, RequestStepInfo>>;
  techRequested: boolean;
  createdHere?: boolean;
  kind?: string;
  severity?: string;
  photo?: string | null;
}
/** A message of the client assistant. */
export interface ClientChatMessage {
  id: string;
  from: 'user' | 'ai';
  key?: string;
  text?: string;
  at?: string;
  values?: Record<string, unknown>;
  link?: string;
}
/** The `client` slice. */
export interface ClientState {
  profile: { name: string; firstName: string; initials: string; email: string; phone: string };
  installations: ClientInstallation[];
  activeId: string;
  aiEnabled: boolean;
  notifPrefs: { alerts: boolean; bill: boolean; monthly: boolean };
  requests: ClientRequest[];
  alert: { id: string; severity: string; at: IsoDateTime; installationId: string } | null;
  chat: ClientChatMessage[];
  sessions: DeviceSession[];
  /** Data exports requested by the client (audited). */
  exports: unknown[];
}
