'use client';
// Platform-wide production / consumption curve (Jour / Semaine / Mois / Année).
// A missing value is a GAP (never 0). The day view marks « maintenant » with a dashed line.
import { Area, CartesianGrid, ComposedChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { SERIES } from '@/lib/energy';
import { fmtNum } from '@/lib/format';

/** One point of the curve: x label (« HH:mm », « DD/MM » or month « MM ») and the three series (null = missing). */
type PlatformRow = { x: string } & Record<'production' | 'consumption' | 'selfConsumption', number | null>;
type PlatformChartProps = { rows: PlatformRow[]; kind: string; ariaLabel?: string; height?: number };

const AREAS = [
  { key: 'production', color: SERIES.production.color, fill: 0.12, name: 'series.production' },
  { key: 'consumption', color: SERIES.consommation.color, fill: 0.16, name: 'series.consumption' },
  { key: 'selfConsumption', color: SERIES.autoconsommation.color, fill: 0.16, name: 'series.selfConsumption' },
];

export default function PlatformChart({ rows, kind, ariaLabel, height = 240 }: PlatformChartProps) {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const { lng } = useLanguage();
  const month = (m: unknown) => new Date(2026, Number(m) - 1, 1).toLocaleString(lng === 'ar' ? 'ar-TN-u-nu-latn' : lng === 'en' ? 'en-GB' : 'fr-FR', { month: 'short' });
  const dayTicks = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];
  const tick = kind === 'day' ? (v: string) => `${v.slice(0, 2)}h` : kind === 'year' ? month : (v: string) => v;
  const fmt = (v: number | null | undefined) => (v === null || v === undefined ? tc('table.missing') : `${fmtNum(v, kind === 'day' ? 1 : 0, lng)} kWh`);
  return (
    <div role="img" aria-label={ariaLabel} dir="ltr" style={{ width: '100%', height, minWidth: 0 }}>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height }}>
        <ComposedChart data={rows} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#e3e8f1" vertical={false} />
          <XAxis dataKey="x" ticks={kind === 'day' ? dayTicks : undefined} interval={kind === 'day' ? 0 : 'preserveStartEnd'} tickFormatter={tick} tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} minTickGap={12} />
          <YAxis domain={kind === 'day' ? [0, 600] : [0, 'auto']} ticks={kind === 'day' ? [0, 150, 300, 450, 600] : undefined} tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} width={44} tickFormatter={(v) => fmtNum(v, 0, lng)} />
          <Tooltip formatter={(v, n) => [fmt(v as number | undefined), n]} labelFormatter={(l) => (kind === 'year' ? month(l) : l)} />
          {AREAS.map((a) => (
            <Area key={a.key} dataKey={a.key} name={t(a.name)} stroke={a.color} fill={a.color} fillOpacity={a.fill} strokeWidth={2.5} connectNulls={false} dot={false} isAnimationActive={false} />
          ))}
          {kind === 'day' ? <ReferenceLine x="14:45" stroke="#71809b" strokeDasharray="4 4" /> : null}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
