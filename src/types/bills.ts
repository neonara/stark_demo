// Estimated STEG bills (P2): estimates per client site and REPORT history.
import type { IsoDay, IsoDateTime } from './common';
import type { RoleId } from './roles';

/** Lifecycle of an estimate. */
export type EstimateStatus = 'provisional' | 'validated' | 'compared';
/** Lifecycle of a REPORT (kWh carried over from the previous bill). */
export type ReportStatus = 'pending' | 'validated' | 'rejected' | 'replaced' | 'todo';

/** A rejection written by a validator. */
export interface BillRejection {
  by: string;
  at: IsoDateTime;
  reason: string;
  self?: boolean;
}

/** An estimated bill of a site for one billing period (`bills.estimates`). */
export interface BillEstimate {
  id: string;
  siteId: string;
  client: string;
  site: string;
  city: string;
  /** Organisation name. */
  org: string;
  start: IsoDay;
  end: IsoDay;
  /** Imported energy (kWh). */
  imp: number;
  /** Injected energy (kWh). */
  inj: number;
  /** REPORT carried in from the previous period (kWh). */
  rep0: number;
  complete: boolean;
  measured?: number;
  total?: number;
  gapFrom?: IsoDay;
  gapTo?: IsoDay;
  status: EstimateStatus;
  by?: string;
  byAt?: IsoDateTime;
  at: IsoDateTime;
  rejection?: BillRejection | null;
  self?: boolean;
  /** Real STEG invoice amount in DT (status « compared »). */
  real?: number;
  proof?: string | null;
}

/** Who entered a REPORT. */
export interface ReportAuthor {
  kind: 'client' | 'exploitant';
  name: string;
}

/** A REPORT version of a site for one bill period (`bills.reports`). */
export interface BillReport {
  id: string;
  siteId: string;
  billStart: IsoDay;
  billEnd: IsoDay;
  /** null for a « todo » placeholder. */
  version: number | null;
  status: ReportStatus;
  kwh: number | null;
  enteredBy: ReportAuthor | null;
  at: IsoDateTime | null;
  proof: string | null;
  invoiceNo: string | null;
  issuedAt: IsoDay | null;
  note: string | null;
  noteShort: string | null;
  reason: string | null;
  replacedAt: IsoDateTime | null;
  replacedByVersion?: number;
  validatedAt: IsoDateTime | null;
  validatedBy?: string;
  rejection: BillRejection | null;
  sessionNew: boolean;
  justNow?: boolean;
}

/** The `bills` slice. */
export interface BillsState {
  estimates: BillEstimate[];
  reports: BillReport[];
}

/** REPORTS of one bill period, latest version first (as the client sees them). */
export interface ReportGroup {
  billStart: IsoDay;
  billEnd: IsoDay;
  items: BillReport[];
}

/** Who performs a bills action (name and role are written to the audit). */
export interface BillActor {
  name: string;
  role: RoleId;
}

/** One tariff tranche of the example grid. */
export interface TariffTranche {
  from: number;
  to: number | null;
  price: number;
}
/** The example tariff grid used to price the net billable energy. */
export interface BillGrid {
  id: string;
  since: IsoDay;
  tranches: TariffTranche[];
  fixedFee: number;
  meterRental: number;
  localTaxPerKwh: number;
  vatRate: number;
}
/** Result of estimateBill(): amounts in DT, null (never 0) when an input is missing. */
export interface BillEstimateResult {
  credit: number | null;
  net: number | null;
  report: number | null;
  incomplete: boolean;
}

/** Input of addReport(): a client entry waits for validation, an exploitant entry is validated at once. */
export interface AddReportInput {
  siteId: string;
  billStart: IsoDay;
  billEnd: IsoDay;
  kwh: number;
  invoiceNo?: string | null;
  issuedAt?: IsoDay | null;
  proof?: string | null;
  kind: ReportAuthor['kind'];
  name: string;
  note?: string | null;
  role: RoleId;
}
/** « Première fois »: a client without any estimate yet. */
export interface FirstTimeBill {
  site: string;
  inService: IsoDay;
  periodStart: IsoDay;
  periodEnd: IsoDay;
  measuredDays: number;
  totalDays: number;
}
