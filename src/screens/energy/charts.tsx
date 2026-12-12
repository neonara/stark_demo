'use client';
// Energy charts (recharts). « Missing data is NEVER zero »:
//   • a missing value is null → no bar / the line breaks (connectNulls = false)
//   • a day with no measure (or an incomplete one) is hatched, never drawn as 0
import { useId, useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { Measure } from '@/types/common';
import type { EnergyMetric } from '@/types/energy';
import { Bar, Brush, CartesianGrid, Cell, ComposedChart, Line, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTranslation } from 'react-i18next';
import { SERIES } from '@/lib/energy';
import { fmtNum } from '@/lib/format';

export const COLORS: Record<EnergyMetric, string> = {
  production: SERIES.production.color,
  consumption: SERIES.consommation.color,
  selfConsumption: SERIES.autoconsommation.color,
  injection: SERIES.injection.color,
  stegSupplement: SERIES.complementSteg.color,
};
/** what a BalanceChart draws: the 5-metric balance, one metric, or the data quality */
export type BalanceMode = 'bilan' | 'quality' | EnergyMetric;
/** one bar of a BalanceChart (a missing value is null, never 0) */
export type BalanceRow = Partial<Record<EnergyMetric, Measure>> & {
  key: string;
  label: string;
  shortLabel?: string;
  missing?: boolean;
  incomplete?: boolean;
  quality?: number | null;
};
/** a bar row with the stacked / single values the chart reads */
type BalanceBar = BalanceRow & { pa?: Measure; pi?: Measure; ca?: Measure; cs?: Measure; single?: Measure };
/** a curve of the explorer chart */
export type ExplorerCurve = { key: string; label: string; unit: string; phase?: number | string | null };
/** a time row of the explorer chart: curve values by curve key (null = missing) */
export type ExplorerRow = { label: string; stamp: string; [curveKey: string]: number | string | null | undefined };
const AUTO_LIGHT = '#7fbaa8'; // autoconsommation seen from the consumption bar (lighter green, as in the design)

function HatchDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="rgba(255,255,255,.55)" />
        <rect width="3.5" height="8" fill="#c9d1e0" />
      </pattern>
    </defs>
  );
}

type BarTooltipProps = {
  active?: boolean;
  payload?: { payload: BalanceRow }[];
  mode: BalanceMode;
  unit: string;
  t: TFunction<'energy'>;
  lng: string;
};
function BarTooltip({ active, payload, mode, unit, t, lng }: BarTooltipProps) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  const f = (v: Measure | undefined) => (v === null || v === undefined ? t('chart.missingShort') : `${fmtNum(v, unit === '%' ? 0 : 1, lng)} ${unit}`);
  return (
    <div className="bg-white/95 border border-line rounded-xl shadow-pop px-3 py-2 text-[12px] leading-5 text-ink" dir="auto">
      <strong className="block">{row.label}</strong>
      {row.missing ? <span>{t('chart.missingDay')}</span> : mode === 'bilan' ? (
        <>
          <span className="block"><span style={{ color: COLORS.production }}>●</span> {t('series.production')} · {f(row.production)}</span>
          <span className="block"><span style={{ color: COLORS.consumption }}>●</span> {t('series.consumption')} · {f(row.consumption)}</span>
          <span className="block"><span style={{ color: COLORS.selfConsumption }}>●</span> {t('series.selfConsumption')} · {f(row.selfConsumption)}</span>
          <span className="block"><span style={{ color: COLORS.injection }}>●</span> {t('series.injection')} · {f(row.injection)}</span>
          <span className="block"><span style={{ color: COLORS.stegSupplement }}>●</span> {t('series.stegSupplement')} · {f(row.stegSupplement)}</span>
        </>
      ) : <span>{t(`series.${mode === 'quality' ? 'quality' : mode}`)} · {f(mode === 'quality' ? row.quality : row[mode])}</span>}
      {row.incomplete ? <span className="block font-semibold text-warn-ink">{t('chart.incomplete')}</span> : null}
    </div>
  );
}

/**
 * Daily/hourly/monthly bars.
 *   mode: 'bilan' (left stack production = autoconsommation + injection, right stack consumption = autoconsommation + complément STEG)
 *         | 'production' | 'consumption' | 'selfConsumption' | 'injection' | 'stegSupplement' | 'quality'
 *   rows: [{ label, shortLabel, missing, incomplete, <metric> }] — hidden: Set of series names the legend switched off
 */
type BalanceChartProps = {
  rows: BalanceRow[];
  mode: BalanceMode;
  hidden?: Set<string>;
  height?: number;
  ariaLabel?: string;
  unit?: string;
  lightRight?: boolean;
  lng?: string;
};
export function BalanceChart({ rows, mode, hidden = new Set(), height = 340, ariaLabel, unit = 'kWh', lightRight = true, lng = 'fr' }: BalanceChartProps) {
  const { t } = useTranslation('energy');
  const hatchId = `h${useId().replace(/[^a-z0-9]/gi, '')}`;
  const data = useMemo(() => rows.map((r) => {
    const o: BalanceBar = { ...r };
    if (mode === 'bilan') {
      const hide = (k: EnergyMetric) => (hidden.has(k) ? null : r[k] ?? null);
      o.pa = hide('selfConsumption'); o.pi = hide('injection'); o.ca = hide('selfConsumption'); o.cs = hide('stegSupplement');
    } else o.single = mode === 'quality' ? r.quality : r[mode] ?? null;
    return o;
  }), [rows, mode, hidden]);
  const flagged = rows.filter((r) => r.missing || r.incomplete);
  const dense = rows.length > 14;
  const color = mode === 'quality' ? '#3f65ae' : COLORS[mode as EnergyMetric];
  const cells = (key: string, fill: string) => data.map((r, i) => <Cell key={`${key}${i}`} fill={fill} fillOpacity={r.incomplete ? 0.4 : 1} />);
  return (
    <div role="img" aria-label={ariaLabel} dir="ltr" style={{ width: '100%', height, minWidth: 0 }}>
      <ul className="sr-only" aria-hidden="true">
        {rows.map((r) => <li key={r.key}>{r.missing ? `${r.label} · ${t('chart.missingShort')}` : mode === 'bilan'
          ? `${r.label} · ${(['production', 'consumption', 'selfConsumption', 'injection', 'stegSupplement'] satisfies EnergyMetric[]).map((k) => `${t(`series.${k}`)} ${fmtNum(r[k], 1, lng)} ${unit}`).join(' · ')}`
          : `${r.label} · ${t(`series.${mode}`)} ${fmtNum(mode === 'quality' ? r.quality : r[mode], mode === 'quality' ? 0 : 1, lng)} ${unit}`}</li>)}
      </ul>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 800, height }}>
        <ComposedChart data={data} margin={{ top: 26, right: 8, bottom: 0, left: 0 }} barGap={3} barCategoryGap={dense ? '12%' : '24%'}>
          <HatchDefs id={hatchId} />
          <CartesianGrid stroke="rgba(24,35,59,.08)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: dense ? 10 : 13, fill: '#3a4660' }} tickLine={false} axisLine={false} interval={dense ? Math.ceil(rows.length / 12) - 1 : 0} />
          <YAxis tick={{ fontSize: 12, fill: '#5f6d88' }} tickLine={false} axisLine={false} width={44} domain={mode === 'quality' ? [0, 100] : [0, 'auto']} allowDecimals={false}
            label={{ value: unit, position: 'top', offset: 12, fill: '#5f6d88', fontSize: 12, dx: 8 }} tickFormatter={(v) => fmtNum(v, 0, lng)} />
          <Tooltip cursor={{ fill: 'rgba(63,101,174,.06)' }} content={<BarTooltip mode={mode} unit={unit} t={t} lng={lng} />} />
          {mode === 'bilan' ? [
            <Bar key="pa" dataKey="pa" stackId="p" fill={COLORS.selfConsumption} isAnimationActive={false} maxBarSize={46}>{cells('pa', COLORS.selfConsumption)}</Bar>,
            <Bar key="pi" dataKey="pi" stackId="p" fill={COLORS.injection} isAnimationActive={false} maxBarSize={46} radius={[4, 4, 0, 0]}>{cells('pi', COLORS.injection)}</Bar>,
            <Bar key="ca" dataKey="ca" stackId="c" fill={COLORS.selfConsumption} isAnimationActive={false} maxBarSize={46}>{cells('ca', lightRight ? AUTO_LIGHT : COLORS.selfConsumption)}</Bar>,
            <Bar key="cs" dataKey="cs" stackId="c" fill={COLORS.stegSupplement} isAnimationActive={false} maxBarSize={46} radius={[4, 4, 0, 0]}>{cells('cs', COLORS.stegSupplement)}</Bar>,
          ] : (
            <Bar dataKey="single" fill={color} isAnimationActive={false} maxBarSize={64} radius={[4, 4, 0, 0]}>{cells('s', color)}</Bar>
          )}
          {flagged.map((r) => (
            <ReferenceArea key={r.key} x1={r.label} x2={r.label} fill={`url(#${hatchId})`} fillOpacity={r.missing ? 0.95 : 0.8} stroke="none" ifOverflow="visible"
              label={r.incomplete ? { value: t('chart.incomplete'), position: 'top', fill: '#8a5414', fontSize: 14, fontWeight: 700 } : undefined} />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── explorer: several curves, 2 units (left / right axis), missing period hatched, zoom ─────
const PALETTE = ['#3f65ae', '#f6c344', '#f6c344', '#2b3f73', '#d78a24', '#7f64c5'];
export const curveColor = (i: number) => PALETTE[i % PALETTE.length];
export const curveDash = (c: { phase?: number | string | null }) => (c.phase === 2 ? '6 4' : c.phase === 3 ? '2 3' : undefined);

type ExplorerTooltipProps = {
  active?: boolean;
  payload?: { payload: ExplorerRow }[];
  curves: ExplorerCurve[];
  t: TFunction<'energy'>;
  lng: string;
  units: Record<string, string>;
};
function ExplorerTooltip({ active, payload, curves, t, lng, units }: ExplorerTooltipProps) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="bg-white/95 border border-line rounded-xl shadow-pop px-3 py-2 text-[12px] leading-5 text-ink max-w-[320px]">
      <strong className="block">{row.stamp}</strong>
      {curves.map((c, i) => (
        <span key={c.key} className="block"><span style={{ color: curveColor(i) }}>●</span> {c.label} · {row[c.key] === null || row[c.key] === undefined ? t('chart.missingShort') : `${fmtNum(row[c.key] as number, c.unit === 'cos φ' ? 3 : 2, lng)} ${units[c.unit] || c.unit}`}</span>
      ))}
    </div>
  );
}

type ExplorerChartProps = {
  data: ExplorerRow[];
  curves: ExplorerCurve[];
  missingFromIndex: number | null;
  compare: boolean;
  height?: number;
  ariaLabel?: string;
  lng?: string;
  compact?: boolean;
  resetKey?: number;
  onZoomChange?: (zoomed: boolean) => void;
};
export function ExplorerChart({ data, curves, missingFromIndex, compare, height = 300, ariaLabel, lng = 'fr', compact = false, resetKey = 0, onZoomChange }: ExplorerChartProps) {
  const { t } = useTranslation('energy');
  const hatchId = `x${useId().replace(/[^a-z0-9]/gi, '')}`;
  const rows = useMemo(() => data.map((r, i) => ({ ...r, idx: i })), [data]);
  const n = rows.length;
  const [range, setRange] = useState([0, Math.max(0, n - 1)]);
  const start = Math.min(range[0], n - 1); const end = Math.min(Math.max(range[1], start), n - 1);
  const units = useMemo(() => [...new Set(curves.map((c) => c.unit))], [curves]);
  const axisOf = (u: string) => (units.indexOf(u) === 0 ? 'left' : 'right');
  const ticks = useMemo(() => {
    const k = compact ? 4 : 7; const span = Math.max(1, end - start);
    return Array.from({ length: k }, (_, i) => Math.round(start + (span * i) / (k - 1)));
  }, [start, end, compact]);
  const domainOf = (u: string): [number | 'auto', number | 'auto'] => (u === 'cos φ' ? [0, 1] : u === 'Hz' ? ['auto', 'auto'] : [0, 'auto']);
  return (
    <div role="img" aria-label={ariaLabel} dir="ltr" style={{ width: '100%', height, minWidth: 0 }}>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height }}>
        <ComposedChart data={rows} margin={{ top: 22, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <pattern id={hatchId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="rgba(255,255,255,.4)" />
              <rect width="3" height="8" fill="#dfe5f0" />
            </pattern>
          </defs>
          <CartesianGrid stroke="rgba(24,35,59,.08)" vertical={false} />
          <XAxis type="number" dataKey="idx" domain={[start, end]} ticks={ticks} allowDataOverflow tickFormatter={(i) => rows[Math.round(i)]?.label ?? ''} tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} />
          {units.map((u) => (
            <YAxis key={u} yAxisId={axisOf(u)} orientation={axisOf(u) === 'left' ? 'left' : 'right'} domain={domainOf(u)} tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} width={compact ? 34 : 44}
              tickFormatter={(v) => (u === 'cos φ' ? fmtNum(v, 2, lng) : fmtNum(v, u === 'Hz' ? 2 : 0, lng))}
              label={{ value: u, position: 'top', offset: 10, fill: '#5f6d88', fontSize: 11 }} />
          ))}
          <Tooltip content={<ExplorerTooltip curves={curves} t={t} lng={lng} units={{}} />} />
          {missingFromIndex !== null ? (
            <ReferenceArea yAxisId={axisOf(units[0])} x1={missingFromIndex} x2={n - 1} fill={`url(#${hatchId})`} stroke="none" ifOverflow="hidden"
              label={{ value: t('chart.missingShort'), position: 'insideTopLeft', fill: '#5f6d88', fontSize: 11, offset: 8 }} />
          ) : null}
          {compare ? curves.map((c, i) => (
            <Line key={`${c.key}_prev`} yAxisId={axisOf(c.unit)} dataKey={`${c.key}_prev`} stroke={curveColor(i)} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="2 3" dot={false} connectNulls={false} isAnimationActive={false} legendType="none" />
          )) : null}
          {curves.map((c, i) => (
            <Line key={c.key} yAxisId={axisOf(c.unit)} dataKey={c.key} stroke={curveColor(i)} strokeWidth={2} strokeDasharray={curveDash(c)} dot={false} connectNulls={false} isAnimationActive={false} />
          ))}
          {n > 12 ? (
            <Brush key={resetKey} dataKey="label" height={16} stroke="#3f65ae" fill="rgba(63,101,174,.12)" travellerWidth={8} startIndex={start} endIndex={end} tickFormatter={() => ''}
              onChange={(r) => { setRange([r.startIndex, r.endIndex]); onZoomChange?.(r.startIndex !== 0 || r.endIndex !== n - 1); }} />
          ) : null}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
