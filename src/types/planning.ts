// « Work » domain: planning, technician agenda and generated reports.
import type { IsoDay, IsoDateTime, I18nKey } from './common';

/** MES = commissioning, MNT = maintenance. */
export type PlanType = 'MES' | 'MNT';

/** A calendar event of the `planEvents` slice. */
export interface PlanEvent {
  id: string;
  date: IsoDay;
  time: string;
  type: PlanType;
  siteId: string | null;
  label: I18nKey | string;
  /** Events created from the planning screen: « pending » until confirmed. */
  status?: 'pending' | 'planned' | string;
  /** Person id of the author. */
  createdBy?: string;
  /** Person id of the technician. */
  techId?: string;
  note?: string;
  /** Free site name when the site is not in the perimeter list. */
  siteName?: string;
}
/** A request to plan (« À planifier »). */
export interface PlanRequest {
  id: string;
  siteId: string;
  type: PlanType;
  motif: I18nKey | string;
  before: IsoDay;
}
/** A site that can be planned for a MES (the « Planifier une MES » select). */
export interface MesTarget {
  value: string;
  siteId: string | null;
  name: string;
  kwc?: number;
  phase?: 'mono' | 'tri';
  ext?: number;
}
/** Kind of an agenda slot of the technician app. */
export type AgendaType = 'critical' | 'major' | 'maintenance' | 'mes' | 'unavail';
/** A slot of the technician agenda (`techAgenda` slice). */
export interface AgendaItem {
  id: string;
  techId: string;
  date: IsoDay;
  time: string;
  durMin: number;
  type: AgendaType;
  title: I18nKey | string;
  who?: string;
  siteId: string | null;
  jobId: string | null;
}
/** Period of a report: a month or a range. */
export type ReportPeriod = { month: string } | { from: IsoDay; to: IsoDay };
/** Sites covered by a report: a count or one site. */
export type ReportSites = { count: number } | { siteId: string };
/** A generated report (`reportsGenerated` slice). */
export interface GeneratedReport {
  id: string;
  name: I18nKey | string;
  format: 'PDF' | 'CSV' | string;
  pages: number | null;
  period: ReportPeriod;
  sites: ReportSites;
  createdAt: IsoDateTime;
  type: string;
}
/** Frequency of an automatic report send. */
export type AutoFreq = 'monthly1' | 'weekly1';
/** An automatic report send (`reportsAuto` slice); recipients are person ids. */
export interface AutoReport {
  id: string;
  name: I18nKey | string;
  freq: AutoFreq;
  recipients: string[];
  active: boolean;
}
