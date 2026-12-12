// Energy domain: metrics, periods and the chart rows built from them. A missing value is null, never 0.
import type { Measure } from './common';

/** The five balance metrics (production = selfConsumption + injection, consumption = selfConsumption + stegSupplement). */
export type EnergyMetric = 'production' | 'consumption' | 'selfConsumption' | 'injection' | 'stegSupplement';
/** One value per metric. */
export type EnergyValues = Record<EnergyMetric, number>;
/** Phase filter: all phases, or one of the three phases. */
export type PhaseFilter = 'all' | 1 | 2 | 3;
/** Data profile used to shape the demo figures (the design week differs per role). */
export type EnergyProfile = 'org' | 'sa' | 'client' | string;

/** Kind of a period selector value. */
export type PeriodKind = 'day' | 'week' | 'month' | 'year' | 'custom';
/** A period selected on the energy screens (ISO days, inclusive). */
export interface EnergyPeriod {
  kind: PeriodKind;
  from: string;
  to: string;
}
/** Granularity of a chart. */
export type EnergyStep = 'hour' | 'day' | 'week' | 'month';

/** One site on one day for a phase filter. */
export interface SiteDay {
  values: EnergyValues | null;
  partial: boolean;
  estimated: boolean;
  na: boolean;
  absent?: boolean;
}

/** Aggregated figures of a perimeter for one bucket (day, hour, week…). */
export interface EnergyRow extends Record<EnergyMetric, Measure> {
  /** Absent on future hours (only `future` / `noData` are set there). */
  missing?: boolean;
  incomplete?: boolean;
  estimated?: boolean;
  noData: boolean;
  sites?: number;
  flaggedDays?: number;
  date?: string;
  hour?: number;
  future?: boolean;
}
/** A row ready for the charts. */
export interface EnergyChartRow extends EnergyRow {
  key: string;
  label: string;
  shortLabel?: string;
}
/** Data-quality row (0–100, null = gap). */
export interface QualityRow {
  key: string;
  date: string;
  label: string;
  shortLabel?: string;
  quality: number | null;
  missing: boolean;
  estimated: boolean;
  incomplete: boolean;
  noData?: boolean;
}

/** One point of a production / consumption curve: x is the label, a missing value is null. */
export interface SeriesRow {
  x: string;
  iso?: string;
  production: Measure;
  consumption: Measure;
  selfConsumption: Measure;
  injection?: Measure;
  stegSupplement?: Measure;
}

/** A daily point of the 90-day series: `iso` is the calendar day. */
export interface DailySeriesRow extends SeriesRow {
  iso: string;
}

/** A saved view of the data explorer (`energyViews` slice). */
export interface EnergyView {
  id: string;
  name: string;
  siteId: string;
  measureIds: string[];
  phases: (number | string)[];
  period: string;
  /** Person id of the owner. */
  owner: string;
}
/** Measurement family of the explorer. */
export type MeasureKind = 'power' | 'energy' | 'level';
/** A friendly measure of the guided data explorer. */
export interface ExplorerMeasure {
  id: string;
  unit: string;
  phased: boolean;
  kind: MeasureKind;
}
/** Equipment group of the explorer. */
export interface ExplorerGroup {
  id: string;
  measures: ExplorerMeasure[];
}
/** Colour and data key of a fixed chart series. */
export interface SeriesDef {
  color: string;
  key: EnergyMetric;
}
