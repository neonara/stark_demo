'use client';
// Small presentational pieces shared by the « logs » and « admin » screens (page head, KPI tile with a coloured top border, pills).
import type { ReactNode } from 'react';
import { cx } from '@/components/ui';

/** Page title block of the design: 30/800 title + optional phase tag (P1 / W7) + one-line description, actions on the other side. */
type PageHeadProps = { title: ReactNode; tag?: ReactNode; sub?: ReactNode; actions?: ReactNode; className?: string };
export function PageHead({ title, tag, sub, actions, className = '' }: PageHeadProps) {
  return (
    <div className={cx('flex flex-wrap justify-between items-end gap-4', className)}>
      <div>
        <h1 className="m-0 text-[30px] leading-[38px] font-extrabold">
          {title}{tag ? <> <span className="text-[12px] font-bold text-muted-design align-middle">{tag}</span></> : null}
        </h1>
        {sub ? <p className="mt-1 mb-0 text-[14px] text-th max-w-[760px]">{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2.5 items-center">{actions}</div> : null}
    </div>
  );
}

/** glass tile with a 4px coloured top border (access-history KPIs, AI figures) */
type TopTileProps = { color: string; label: ReactNode; value: ReactNode; sub?: ReactNode; className?: string };
export function TopTile({ color, label, value, sub, className = '' }: TopTileProps) {
  return (
    <div className={cx('glass !border-t-4 p-[18px]', className)} style={{ borderTopColor: color }}>
      <div className="text-[13px] font-semibold text-ink-2">{label}</div>
      <div className="text-[26px] font-extrabold mt-1"><bdi>{value}</bdi></div>
      {sub ? <div className="text-[12px] text-muted-design">{sub}</div> : null}
    </div>
  );
}

/** exact tone pairs used by the design for result / category pills */
export const PILL: Record<string, [string, string]> = {
  ok: ['#e9f8f2', '#11684a'], danger: ['#fff0f1', '#b23a43'], warn: ['#fff5e6', '#8a5414'], info: ['#edf3ff', '#315493'],
  violet: ['#f1edfb', '#5e48a6'], yellow: ['#fff7dc', '#6e5200'], muted: ['#eef1f6', '#4f5b72'],
};
/** pill; dot adds the round status dot (results), compact gives the small category tag */
type PillProps = { tone?: string; dot?: boolean; compact?: boolean; children?: ReactNode; className?: string };
export function Pill({ tone = 'muted', dot = false, compact = false, children, className = '' }: PillProps) {
  const [bg, fg] = PILL[tone] || PILL.muted;
  return (
    <span className={cx('inline-flex items-center whitespace-nowrap font-bold', compact ? 'text-[11px] px-2 py-0.5 rounded-[10px] gap-1' : 'gap-1.5 text-[12px] px-2.5 py-1 rounded-pill', className)} style={{ background: bg, color: fg }}>
      {dot ? <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
