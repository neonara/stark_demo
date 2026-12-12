'use client';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { SEV_TONE, STATUS_TONE } from './common';
import type { Severity, TicketStatus } from '@/types/tickets';

/** severity pill (dot + bold label), same look as the design */
type SevBadgeProps = { severity: Severity };
export function SevBadge({ severity }: SevBadgeProps) {
  const { t } = useTranslation('tickets');
  return <Badge tone={SEV_TONE[severity]} dot className="font-bold">{t(`severity.${severity}`)}</Badge>;
}

/** status pill. `view="office"` (admin / installer) or `view="exploitant"` (neutral pill, feminine wording) */
type StatusPillProps = { status: TicketStatus; view?: 'office' | 'exploitant' };
export function StatusPill({ status, view = 'office' }: StatusPillProps) {
  const { t } = useTranslation('tickets');
  if (view === 'exploitant') {
    return <span className="inline-block text-[12px] font-semibold px-2.5 py-[3px] rounded-chip bg-white/50 border border-line whitespace-nowrap">{t(`statusEx.${status}`)}</span>;
  }
  return <Badge tone={STATUS_TONE[status]} dot className="font-bold">{t(`status.${status}`)}</Badge>;
}

/**
 * Chip tabs of the design: the active chip has a 2 px brand border on a light-blue background.
 * tabs: [{ value, label, count? }] — `countInline` renders « Label (n) », otherwise « Label n » (dimmed count).
 */
/** one chip of ChipTabs */
export type ChipTab<V extends string = string> = { value: V; label: ReactNode; count?: number };
type ChipTabsProps<V extends string = string> = {
  tabs: ChipTab<V>[];
  value: V | null;
  onChange: (value: V) => void;
  label: string;
  countInline?: boolean;
  className?: string;
};
export function ChipTabs<V extends string = string>({ tabs, value, onChange, label, countInline = true, className = '' }: ChipTabsProps<V>) {
  return (
    <div role="tablist" aria-label={label} className={cx('flex flex-wrap gap-2', className)}>
      {tabs.map((tb) => {
        const on = tb.value === value;
        return (
          <button key={tb.value} type="button" role="tab" aria-selected={on} onClick={() => onChange(tb.value)}
            className={cx('h-10 px-4 rounded-pill text-[13px] inline-flex items-center whitespace-nowrap',
              on ? 'border-2 border-brand bg-brand-soft text-brand-dark font-bold' : 'border border-line bg-white/70 text-ink hover:bg-white')}>
            {tb.label}
            {tb.count != null ? (countInline ? <span className="ms-1">({tb.count})</span> : <span className="ms-1 opacity-70">{tb.count}</span>) : null}
          </button>
        );
      })}
    </div>
  );
}

/** KPI tile with a coloured 4 px top border (design: Tickets et alarmes) */
type TopKpiProps = { color: string; label: ReactNode; value: ReactNode; sub: ReactNode };
export function TopKpi({ color, label, value, sub }: TopKpiProps) {
  return (
    <div className="glass p-[18px] border-t-4" style={{ borderTopColor: color }}>
      <div className="text-[13px] font-semibold text-ink-2">{label}</div>
      <div className="text-[26px] font-extrabold mt-1"><bdi>{value}</bdi></div>
      <div className="text-[12px] text-muted">{sub}</div>
    </div>
  );
}

/** glass card whose table has no second glass layer */
export const FLAT_TABLE = '!bg-transparent !border-0 !shadow-none !rounded-none [backdrop-filter:none]';
