// Technician app: tasks, availability, documents, sessions, profile.
import type { IsoDay, IsoDateTime } from './common';
import type { Severity } from './tickets';

/** Status of a task of the day. */
export type TaskStatus = 'todo' | 'inprogress' | 'done';
/** A task of the technician (`technicien.tasks`). */
export interface TechTask {
  id: string;
  orgId: string;
  siteId: string;
  time: string;
  severity: Severity | 'done';
  status: TaskStatus;
  doneAt?: string;
  titleKey: string;
  addressKey: string;
}
/** A finished task listed under « Ce mois-ci ». */
export interface TechDone {
  id: string;
  date: IsoDay;
  siteId: string;
  titleKey: string;
}
/** A day off. */
export interface TechAbsence {
  id: string;
  date: IsoDay;
  reasonKey: string;
}
/** A technical document. */
export interface TechDoc {
  id: string;
  titleKey: string;
  size: string;
}
/** A device session listed in the account page. */
export interface DeviceSession {
  id: string;
  device: string;
  placeKey: string;
  current: boolean;
  lastSeen: IsoDateTime;
}
/** Invitation to join another organisation's team. */
export interface TechInvitation {
  orgId: string;
  name: string;
}
/** A message of the technician assistant. */
export interface TechChatMessage {
  id?: string;
  from: 'user' | 'ai';
  key?: string;
  text?: string;
  [extra: string]: unknown;
}
/** The `technicien` slice. */
export interface TechnicienState {
  tasks: TechTask[];
  doneThisMonth: TechDone[];
  doneCount: number;
  absences: TechAbsence[];
  docs: TechDoc[];
  prefs: { offline: boolean; offlineAt: string; notifCritical: boolean; notifTasks: boolean };
  invitation: TechInvitation | null;
  sessions: DeviceSession[];
  chat: TechChatMessage[];
  profile: { name: string; initials: string; email: string; phone: string };
}
/** An organisation of the technician with its exploitant. */
export interface TechOrg {
  exploitant: string;
}
