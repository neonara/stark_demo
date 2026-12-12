// Pure fictitious measurement curves for the guided data explorer (no store). Deterministic.
// The explorer only knows FRIENDLY measure ids (acPower, voltage…): no database / bucket / field name exists in the app.
// « Missing data is NEVER zero »: a point that was not measured is null, the curve breaks and the period is hatched.
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { SITES } from './data';
import { rnd, isTri, phasesOf } from './energy-data';
import type { ExplorerGroup, ExplorerMeasure } from '@/types/energy';

/** A measure of the explorer with the id of its equipment group. */
export type ExplorerMeasureInfo = ExplorerMeasure & { group: string };
/** A phase of a curve: a phase number, or 'total' (all phases together). */
export type ExplorerPhase = number | 'total';
/** One curve of a view (one per measure × phase; phase is null for a measure without phases). */
export type ExplorerCurveDef = { key: string; measureId: string; phase: ExplorerPhase | null; unit: string; group: string };
/** State of an instant of the window. */
export type ExplorerPointState = 'ok' | 'missing' | 'future';
/** One instant of the explorer table/chart; each curve key holds its value (null = not measured). */
export type ExplorerDataRow = { t: number; label: string; stamp: string; state: ExplorerPointState; [curveKey: string]: number | string | null };
/** Headline figures pinned by the design's default view. */
type PinTarget = { min: number; max: number; last: number };

dayjs.extend(utc);

/** equipment groups → measures (ids are friendly; labels live in the i18n namespace `energy`) */
export const EXPLORER_GROUPS: ExplorerGroup[] = [
  { id: 'inverter', measures: [
    { id: 'acPower', unit: 'kW', phased: false, kind: 'power' },
    { id: 'dayEnergy', unit: 'kWh', phased: false, kind: 'energy' },
    { id: 'totalEnergy', unit: 'kWh', phased: false, kind: 'energy' },
  ] },
  { id: 'meter', measures: [
    { id: 'activePower', unit: 'kW', phased: true, kind: 'power' },
    { id: 'cumulatedEnergy', unit: 'kWh', phased: false, kind: 'energy' },
    { id: 'voltage', unit: 'V', phased: true, kind: 'level' },
    { id: 'current', unit: 'A', phased: true, kind: 'level' },
    { id: 'frequency', unit: 'Hz', phased: false, kind: 'level' },
    { id: 'powerFactor', unit: 'cos φ', phased: true, kind: 'level' },
  ] },
];
export const MEASURES: Record<string, ExplorerMeasureInfo> = Object.fromEntries(EXPLORER_GROUPS.flatMap((g) => g.measures.map((m) => [m.id, { ...m, group: g.id }])));
export const MAX_CURVES = 6;
export const MAX_UNITS = 2;
export const DEFAULT_MEASURES = ['acPower', 'activePower', 'voltage'];

export const WINDOW_END = '2026-12-07T21:15'; // the window of the design ends at 21:15
export const NOW_LOCAL = '2026-12-07T14:45';
const BASE = dayjs.utc('2026-01-01T00:00');
const toMin = (iso: string) => dayjs.utc(iso).diff(BASE, 'minute');
const fromMin = (m: number) => BASE.add(m, 'minute');
export const fmtStamp = (m: number) => fromMin(m).format('DD/MM/YYYY HH:mm');
const fmtShort = (m: number, spanMin: number) => (spanMin <= 1440 ? fromMin(m).format('HH:mm') : spanMin <= 40 * 1440 ? fromMin(m).format('DD/MM HH:mm') : fromMin(m).format('DD/MM'));
/** last instant each installation sent a measure (Villa Hammamet went offline at 11:35) */
export const lastMeasure = (siteId: string) => (siteId === 'villa-hammamet' ? '2026-12-07T11:15' : NOW_LOCAL);
export const isOffline = (siteId: string) => siteId === 'villa-hammamet';

export const PERIODS: Record<string, { minutes: number }> = {
  hour: { minutes: 60 }, '24h': { minutes: 1440 }, '7d': { minutes: 7 * 1440 }, '30d': { minutes: 30 * 1440 }, '12m': { minutes: 365 * 1440 },
};
export const STEPS: Record<string, number> = { '1m': 1, '5m': 5, '15m': 15, '1h': 60, '4h': 240, '1d': 1440 };
export const FUNCTIONS = ['default', 'avg', 'min', 'max', 'sum', 'last'];

export function windowOf(period: ExplorerDataInput['period']) {
  const { kind, from, to } = period;
  if (kind === 'custom') return { start: toMin(`${from}T00:00`), end: toMin(`${to}T23:59`) };
  const end = toMin(WINDOW_END) - (period.offset || 0) * PERIODS[kind].minutes;
  return { start: end - PERIODS[kind].minutes, end };
}
export function autoStep(spanMin: number) {
  if (spanMin <= 90) return 1;
  if (spanMin <= 1500) return 15;
  if (spanMin <= 8 * 1440) return 60;
  if (spanMin <= 40 * 1440) return 240;
  return 1440;
}
/** step actually applied (never more than ~1 500 points) */
export function effectiveStep(stepId: string | number, spanMin: number) {
  const asked = stepId === 'auto' || !STEPS[stepId] ? autoStep(spanMin) : STEPS[stepId];
  const ladder = Object.values(STEPS);
  return ladder.find((s) => s >= asked && spanMin / s <= 1500) || ladder[ladder.length - 1];
}

// ── continuous model ─────────────────────────────────────────────────────────────
const solar = (h: number) => (h < 7.5 || h > 17.25 ? 0 : Math.sin((Math.PI * (h - 7.5)) / 9.75) ** 1.3);
const W_TODAY = 5.03 / (10 * 0.75 * solar(11.25)); // 07/12: 5,03 kW at 11:15 for a 10 kWc site
const weather = (date: string) => (date === '2026-12-07' ? W_TODAY : 0.45 + 0.5 * rnd(`wx${date}`));
const kwcOf = (siteId: string) => SITES.find((s) => s.id === siteId)?.kwc || 6;
const hourOf = (t: number) => (((t % 1440) + 1440) % 1440) / 60;
const dateOf = (t: number) => fromMin(t).format('YYYY-MM-DD');
const noise = (key: string, t: number) => rnd(`${key}|${t}`) - 0.5;

function acPower(siteId: string, t: number) {
  const date = dateOf(t); const h = hourOf(t);
  return Math.max(0, kwcOf(siteId) * 0.75 * weather(date) * solar(h) * (1 + 0.05 * noise(`ac${siteId}`, Math.floor(t / 5))));
}
function load(siteId: string, p: number, t: number) {
  const h = hourOf(t); const kw = kwcOf(siteId);
  const base = (0.045 * kw + 0.03 * p) + 0.02 * kw * Math.sin(((h - 5) / 24) * 2 * Math.PI) ** 2 + (h >= 18 && h <= 22 ? 0.03 * kw : 0) + (h >= 7 && h <= 9 ? 0.015 * kw : 0);
  return Math.max(0.02, base * (1 + 0.45 * noise(`ld${siteId}${p}`, Math.floor(t / 5))));
}
const voltage = (siteId: string, p: number, t: number) => 230 + 3.6 * Math.sin(((hourOf(t) - 14) / 24) * 2 * Math.PI) - 1.4 * (p - 1) + 2.4 * noise(`v${siteId}${p}`, Math.floor(t / 3));
function dayEnergy(siteId: string, t: number) {
  const start = t - (t % 1440); let sum = 0;
  for (let x = start; x <= t; x += 5) sum += (acPower(siteId, x) * 5) / 60;
  return sum;
}

/** raw model value at minute t (null when the quantity does not exist) */
function sample(siteId: string, measureId: string, phase: ExplorerPhase, t: number): number | null {
  const m = MEASURES[measureId];
  const phases = phasesOf(siteId);
  const ps = phase === 'total' ? phases : [phase];
  switch (measureId) {
    case 'acPower': return acPower(siteId, t);
    case 'dayEnergy': return dayEnergy(siteId, t);
    case 'totalEnergy': return 5200 + ((t / 1440) * kwcOf(siteId) * 2.2) + dayEnergy(siteId, t);
    case 'cumulatedEnergy': return 3100 + (t / 1440) * kwcOf(siteId) * 2.9;
    case 'frequency': return 50 + 0.08 * noise(`f${siteId}`, Math.floor(t / 2));
    case 'activePower': return ps.reduce((s, p) => s + load(siteId, p, t), 0);
    case 'voltage': return ps.reduce((s, p) => s + voltage(siteId, p, t), 0) / ps.length;
    case 'current': return ps.reduce((s, p) => s + (load(siteId, p, t) * 1000) / voltage(siteId, p, t), 0);
    case 'powerFactor': return ps.reduce((s, p) => s + Math.min(1, 0.93 + 0.06 * noise(`pf${siteId}${p}`, Math.floor(t / 7))), 0) / ps.length;
    default: return m ? null : null;
  }
}

// the default view of the design (Villa Hammamet · 24 h) pins its headline figures
const PINS: Record<string, PinTarget> = {
  'acPower:total': { min: 0, max: 5.03, last: 5.03 },
  'activePower:1': { min: 0.13, max: 0.76, last: 0.25 },
  'activePower:2': { min: 0.12, max: 0.68, last: 0.23 },
  'voltage:1': { min: 225.17, max: 234.54, last: 225.43 },
  'voltage:2': { min: 224.31, max: 233.82, last: 227.52 },
};
function pin(values: (number | null)[], target: PinTarget) {
  const present = values.filter((v): v is number => v !== null);
  if (present.length < 3) return values;
  const lo = Math.min(...present); const hi = Math.max(...present);
  const k = hi - lo || 1;
  const out = values.map((v) => (v === null ? null : target.min + ((v - lo) / k) * (target.max - target.min)));
  const li = out.map((v) => v !== null).lastIndexOf(true);
  out[li] = target.last;
  return out;
}

const fnOf = (fn: string, measure: ExplorerMeasure) => (fn === 'default' ? (measure.kind === 'energy' ? 'last' : 'avg') : fn);
function aggregate(siteId: string, measureId: string, phase: ExplorerPhase, t0: number, step: number, fn: string, measure: ExplorerMeasure) {
  const n = Math.min(step, 6);
  // measureId is always a known measure (curvesOf() keeps only MEASURES), so sample() never returns null here
  const vals = Array.from({ length: n }, (_, i) => sample(siteId, measureId, phase, t0 + Math.floor((i * step) / n))) as number[];
  switch (fnOf(fn, measure)) {
    case 'min': return Math.min(...vals);
    case 'max': return Math.max(...vals);
    case 'last': return vals[vals.length - 1];
    case 'sum': return (vals.reduce((s, v) => s + v, 0) / n) * (step / 60);
    default: return vals.reduce((s, v) => s + v, 0) / n;
  }
}

const round = (v: number | null, unit: string) => (v === null ? null : unit === 'cos φ' ? Math.round(v * 1000) / 1000 : Math.round(v * 100) / 100);

/** the curves of a view: one per (measure × phase). Phased measures follow the selected phase chips. */
export function curvesOf(measureIds: string[], phases: (number | string)[], siteId: string) {
  const avail: (number | string)[] = phasesOf(siteId);
  const list: ExplorerCurveDef[] = [];
  for (const id of measureIds) {
    const m = MEASURES[id];
    if (!m) continue;
    if (!m.phased) { list.push({ key: id, measureId: id, phase: null, unit: m.unit, group: m.group }); continue; }
    const wanted = (phases.length ? phases : ['total']).filter((p): p is ExplorerPhase => p === 'total' || avail.includes(p));
    (wanted.length ? wanted : ['total' as const]).forEach((p) => list.push({ key: `${id}:${p}`, measureId: id, phase: p, unit: m.unit, group: m.group }));
  }
  return list;
}

/**
 * explorerData({ siteId, measureIds, phases, period:{kind,from,to}, step, fn, compare })
 * → { rows:[{ t, label, stamp, <curveKey>: number|null, <curveKey>_prev? }], curves:[{…, stats}], missingFromIndex, step, spanMin }
 */
/** Input of explorerData(): phases are phase numbers, or 'total'. */
export type ExplorerDataInput = {
  siteId: string;
  measureIds: string[];
  phases?: (number | string)[];
  period: { kind: string; from?: string; to?: string; offset?: number };
  step?: string | number;
  fn?: string;
  compare?: boolean;
};
export function explorerData({ siteId, measureIds, phases = ['total'], period, step = 'auto', fn = 'default', compare = false }: ExplorerDataInput) {
  const { start, end } = windowOf(period);
  const spanMin = end - start;
  const stepMin = effectiveStep(step, spanMin);
  const curves = curvesOf(measureIds, phases, siteId);
  const last = toMin(lastMeasure(siteId));
  const offline = isOffline(siteId);
  const now = toMin(NOW_LOCAL);
  const times: number[] = [];
  for (let t = start; t <= end; t += stepMin) times.push(t);
  const state = (t: number): ExplorerPointState => (t <= last ? 'ok' : offline ? 'missing' : t <= now ? 'ok' : 'future');
  const isDefaultView = siteId === 'villa-hammamet' && period.kind === '24h' && fn === 'default' && step === 'auto';
  const rows = times.map((t): ExplorerDataRow => ({ t, label: fmtShort(t, spanMin), stamp: fmtStamp(t), state: state(t) }));
  const withStats = curves.map((c) => {
    const measure = MEASURES[c.measureId];
    const phaseKey = c.phase === null ? 'total' : c.phase;
    let values = times.map((t, i) => (rows[i].state === 'ok' ? aggregate(siteId, c.measureId, phaseKey, t, stepMin, fn, measure) : null));
    const target = isDefaultView ? PINS[`${c.measureId}:${phaseKey}`] : null;
    if (target) values = pin(values, target);
    values = values.map((v) => round(v, c.unit));
    values.forEach((v, i) => { rows[i][c.key] = v; });
    if (compare) {
      times.forEach((t, i) => {
        const tp = t - spanMin - stepMin;
        rows[i][`${c.key}_prev`] = tp <= last ? round(aggregate(siteId, c.measureId, phaseKey, tp, stepMin, fn, measure), c.unit) : null;
      });
    }
    const present = values.filter((v): v is number => v !== null);
    const missingPts = rows.filter((r) => r.state === 'missing').length;
    const lastIdx = values.map((v) => v !== null).lastIndexOf(true);
    return {
      ...c,
      stats: {
        min: present.length ? Math.min(...present) : null,
        max: present.length ? Math.max(...present) : null,
        avg: present.length ? present.reduce((s, v) => s + v, 0) / present.length : null,
        last: lastIdx >= 0 ? values[lastIdx] : null,
        lastAt: lastIdx >= 0 ? rows[lastIdx].stamp : null,
        missingPct: rows.length ? (missingPts / rows.length) * 100 : 0,
      },
    };
  });
  const missingFromIndex = rows.findIndex((r) => r.state === 'missing');
  return { rows, curves: withStats, missingFromIndex: missingFromIndex < 0 ? null : missingFromIndex, step: stepMin, spanMin, from: fmtStamp(start), to: fmtStamp(end) };
}

/** units used / curves count of a selection (rules « 6 curves » and « 2 units ») */
export function selectionStats(measureIds: string[], phases: (number | string)[], siteId: string) {
  const curves = curvesOf(measureIds, phases, siteId);
  return { curves: curves.length, units: new Set(curves.map((c) => c.unit)).size };
}
/** may this measure be added to the selection? */
export function canAdd(measureId: string, measureIds: string[], phases: (number | string)[], siteId: string) {
  const next = selectionStats([...measureIds, measureId], phases, siteId);
  return next.curves <= MAX_CURVES && next.units <= MAX_UNITS;
}
export { isTri, phasesOf };
