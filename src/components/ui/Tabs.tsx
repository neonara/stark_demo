'use client';
import { useId, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { cx } from './cx';

type TabItem = { value: string; label?: ReactNode; count?: number | string | null };
type TabsProps = {
  value?: string;
  onChange: (value: string) => void;
  tabs: TabItem[];
  label?: string;
  className?: string;
  children?: ReactNode;
};
/** Tabs with roving focus (←/→/Home/End). panels are rendered by the caller via `renderPanel` or children keyed on value. */
export function Tabs({ value, onChange, tabs, label, className = '', children }: TabsProps) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = tabs.length;
    const rtl = document.documentElement.dir === 'rtl';
    let j = null;
    if (e.key === 'ArrowRight') j = (i + (rtl ? -1 : 1) + n) % n;
    if (e.key === 'ArrowLeft') j = (i + (rtl ? 1 : -1) + n) % n;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = n - 1;
    if (j !== null) { e.preventDefault(); onChange(tabs[j].value); refs.current[j]?.focus(); }
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex gap-1 border-b border-line overflow-x-auto">
        {tabs.map((t, i) => {
          const on = t.value === value;
          return (
            <button key={t.value} ref={(el) => { refs.current[i] = el; }} role="tab" type="button" id={`${id}-t-${t.value}`} aria-selected={on}
              aria-controls={`${id}-p-${t.value}`} tabIndex={on ? 0 : -1} onClick={() => onChange(t.value)} onKeyDown={(e) => onKey(e, i)}
              className={cx('min-h-[44px] px-4 text-[14px] font-semibold whitespace-nowrap border-b-[3px] -mb-px', on ? 'border-brand text-brand' : 'border-transparent text-ink-2 hover:text-ink')}>
              {t.label}{t.count != null ? <span className="ms-1.5 text-[12px] opacity-70">{t.count}</span> : null}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-p-${value}`} aria-labelledby={`${id}-t-${value}`} className="pt-4">{children}</div>
    </div>
  );
}

type SegmentedProps = {
  value?: string;
  onChange: (value: string) => void;
  options: { value: string; label?: ReactNode }[];
  label?: string;
  className?: string;
};
/** Segmented control (Liste / Carte…) — toggle buttons with aria-pressed, as in the design. */
export function Segmented({ value, onChange, options, label, className = '' }: SegmentedProps) {
  return (
    <div role="group" aria-label={label} className={cx('flex bg-white border border-line rounded-field p-1 text-[13px]', className)}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={o.value} type="button" aria-pressed={on} onClick={() => onChange(o.value)}
            className={cx('min-h-[36px] px-3.5 rounded-[10px] font-semibold', on ? 'bg-brand-soft text-brand' : 'text-muted bg-transparent')}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
export default Tabs;
