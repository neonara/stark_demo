'use client';
import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTranslation } from 'react-i18next';

/**
 * recharts wrapper — « missing data is NEVER zero »:
 *   • lines/areas break at a missing point (null) — connectNulls is false
 *   • a missing day has NO bar
 *   • the tooltip says « Donnée manquante » instead of 0
 * series: [{ key, name, color, type: 'line'|'area'|'bar', stackId?, yAxisId? }]  (use the fixed SERIES colours)
 */
export default function TimeChart({ data, xKey = 'x', series, height = 260, unit = '', ariaLabel, legend = true, className = '' }) {
  const { t } = useTranslation();
  const fmt = (v) => (v === null || v === undefined ? t('table.missing') : `${v}${unit ? ' ' + unit : ''}`);
  return (
    <div role="img" aria-label={ariaLabel} className={className} style={{ width: '100%', height, minWidth: 0 }} dir="ltr">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height }}>
        <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="rgba(24,35,59,.08)" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#5f6d88' }} tickLine={false} axisLine={false} width={40} unit={unit ? '' : undefined} />
          <Tooltip formatter={(v, n) => [fmt(v), n]} />
          {legend ? <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} /> : null}
          {series.map((s) => s.type === 'bar'
            ? <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} stackId={s.stackId} radius={[4, 4, 0, 0]} isAnimationActive={false} />
            : s.type === 'area'
              ? <Area key={s.key} dataKey={s.key} name={s.name} stroke={s.color} fill={s.color} fillOpacity={0.18} strokeWidth={2.5} connectNulls={false} dot={false} isAnimationActive={false} />
              : <Line key={s.key} dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.5} connectNulls={false} dot={false} isAnimationActive={false} />)}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
