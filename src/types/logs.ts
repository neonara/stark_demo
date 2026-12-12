// Logs family: access history (login attempts) and audit log views.
import type { RoleId } from './roles';

/** Outcome of a login attempt. */
export type AccessResult = 'success' | 'failed' | 'blocked' | 'refused';
/** One login attempt; `dev` = [browser, os] where '@app' is translated. */
export interface AccessEntry {
  id: string;
  /** 'YYYY-MM-DDTHH:mm' (Africa/Tunis wall clock). */
  ts: string;
  name: string | null;
  email: string;
  role: RoleId | null;
  result: AccessResult;
  repeated?: boolean;
  clientOnly?: boolean;
  ip: string;
  dev: string[];
  loc?: string;
  /** Organisation name; not present in the current mock rows (the Super Admin only sees STARK staff), kept for the org filter / column. */
  org?: string;
}
/** Who wrote a Super Admin audit line. */
export type AuthorKind = 'sa' | 'admin' | 'exploitant' | 'system';
/** One before / after pair of an audit change. */
export interface AuditChange {
  k: string;
  [param: string]: unknown;
}
/** A Super Admin audit line (actions of STARK staff on organisation records). */
export interface SaAuditEntry {
  id: string;
  ts: string;
  author: string | null;
  authorKind: AuthorKind;
  org: string;
  cat: string;
  action: string;
  obj: string;
  reason: string | null;
  ip: string | null;
  sentence: string;
  req?: string | null;
  before?: AuditChange[];
  after?: AuditChange[];
}
/** Detail of an Admin client audit line. */
export type AdminAuditDetail =
  | { k: 'change'; label: string; from: string; to: string }
  | { k: 'text'; key: string; [param: string]: unknown };
/** An Admin client audit line. */
export interface AdminAuditEntry {
  id: string;
  ts: string;
  user: string;
  type: string;
  objKind: string;
  objName: string | null;
  detail: AdminAuditDetail;
}
/** A live audit entry (logAudit) normalised for the audit table. */
export interface LiveAuditEntry {
  id: string;
  live: true;
  ts: string;
  sortKey: string;
  actor?: string;
  role?: RoleId;
  type: string;
  actionText: string;
  target?: string;
  detail: string;
}
/** Retention window ids of the logs filters. */
export type LogPeriod = 'h24' | 'd7' | 'd30' | 'd90' | 'y1';
