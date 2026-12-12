// « Admin » family: organisation users, AI settings, dashboard figures.
import type { RoleId } from './roles';

/** Status of an organisation user. */
export type OrgUserStatus = 'active' | 'invited' | 'disabled';

/** A user of the organisation (`orgUsers` slice). */
export interface OrgUser {
  id: string;
  name: string;
  email: string;
  role: Exclude<RoleId, 'super-admin'>;
  /** OrgUser id this user is attached to (null for the Admin client). */
  attachedId: string | null;
  status: OrgUserStatus;
  /** « now », a display date, or null when never logged in. */
  lastLogin: string | null;
}

/** AI settings of the organisation (`aiSettings` slice). */
export interface AiSettings {
  enabled: boolean;
  roles: Partial<Record<RoleId, boolean>>;
  lang: string;
}
/** Usage figures of the organisation AI. */
export interface AiStats {
  questions: number;
  users: number;
  handed: number;
  handedPct: number;
  refusedClients: number;
  totalClients: number;
}
/** One AI conversation line shown to the Admin client. */
export interface AiConversation {
  id: string;
  user: string;
  at: string;
  q: string;
  a: string;
  handed: boolean;
}

/** Details shown on « Mon organisation ». */
export interface OrgDetails {
  legalName: string;
  taxId: string;
  trialFrom: string;
  trialTo: string;
  trialDays: number;
  sites: number;
  users: number;
}

/** A KPI tile of the company dashboard. */
export interface DashKpi {
  key: string;
  color: string;
  value: number;
  trend: '▲' | '▼';
  pct: number;
  /** Sub-line: `k` selects the i18n sentence, the rest are its parameters. */
  sub: { k: string; time?: string; pct?: string };
  spark: number[];
  /** SVG path data. */
  icon: string;
}
/** An alert card of the company dashboard (tone = [background, border, text]). */
export interface DashAlert {
  key: string;
  tone: [string, string, string];
  badge: string;
  siteId: string;
}
/** Figures of the company dashboard (`DASH`). */
export interface AdminDash {
  kpis: DashKpi[];
  coverPct: number;
  alerts: DashAlert[];
  siteIds: string[];
  sitePos: string[];
  quality: number;
  sitesCount: number;
}
