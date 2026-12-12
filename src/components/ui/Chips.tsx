'use client';
import type { ReactNode } from 'react';
import { cx } from './cx';

type ChipsProps = {
  value?: unknown;
  onChange?: (value: any) => void;
  options: { value: unknown; label?: ReactNode; count?: number | string | null }[];
  label?: string;
  tone?: string;
  className?: string;
};
/** Filter chips (single choice). options: [{ value, label, count? }] — aria-pressed on each chip. */
export default function Chips({ value, onChange, options, label, tone = 'light', className = '' }: ChipsProps) {
  return (
    <div role="group" aria-label={label} className={cx('flex flex-wrap gap-2', className)}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={String(o.value)} type="button" aria-pressed={on} onClick={() => onChange?.(o.value)}
            className={cx('min-h-[36px] px-3.5 rounded-pill text-[13px] font-semibold border transition-colors',
              tone === 'dark'
                ? on ? 'bg-white text-navy-2 border-white' : 'bg-white/10 text-white border-white/20'
                : on ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:bg-[#f6f8fc]')}>
            {o.label}{o.count != null ? <>{' '}<span className="ms-0.5 opacity-70">{o.count}</span></> : null}
          </button>
        );
      })}
    </div>
  );
}
