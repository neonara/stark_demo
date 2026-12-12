// Helpers shared by the energy screens (pure: no React).
import { METRICS, ddmm, ddmmyyyy, addDays, periodId, TODAY, LAST_FULL_DAY, DESIGN_WEEK_START, incompleteSitesOn } from '@/mocks/energy-data';
import { sumWithGaps } from '@/lib/energy';
import { SITES } from '@/mocks/data';
import type { TFunction } from 'i18next';
import type { Measure } from '@/types/common';
import type { EnergyMetric } from '@/types/energy';

/** a period as the helpers read it (the kind may be any period kind of the screens) */
type PeriodLike = { kind: string; from: string; to: string };
/** the flags of a chart row the totals look at */
type FlaggedRow = { noData?: boolean; missing?: boolean; incomplete?: boolean; date?: string } & Partial<Record<EnergyMetric, Measure>>;

export const siteName = (id: string): string => SITES.find((s) => s.id === id)?.name || id;

/** totals that EXCLUDE missing days and say so: { totals: {metric: number|null}, flaggedDays, days } */
export function totalsOf(rows: FlaggedRow[]) {
  const real = rows.filter((r) => !r.noData);
  const usable = real.filter((r) => !r.missing);
  const totals = Object.fromEntries(METRICS.map((m) => [m, sumWithGaps(usable.map((r) => r[m])).total])) as Record<EnergyMetric, number | null>;
  return { totals, flaggedDays: real.filter((r) => r.missing || r.incomplete).length, days: real.length };
}

/** rate = a / b in %, null when it cannot be computed (never 0) */
export const rate = (a: Measure | undefined, b: Measure | undefined): number | null => (a === null || b === null || !b ? null : (a! / b) * 100);

/** « 30/11 » + « 06/12 » of a period */
export const rangeLabel = (period: PeriodLike, withYear = false) => `${withYear ? ddmmyyyy(period.from) : ddmm(period.from)}|${withYear ? ddmmyyyy(period.to) : ddmm(period.to)}`;

/** i18n key + params describing a period */
export function periodText(tr: TFunction<'energy'>, period: PeriodLike, withYear = false): string {
  const [from, to] = [ddmm(period.from), withYear ? ddmmyyyy(period.to) : ddmm(period.to)];
  if (period.kind === 'week') return tr('period.weekOf', { from, to });
  if (period.kind === 'month') return tr(`period.month${period.from.slice(5, 7)}`, { year: period.from.slice(0, 4) }) + (period.to === TODAY && period.from.slice(0, 7) === TODAY.slice(0, 7) ? ` ${tr('period.ongoing')}` : '');
  if (period.kind === 'year') return period.from.slice(0, 4);
  if (period.kind === 'day') return ddmmyyyy(period.from);
  return tr('period.range', { from, to });
}

/** the design week (default period) */
export const DEFAULT_WEEK = { kind: 'week', from: DESIGN_WEEK_START, to: LAST_FULL_DAY };

/** « Le 03/12, Villa Hammamet n'a envoyé aucune mesure de phase 3 » sentences of the incomplete days */
export function incompleteNotes(tr: TFunction<'energy'>, rows: FlaggedRow[], siteIds: string[]): string[] {
  const out: string[] = [];
  rows.filter((r) => r.incomplete || r.missing).forEach((r) => {
    if (!r.date || r.date.length !== 10) return;
    incompleteSitesOn(siteIds, r.date).forEach((x) => out.push(tr('chart.siteMissingPhase', { date: ddmm(r.date!), site: siteName(x.siteId), phase: x.phases.join(', ') })));
  });
  return out;
}

/** first/last date helpers for the previous / next navigation */
export const canGoNext = (period: PeriodLike) => period.to < TODAY;
export function stepPeriod(period: PeriodLike, dir: number) {
  if (period.kind === 'day') { const d = addDays(period.from, dir); return { kind: 'day', from: d, to: d }; }
  if (period.kind === 'week') { const from = addDays(period.from, 7 * dir); return { kind: 'week', from, to: addDays(from, 6) }; }
  if (period.kind === 'month' || period.kind === 'year') {
    const unit = period.kind === 'month' ? 1 : 12;
    const [y, m] = period.from.split('-').map(Number);
    const idx = y * 12 + (m - 1) + dir * unit;
    const ny = Math.floor(idx / 12); const nm = (idx % 12) + 1;
    const from = `${ny}-${String(nm).padStart(2, '0')}-01`;
    const endIdx = idx + unit - 1; const ey = Math.floor(endIdx / 12); const em = (endIdx % 12) + 1;
    const last = new Date(Date.UTC(ey, em, 0)).getUTCDate();
    return { kind: period.kind, from, to: `${ey}-${String(em).padStart(2, '0')}-${String(last).padStart(2, '0')}` };
  }
  const len = Math.round((Date.parse(period.to) - Date.parse(period.from)) / 86400000) + 1;
  return { kind: 'custom', from: addDays(period.from, dir * len), to: addDays(period.to, dir * len) };
}
/** period of a kind that contains `ref` (ISO date) */
export function periodContaining(kind: string, ref: string) {
  const clamp = (p: PeriodLike) => (p.to > TODAY ? { ...p, to: TODAY } : p);
  const [y, m] = ref.split('-').map(Number);
  if (kind === 'day') return { kind, from: ref, to: ref };
  if (kind === 'week') {
    const dow = (new Date(`${ref}T00:00:00Z`).getUTCDay() + 6) % 7;
    const from = addDays(ref, -dow);
    return clamp({ kind, from, to: addDays(from, 6) });
  }
  if (kind === 'month') return clamp({ kind, from: `${y}-${String(m).padStart(2, '0')}-01`, to: `${y}-${String(m).padStart(2, '0')}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0')}` });
  return clamp({ kind: 'year', from: `${y}-01-01`, to: `${y}-12-31` });
}
export const stepOfPeriod = (kind: string) => (kind === 'day' ? 'hour' : kind === 'year' ? 'month' : 'day');
export { periodId };
