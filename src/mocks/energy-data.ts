// Pure fictitious energy data (NO store: safe to import anywhere). Everything is deterministic.
// Rules enforced here — « missing data is NEVER zero »:
//   • a value that was not measured is `null` (never 0); a day with nothing measured is `null`
//   • a day where only some phases reported is « incomplete » (the total excludes the missing part)
//   • future instants (after the frozen « now ») are simply absent, they are not « missing »
// Identities of the balance: production = selfConsumption + injection · consumption = selfConsumption + stegSupplement.
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { SITES } from './data';
import type { EnergyChartRow, EnergyMetric, EnergyPeriod, EnergyProfile, EnergyRow, EnergyValues, PhaseFilter, QualityRow, SiteDay } from '@/types/energy';
import type { Measure } from '@/types/common';

/** A period as the energy screens hold it (ISO days, inclusive). */
type PeriodRange = { kind: string; from: string; to: string };
/** Input of seriesFor() / deltas() / qualityFor(). */
type PerimeterQuery = { siteIds: string[]; period: PeriodRange; step?: string; phase?: PhaseFilter; profile?: EnergyProfile };
/** Daily curves of a site reproduced from a role's design (injection / stegSupplement are derived). */
type ProfileCurves = Record<'production' | 'consumption' | 'selfConsumption', number[]>;
/** One day of data quality for a perimeter (see dayQuality()). */
type DayQuality = { date: string; value: number | null; estimated: boolean; any: boolean };

dayjs.extend(utc);

export const METRICS: EnergyMetric[] = ['production', 'consumption', 'selfConsumption', 'injection', 'stegSupplement'];
export const DESIGN_WEEK_START = '2026-11-30';
export const LAST_FULL_DAY = '2026-12-06';
export const TODAY = '2026-12-07';
export const NOW_HOUR = 14; // « now » = 14:47 → hours 0..14 exist on 07/12
export const PHASE_SHARES = [0.36, 0.33, 0.31]; // triphasé split
export const isTri = (siteId: string) => (SITES.find((s) => s.id === siteId)?.phase || '') === 'Triphasé';
export const phasesOf = (siteId: string) => (isTri(siteId) ? [1, 2, 3] : [1]);

const d = (iso: string) => dayjs.utc(iso);
export const addDays = (iso: string, n: number) => d(iso).add(n, 'day').format('YYYY-MM-DD');
export const ddmm = (iso: string) => d(iso).format('DD/MM');
export const ddmmyyyy = (iso: string) => d(iso).format('DD/MM/YYYY');

/** string → [0,1) (deterministic, no Math.random) */
export function rnd(str: string) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// ── the design week (30/11 → 06/12) ─────────────────────────────────────────────
const DAYS7 = Array.from({ length: 7 }, (_, i) => addDays(DESIGN_WEEK_START, i));
// whole-organisation daily bars of the design (03/12 is incomplete: Villa Hammamet sent no phase-3 measure)
const DESIGN_DAYS: Record<EnergyMetric, number[]> = {
  production: [212, 199, 225, 170, 232, 218, 203],
  consumption: [260, 255, 270, 238, 275, 262, 252],
  selfConsumption: [121, 116, 128, 99, 132, 127, 113],
  injection: [91, 83, 97, 71, 100, 91, 90],
  stegSupplement: [139, 139, 142, 139, 143, 135, 139],
};
// week totals of each site (the « Par site » table of the design) — only measured days are counted
const SITE_T: Record<string, EnergyValues> = {
  'villa-hammamet': { production: 148, consumption: 196, selfConsumption: 92, injection: 56, stegSupplement: 104 },
  'maison-korba': { production: 166, consumption: 210, selfConsumption: 101, injection: 65, stegSupplement: 109 },
  'residence-nabeul-centre': { production: 402, consumption: 488, selfConsumption: 231, injection: 171, stegSupplement: 257 },
  'ferme-grombalia': { production: 211, consumption: 246, selfConsumption: 118, injection: 93, stegSupplement: 128 },
  'dar-kelibia': { production: 171, consumption: 228, selfConsumption: 96, injection: 75, stegSupplement: 132 },
  'atelier-menzel-temime': { production: 160, consumption: 214, selfConsumption: 95, injection: 65, stegSupplement: 119 },
  'kiosque-soliman': { production: 201, consumption: 230, selfConsumption: 103, injection: 98, stegSupplement: 127 },
};
// The « Client — Mon énergie » and « Super Admin — Énergie » designs show their own figures for one site
// (Dar Kélibia 6 kWc / Villa Hammamet 10 kWc): reproduced per profile, so each screen matches its design.
const PROFILE_DAYS: Record<string, Record<string, ProfileCurves>> = {
  client: {
    'dar-kelibia': {
      production: [20.4, 18.1, 21.6, 22.0, 12.8, 20.9, 21.4],
      consumption: [10.6, 11.8, 10.9, 11.2, 12.4, 12.9, 10.2],
      selfConsumption: [6.3, 6.1, 6.6, 6.5, 5.5, 6.4, 6.0],
    },
  },
  sa: {
    'villa-hammamet': { // 03/12: the phase-3 measure is missing (value kept only for the per-phase views)
      production: [36.2, 31.8, 39.1, 30.0, 22.5, 37.6, 38.9],
      consumption: [21.4, 24.0, 22.8, 24.0, 25.1, 26.3, 22.6],
      selfConsumption: [13.6, 13.9, 14.4, 14.0, 11.8, 15.2, 14.2],
    },
  },
};
const sumArr = (a: number[]) => a.reduce((x, y) => x + y, 0);
const profileDays = (siteId: string, profile: EnergyProfile): ProfileCurves | null => PROFILE_DAYS[profile]?.[siteId] || null;
const profileTotal = (siteId: string, m: EnergyMetric, profile: EnergyProfile) => {
  const c = profileDays(siteId, profile);
  if (c) {
    if (m === 'injection') return sumArr(c.production) - sumArr(c.selfConsumption);
    if (m === 'stegSupplement') return sumArr(c.consumption) - sumArr(c.selfConsumption);
    return sumArr(c[m]);
  }
  return SITE_T[siteId]?.[m];
};

/** which phases of a site did NOT report on a given day (the design's missing data) */
export function missingPhases(siteId: string, date: string): number[] {
  if (siteId === 'villa-hammamet' && date === '2026-12-03') return [3];
  return [];
}
/** site-level data status shown in « Par site » (kept in step with the Sites list: Kiosque Soliman has intraday gaps) */
export const SITE_QUALITY: Record<string, 'missing' | 'estimated'> = { 'villa-hammamet': 'missing', 'kiosque-soliman': 'missing', 'dar-kelibia': 'estimated' };
export const ESTIMATED_DAYS: Record<string, string[]> = { 'dar-kelibia': ['2026-12-02', '2026-12-03', '2026-12-06'] };
export const COMMISSIONED: Record<string, string> = { 'kiosque-soliman': '2026-11-20' };
// a « Total » needs every phase: a day where a phase did not report is left out of the total (and flagged)
const fracOf = (siteId: string, date: string) => (missingPhases(siteId, date).length ? 0 : 1);

// weights of the design week, solved so that the whole-organisation 03/12 bar equals the design (partial) bar
const SOLVED: Partial<Record<EnergyMetric, number>> = {};
function designX(m: EnergyMetric): number {
  if (SOLVED[m]) return SOLVED[m];
  const D = DESIGN_DAYS[m];
  const ids = Object.keys(SITE_T);
  const at3 = (x: number) => ids.reduce((acc, id) => {
    const w = D.map((v, i) => v * (i === 3 ? x : 1));
    const z = w.reduce((s, v, i) => s + v * fracOf(id, DAYS7[i]), 0);
    return acc + (SITE_T[id][m] * w[3] * fracOf(id, DAYS7[3])) / z;
  }, 0);
  let lo = 0.3; let hi = 4;
  for (let i = 0; i < 50; i += 1) { const mid = (lo + hi) / 2; if (at3(mid) < D[3]) lo = mid; else hi = mid; }
  SOLVED[m] = (lo + hi) / 2;
  return SOLVED[m];
}
function designBase(siteId: string, m: EnergyMetric, idx: number) {
  const D = DESIGN_DAYS[m]; const x = designX(m);
  const w = D.map((v, i) => v * (i === 3 ? x : 1));
  const z = w.reduce((s, v, i) => s + v * fracOf(siteId, DAYS7[i]), 0);
  return (SITE_T[siteId][m] * w[idx]) / z;
}

const doy = (date: string) => d(date).diff(d(date).startOf('year'), 'day') + 1;
const sf = (date: string) => 1 + 0.55 * Math.cos((2 * Math.PI * (doy(date) - 172)) / 365);
const SEASON = (date: string) => sf(date) / sf('2026-12-03');
const SELF_RATIO = Object.fromEntries(Object.entries(SITE_T).map(([id, t]) => [id, Math.min(0.98, t.selfConsumption / Math.min(t.production, t.consumption))]));

/** full-installation daily figures (all phases, before any missing part), or null before the site exists */
function baseDay(siteId: string, date: string, profile: EnergyProfile): EnergyValues | null {
  if (!SITE_T[siteId]) return null;
  if (date < '2026-01-01' || date > TODAY) return null;
  if (COMMISSIONED[siteId] && date < COMMISSIONED[siteId]) return null;
  const idx = DAYS7.indexOf(date);
  const c = profileDays(siteId, profile);
  if (c && idx >= 0) {
    return { production: c.production[idx], consumption: c.consumption[idx], selfConsumption: c.selfConsumption[idx], injection: c.production[idx] - c.selfConsumption[idx], stegSupplement: c.consumption[idx] - c.selfConsumption[idx] };
  }
  if (idx >= 0) {
    return Object.fromEntries(METRICS.map((m) => [m, designBase(siteId, m, idx)])) as EnergyValues;
  }
  const tP = profileTotal(siteId, 'production', profile) / 7;
  const tC = profileTotal(siteId, 'consumption', profile) / 7;
  const s = SEASON(date);
  const weather = (0.55 + 0.6 * rnd(`w${date}`)) / 0.85;
  const production = tP * s * weather * (0.93 + 0.14 * rnd(`p${siteId}${date}`));
  const consumption = tC * (1 + 0.08 * (s - 1)) * (0.9 + 0.2 * rnd(`c${siteId}${date}`));
  const selfConsumption = Math.min(production, consumption) * (c ? sumArr(c.selfConsumption) / Math.min(sumArr(c.production), sumArr(c.consumption)) : SELF_RATIO[siteId]);
  return { production, consumption, selfConsumption, injection: production - selfConsumption, stegSupplement: consumption - selfConsumption };
}

/**
 * One site, one day, one phase filter ('all' | 1 | 2 | 3).
 * → { values: {metric: number}|null, partial, estimated, na }
 *   values === null : nothing measured (missing) · na : the phase does not exist on this installation (not a gap)
 */
export function siteDay(siteId: string, date: string, phase: PhaseFilter = 'all', profile: EnergyProfile = 'org'): SiteDay {
  const base = baseDay(siteId, date, profile);
  if (!base) return { values: null, partial: false, estimated: false, na: false, absent: true };
  const ph: (number | string)[] = phasesOf(siteId);
  const miss: (number | string)[] = missingPhases(siteId, date);
  const estimated = (ESTIMATED_DAYS[siteId] || []).includes(date);
  const share = (p: number) => (isTri(siteId) ? PHASE_SHARES[p - 1] : 1);
  if (phase === 'all') {
    if (miss.length) return { values: null, partial: miss.length < ph.length, estimated, na: false };
    return { values: Object.fromEntries(METRICS.map((m) => [m, base[m]])) as EnergyValues, partial: false, estimated, na: false };
  }
  if (!ph.includes(phase)) return { values: null, partial: false, estimated, na: true };
  if (miss.includes(phase)) return { values: null, partial: false, estimated, na: false };
  return { values: Object.fromEntries(METRICS.map((m) => [m, base[m] * share(phase)])) as EnergyValues, partial: false, estimated, na: false };
}

const sumRow = (list: SiteDay[]) => {
  // list of siteDay results → one aggregated row of the perimeter (gaps never counted as 0)
  const row = Object.fromEntries(METRICS.map((m) => [m, null])) as Record<EnergyMetric, Measure>;
  let measured = 0; let gaps = 0; let na = 0; let absent = 0; let estimated = false;
  for (const r of list) {
    if (r.absent) { absent += 1; continue; }
    if (r.na) { na += 1; continue; }
    if (r.estimated) estimated = true;
    if (!r.values) { gaps += 1; continue; }
    measured += 1;
    if (r.partial) gaps += 1;
    for (const m of METRICS) row[m] = (row[m] ?? 0) + r.values[m];
  }
  return { ...row, missing: measured === 0 && gaps > 0, incomplete: measured > 0 && gaps > 0, estimated, noData: measured === 0 && gaps === 0, sites: measured };
};

/** perimeter rows for a list of dates (daily granularity) */
export function dailyRows(siteIds: string[], dates: string[], phase: PhaseFilter = 'all', profile: EnergyProfile = 'org') {
  return dates.map((date) => ({ date, ...sumRow(siteIds.map((id) => siteDay(id, date, phase, profile))) }));
}

// ── hours of a day ──────────────────────────────────────────────────────────────
const SOLAR = Array.from({ length: 24 }, (_, h) => (h < 7 || h > 17 ? 0 : Math.sin(((h - 6.5) / 11) * Math.PI) ** 2));
const LOAD = Array.from({ length: 24 }, (_, h) => 0.55 + 0.35 * Math.sin(((h - 5) / 24) * 2 * Math.PI) ** 2 + (h >= 18 && h <= 22 ? 0.4 : 0) + (h >= 7 && h <= 9 ? 0.2 : 0));
const norm = (a: number[]) => { const s = a.reduce((x, y) => x + y, 0); return a.map((v) => v / s); };
const SOLAR_N = norm(SOLAR);
const LOAD_N = norm(LOAD);
const HOUR_SHAPE: Record<EnergyMetric, number[]> = { production: SOLAR_N, selfConsumption: SOLAR_N, injection: SOLAR_N, consumption: LOAD_N, stegSupplement: LOAD_N };

/** hourly rows of one day. Hours in the future are absent; Villa Hammamet stopped sending at 11:35 on 07/12. */
export function hourlyRows(siteIds: string[], date: string, phase: PhaseFilter = 'all', profile: EnergyProfile = 'org') {
  return Array.from({ length: 24 }, (_, h) => {
    if (date === TODAY && h > NOW_HOUR) return { date, hour: h, ...(Object.fromEntries(METRICS.map((m) => [m, null])) as Record<EnergyMetric, Measure>), future: true, noData: true };
    const parts = siteIds.map((id): SiteDay => {
      const r = siteDay(id, date, phase, profile);
      if (!r.values) return r;
      if (id === 'villa-hammamet' && date === TODAY && h >= 12) return { values: null, partial: false, estimated: false, na: false };
      if (id === 'villa-hammamet' && date === TODAY && h === 11) return { ...r, partial: true, values: Object.fromEntries(METRICS.map((m) => [m, r.values![m] * 0.4])) as EnergyValues };
      return r;
    });
    const rowParts = parts.map((r): SiteDay => (r.values ? { ...r, values: Object.fromEntries(METRICS.map((m) => [m, r.values![m] * HOUR_SHAPE[m][h]])) as EnergyValues } : r));
    return { hour: h, date, ...sumRow(rowParts) };
  });
}

// ── buckets (day / week / month / year) ─────────────────────────────────────────
const sumBuckets = (rowsList: EnergyRow[]) => {
  const out = Object.fromEntries(METRICS.map((m) => [m, null])) as Record<EnergyMetric, Measure>;
  let present = 0; let flagged = 0; let estimated = false;
  for (const r of rowsList) {
    if (r.noData) continue;
    if (r.estimated) estimated = true;
    if (r.missing) { flagged += 1; continue; }
    present += 1;
    if (r.incomplete) flagged += 1;
    for (const m of METRICS) if (r[m] !== null && r[m] !== undefined) out[m] = (out[m] ?? 0) + r[m];
  }
  const total = rowsList.filter((r) => !r.noData).length;
  return { ...out, missing: total > 0 && present === 0, incomplete: present > 0 && flagged > 0, estimated, noData: total === 0, flaggedDays: flagged };
};
export const rangeDates = (from: string, to: string) => { const out: string[] = []; for (let x = from; x <= to; x = addDays(x, 1)) out.push(x); return out; };

/**
 * Chart rows for a period.
 *   period : { kind: 'day'|'week'|'month'|'year'|'custom', from, to }   (ISO dates)
 *   step   : 'hour' | 'day' | 'week' | 'month'
 */
export function seriesFor({ siteIds, period, step, phase = 'all', profile = 'org' }: PerimeterQuery): EnergyChartRow[] {
  if (step === 'hour') {
    return hourlyRows(siteIds, period.from, phase, profile).map((r) => ({ ...r, key: String(r.hour).padStart(2, '0'), label: `${String(r.hour).padStart(2, '0')}h` }));
  }
  const dates = rangeDates(period.from, period.to);
  const rows = dailyRows(siteIds, dates, phase, profile);
  if (step === 'day') return rows.map((r) => ({ ...r, key: r.date, label: ddmm(r.date), shortLabel: ddmm(r.date).slice(0, 2) }));
  const bucketKey = step === 'week' ? (r: { date: string }) => d(r.date).startOf('week').add(1, 'day').format('YYYY-MM-DD') : (r: { date: string }) => r.date.slice(0, 7);
  const groups = new Map<string, typeof rows>();
  rows.forEach((r) => { const k = bucketKey(r); if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(r); });
  return [...groups.entries()].map(([k, list]) => ({
    date: k, ...sumBuckets(list), key: k,
    label: step === 'week' ? `S ${ddmm(k)}` : d(`${k}-01`).format('MM/YY'),
    shortLabel: step === 'week' ? ddmm(k) : d(`${k}-01`).format('MM'),
  }));
}

// ── previous-period comparison (deltas shown by the Super Admin and Client screens) ─────────────
// the design's « vs semaine précédente » figures are reproduced for its own week (Villa Hammamet / Dar Kélibia)
const DESIGN_DELTAS: Record<string, Partial<Record<EnergyMetric, number>>> = {
  'villa-hammamet:sa': { production: 0.038, selfConsumption: -0.012, injection: 0.074, stegSupplement: -0.046 },
  'dar-kelibia:client': { production: 0.041, selfConsumption: 0.018, injection: 0.053, stegSupplement: -0.029 },
};
export function shiftPeriod(period: PeriodRange, n: number): PeriodRange {
  if (period.kind === 'month') { const f = d(period.from).add(n, 'month').format('YYYY-MM-DD'); return { kind: 'month', from: f, to: d(f).endOf('month').format('YYYY-MM-DD') }; }
  if (period.kind === 'year') { const f = d(period.from).add(n, 'year').format('YYYY-MM-DD'); return { kind: 'year', from: f, to: d(f).endOf('year').format('YYYY-MM-DD') }; }
  const len = d(period.to).diff(d(period.from), 'day') + 1;
  return { ...period, from: addDays(period.from, n * len), to: addDays(period.to, n * len) };
}
/** change of each metric vs the previous period, on the days measured in BOTH periods; null when not comparable */
export function deltas({ siteIds, period, phase = 'all', profile = 'org' }: PerimeterQuery) {
  const out = Object.fromEntries(METRICS.map((m) => [m, null])) as Record<EnergyMetric, number | null>;
  if (period.kind === 'day') return out;
  const prev = shiftPeriod(period, -1);
  const cur = dailyRows(siteIds, rangeDates(period.from, period.to), phase, profile);
  const old = dailyRows(siteIds, rangeDates(prev.from, prev.to), phase, profile);
  const designKey = siteIds.length === 1 ? `${siteIds[0]}:${profile}` : null;
  const isDesignWeek = period.from === DESIGN_WEEK_START && period.to === LAST_FULL_DAY && phase === 'all';
  for (const m of METRICS) {
    let a = 0; let b = 0; let n = 0;
    cur.forEach((r, i) => {
      const o = old[i];
      if (!o || r.missing || r.noData || o.missing || o.noData || r[m] === null || o[m] === null) return;
      if (r.incomplete) return; // never compare a partial day with a complete one
      a += r[m]; b += o[m]; n += 1;
    });
    if (isDesignWeek && designKey && DESIGN_DELTAS[designKey]?.[m] !== undefined) { out[m] = DESIGN_DELTAS[designKey][m]; continue; }
    if (n && b > 0) out[m] = a / b - 1;
  }
  return out;
}

// ── helpers shared by the screens ──────────────────────────────────────────────────
export const PERIOD_OPTIONS: EnergyPeriod[] = (() => {
  const wk = (from: string): EnergyPeriod => ({ kind: 'week', from, to: addDays(from, 6) });
  return [wk('2026-11-30'), wk('2026-11-23'), wk('2026-11-16'), { kind: 'month', from: '2026-11-01', to: '2026-11-30' }, { kind: 'month', from: '2026-12-01', to: TODAY }];
})();
export const periodId = (p: PeriodRange) => `${p.kind}:${p.from}:${p.to}`;
export const clampToToday = <P extends PeriodRange>(p: P): P => ({ ...p, to: p.to > TODAY ? TODAY : p.to });

// ── data quality (share of the expected measurements actually received) ──────────────
function dayQuality(siteIds: string[], date: string, phase: PhaseFilter) {
  let sum = 0; let n = 0; let estimated = false; let any = false;
  for (const id of siteIds) {
    const r = siteDay(id, date, phase);
    if (r.absent || r.na) continue;
    any = true;
    if (r.estimated) { estimated = true; continue; }
    const ph = phase === 'all' ? phasesOf(id) : [phase];
    const miss = missingPhases(id, date).filter((p) => ph.includes(p));
    sum += (ph.length - miss.length) / ph.length; n += 1;
  }
  return { value: n ? (sum / n) * 100 : null, estimated, any };
}
/** rows { key, label, quality (0–100 | null), missing, estimated, incomplete } — null is a gap, never 0 */
export function qualityFor({ siteIds, period, step, phase = 'all' }: PerimeterQuery): QualityRow[] {
  const base = step === 'hour' ? [period.from] : rangeDates(period.from, period.to);
  const days = base.map((date) => ({ date, ...dayQuality(siteIds, date, phase) }));
  if (step === 'hour') {
    return Array.from({ length: 24 }, (_, h) => {
      const q = days[0];
      const future = period.from === TODAY && h > NOW_HOUR;
      return { key: String(h).padStart(2, '0'), label: `${String(h).padStart(2, '0')}h`, shortLabel: String(h).padStart(2, '0'), date: period.from, quality: future || q.value === null ? null : q.value, missing: !future && q.any && q.value === null && !q.estimated, estimated: !future && q.estimated, incomplete: !future && q.value !== null && q.value < 100, noData: future || !q.any };
    });
  }
  const group = (list: DayQuality[], key: string, label: string, shortLabel: string): QualityRow => {
    const real = list.filter((x) => x.any);
    const vals = real.filter((x): x is DayQuality & { value: number } => x.value !== null);
    const quality = vals.length ? vals.reduce((s, x) => s + x.value, 0) / vals.length : null;
    const estimated = real.some((x) => x.estimated);
    return { key, date: key, label, shortLabel, quality, missing: real.length > 0 && quality === null && !estimated, estimated, incomplete: quality !== null && quality < 100, noData: real.length === 0 };
  };
  if (step === 'day') return days.map((x) => group([x], x.date, ddmm(x.date), ddmm(x.date).slice(0, 2)));
  const bucket = step === 'week' ? (x: DayQuality) => d(x.date).startOf('week').add(1, 'day').format('YYYY-MM-DD') : (x: DayQuality) => x.date.slice(0, 7);
  const groups = new Map<string, DayQuality[]>();
  days.forEach((x) => { const k = bucket(x); if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(x); });
  return [...groups.entries()].map(([k, list]) => group(list, k, step === 'week' ? `S ${ddmm(k)}` : d(`${k}-01`).format('MM/YY'), step === 'week' ? ddmm(k) : d(`${k}-01`).format('MM')));
}

/** sites (ids) of a perimeter that did not send some phase on a date → [{ siteId, phases }] */
export const incompleteSitesOn = (siteIds: string[], date: string) => siteIds.map((siteId) => ({ siteId, phases: missingPhases(siteId, date) })).filter((x) => x.phases.length);
