'use client';
// Small presentational helpers shared by the Exploitant / Installateur / Support screens
// (page title as in the design, top-bordered stat tile, 11 px status pill, section heading with link).
import Link from 'next/link';
import type { KeyboardEvent, ReactNode } from 'react';
import { cx } from '@/components/ui';
import { TONES } from '@/components/ui/Badge';

/** <h1> + optional phase tag + sub line + actions (design sizes: lg = 34/42, md = 30/38) */
type TitleProps = { title: ReactNode; tag?: ReactNode; sub?: ReactNode; actions?: ReactNode; size?: 'md' | 'lg' };
export function Title({ title, tag, sub, actions, size = 'md' }: TitleProps) {
  return (
    <div className="flex flex-wrap justify-between items-end gap-4">
      <div>
        <h1 className={cx('m-0 font-extrabold', size === 'lg' ? 'text-[34px] leading-[42px]' : 'text-[30px] leading-[38px]')}>
          {title}{tag ? <> <span className="text-[12px] font-bold text-muted align-middle">{tag}</span></> : null}
        </h1>
        {sub ? <p className={cx('mt-1 mb-0 text-ink-2', size === 'lg' ? 'text-[16px]' : 'text-[14px] max-w-[760px] !text-th')}>{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2.5 items-center">{actions}</div> : null}
    </div>
  );
}

/** link-styled primary button (design: 44 px high, radius 14) */
export const primaryLinkCls = 'h-11 px-[18px] rounded-field bg-brand hover:bg-brand-dark text-white font-semibold no-underline inline-flex items-center';

/** glass tile with a coloured top border: label, big value, sub */
type StatTileProps = { label: ReactNode; value: ReactNode; sub?: ReactNode; color: string };
export function StatTile({ label, value, sub, color }: StatTileProps) {
  return (
    <div className="glass p-[18px] !rounded-[20px]" style={{ borderTop: `4px solid ${color}` }}>
      <div className="text-[13px] font-semibold text-ink-2">{label}</div>
      <div className="text-[26px] font-extrabold mt-1"><bdi>{value}</bdi></div>
      {sub ? <div className="text-[12px] text-muted">{sub}</div> : null}
    </div>
  );
}

/** 11 px bold pill used on cards (technician state…) */
type PillProps = { tone?: string; children?: ReactNode; className?: string };
export function Pill({ tone = 'muted', children, className = '' }: PillProps) {
  const [bg, fg] = TONES[tone] || TONES.muted;
  return <span className={cx('text-[11px] font-bold px-2.5 py-[3px] rounded-chip whitespace-nowrap', className)} style={{ background: bg, color: fg }}>{children}</span>;
}

/** section heading with a « → » link on the other side */
type SectionHeadProps = { title: ReactNode; tag?: ReactNode; href?: string; link?: ReactNode };
export function SectionHead({ title, tag, href, link }: SectionHeadProps) {
  return (
    <div className="flex justify-between items-center gap-3">
      <h2 className="m-0 text-[17px] font-bold">{title}{tag ? <> <span className="text-[11px] text-muted font-normal">{tag}</span></> : null}</h2>
      {href ? <Link href={href} className="text-[13px] font-semibold text-brand-dark">{link} <span aria-hidden="true" className="rtl-flip inline-block">→</span></Link> : null}
    </div>
  );
}

/** avatar bubble with initials */
type AvatarProps = { initials: ReactNode; size?: number; solid?: boolean; className?: string };
export function Avatar({ initials, size = 36, solid = false, className = '' }: AvatarProps) {
  return (
    <span aria-hidden="true" className={cx('rounded-full flex items-center justify-center font-bold flex-none', solid ? 'bg-brand text-white' : 'bg-brand-soft text-brand', className)} style={{ width: size, height: size, fontSize: size >= 44 ? 15 : 12 }}>{initials}</span>
  );
}

/** pill tabs of the design (selected: 2 px brand border on a soft background) — role=tablist with roving arrow keys */
type PillTab<V extends string = string> = { value: V; label: ReactNode; count?: ReactNode };
type PillTabsProps<V extends string = string> = { value: V; onChange: (value: V) => void; tabs: PillTab<V>[]; label?: string; className?: string };
export function PillTabs<V extends string = string>({ value, onChange, tabs, label, className = '' }: PillTabsProps<V>) {
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
    const n = tabs.length;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + (rtl ? -1 : 1) + n) % n;
    if (e.key === 'ArrowLeft') j = (i + (rtl ? 1 : -1) + n) % n;
    if (j !== null) { e.preventDefault(); onChange(tabs[j].value); (e.currentTarget.parentElement!.children[j] as HTMLElement | undefined)?.focus(); }
  };
  return (
    <div role="tablist" aria-label={label} className={cx('flex flex-wrap gap-2', className)}>
      {tabs.map((tab, i) => {
        const on = tab.value === value;
        return (
          <button key={tab.value} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => onChange(tab.value)} onKeyDown={(e) => onKey(e, i)}
            className={cx('min-h-[40px] px-4 rounded-field flex items-center text-[13px]', on ? 'border-2 border-brand bg-brand-soft text-brand-dark font-bold' : 'border border-line bg-white/70 text-ink hover:bg-white')}>
            {tab.label}{tab.count != null ? <span className="ms-1.5 opacity-70 font-normal">{tab.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
