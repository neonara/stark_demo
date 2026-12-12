// Fixed series colours + helpers that enforce « missing data is NEVER zero ».
import type { SeriesDef } from '@/types/energy';

export const SERIES = {
  production: { color: '#3f65ae', key: 'production' },
  consommation: { color: '#f6c344', key: 'consumption' },
  autoconsommation: { color: '#168760', key: 'selfConsumption' },
  injection: { color: '#7f64c5', key: 'injection' },
  complementSteg: { color: '#c3454e', key: 'stegSupplement' },
} satisfies Record<string, SeriesDef>;
export const SERIES_COLORS = Object.fromEntries(Object.entries(SERIES).map(([k, v]) => [k, v.color]));

/** a point is { x, y } with y === null (or undefined) when the measurement is missing */
export const isMissing = (v: unknown) => v === null || v === undefined || Number.isNaN(v);

/**
 * Sum that ignores gaps and reports them: { total, missing, count }.
 * A series with only gaps gives total === null (displayed « — », never 0).
 */
export function sumWithGaps(values: (number | null | undefined)[]) {
  let total = 0, present = 0, missing = 0;
  for (const v of values) { if (isMissing(v)) missing += 1; else { total += v!; present += 1; } }
  return { total: present ? total : null, missing, count: values.length, present };
}

/** recharts: keep null so the line breaks (connectNulls=false) and bars are not drawn */
export const withGaps = <R extends object>(rows: R[], keys: (keyof R & string)[]) => rows.map((r) => ({ ...r, ...Object.fromEntries(keys.map((k) => [k, isMissing(r[k]) ? null : r[k]])) }));
