// Support family: member requests and the level-2 queue handled by STARK.
import type { IsoDateTime } from './common';
import type { RoleId } from './roles';

/** Status of a support request as the member sees it. */
export type SupportStatus = 'waitStark' | 'answered' | 'inProgress' | 'resolved';
/** Category of a support request. */
export type SupportCategory = 'account' | 'data' | 'reports' | 'bills' | 'other';
/** A message of a member thread; seed messages use the key `k` (texts in the `support` locale). */
export interface SupportMessage {
  k?: string;
  from: 'me' | 'stark';
  who?: string;
  text?: string;
  attachment?: string;
}
/** A support request of a member (`supportRequests` slice). */
export interface SupportRequest {
  id: string;
  scope: RoleId | string;
  k?: string;
  subject?: string;
  category: SupportCategory;
  status: SupportStatus;
  openedAt: IsoDateTime;
  lastAt: IsoDateTime;
  site?: string;
  /** Id of the level-2 request when escalated. */
  l2?: string;
  messages: SupportMessage[];
}

/** Priority of a level-2 request. */
export type L2Priority = 'high' | 'normal' | 'low';
/** Status of a level-2 request. */
export type L2Status = 'new' | 'inProgress' | 'waiting' | 'escalated' | 'resolved';
/** Category of a level-2 request. */
export type L2Category = 'data' | 'account' | 'bills' | 'ai';
/** A message of a level-2 thread. */
export interface L2Message {
  k?: string;
  from: 'org' | 'note' | 'stark';
  who: string;
  role?: RoleId | string;
  at: string;
  text?: string;
  attachment?: string;
}
/** A level-2 request (`supportL2` slice). */
export interface L2Request {
  id: string;
  k?: string;
  subject?: string;
  org: string;
  requester: RoleId | string;
  category: L2Category;
  priority: L2Priority;
  status: L2Status;
  assignee: string | null;
  /** Age in hours. */
  ageH: number;
  /** Id of the member request it comes from. */
  ref?: string;
  context: { org: string };
  messages: L2Message[];
}
/** Counters of the level-2 queue (`supportL2Stats` slice). */
export interface L2Stats {
  open: number;
  high: number;
  waiting: number;
  firstReply: string;
  resolved30: number;
  resolvedDelta: number;
}

/** Input of the support createRequest(): who writes and what. */
export interface CreateSupportInput {
  role: RoleId;
  org?: { name: string } | null;
  user?: { name?: string } | null;
  category: SupportCategory;
  siteName?: string;
  subject: string;
  description: string;
  attachment?: string;
  /** Admin client only: also send the request to STARK (level 2). */
  escalate?: boolean;
}
/** Input of replyL2(): a public answer or an internal note. */
export interface ReplyL2Input {
  text: string;
  internal?: boolean;
  actor?: string;
  role?: RoleId;
}
