'use client';
// Small building blocks shared by the Super Admin screens (header, pill tabs, status pills, helpers).
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { cloneElement, isValidElement, useId } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { DropMenu, cx } from '@/components/ui';
import { fmtDate } from '@/lib/format';
import { NOW } from '@/lib/clock';
import { trialLeft } from '@/mocks/sa';
import type { OrgStatus as OrgStatusId } from '@/types/core';
import type { SaOrg } from '@/types/sa';

export const BASE = '/v2/super-admin';

/** page title row — the h1 sizes differ from page to page in the design (28/30/34 px) */
type SaHeaderProps = {
  title: ReactNode;
  tag?: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
};
export function SaHeader({ title, tag, sub, actions, size = 'md' }: SaHeaderProps) {
  const cls = { sm: 'text-[28px] leading-9 font-semibold', md: 'text-[30px] leading-[38px] font-extrabold', lg: 'text-[34px] leading-[42px] font-extrabold tracking-[-.01em]' }[size];
  return (
    <div className="flex flex-wrap justify-between items-end gap-4">
      <div>
        <h1 className={cx('m-0', cls)}>
          {title}{tag ? <> <span className="text-[12px] font-bold text-muted align-middle">{tag}</span></> : null}
        </h1>
        {sub ? <p className={cx('mt-1 mb-0 max-w-[760px]', size === 'lg' ? 'text-[16px] text-ink-2' : 'text-[14px] text-th')}>{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2.5 items-center">{actions}</div> : null}
    </div>
  );
}

/** rounded « chip » tabs (Référentiels / IA et conformité): the selected one has a 2 px brand border */
type PillTab<V extends string = string> = { value: V; label: ReactNode; count?: ReactNode };
type PillTabsProps<V extends string = string> = {
  value: V;
  onChange: (value: V) => void;
  tabs: PillTab<V>[];
  label?: string;
};
export function PillTabs<V extends string = string>({ value, onChange, tabs, label }: PillTabsProps<V>) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {tabs.map((tb) => {
        const on = tb.value === value;
        return (
          <button key={tb.value} type="button" role="tab" aria-selected={on} onClick={() => onChange(tb.value)}
            className={cx('h-10 px-4 rounded-pill text-[13px] cursor-pointer', on ? 'bg-brand-soft text-brand border-2 border-brand font-semibold' : 'bg-white text-ink border border-line font-medium hover:bg-[#f6f8fc]')}>
            {tb.label}{tb.count != null ? ' ' : null}{tb.count != null ? <span className="ms-1.5 text-[12px] opacity-75">{tb.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const STATUS_STYLE: Record<OrgStatusId, [string, string]> = {
  trial: ['#edf3ff', '#3f65ae'], active: ['#e9f8f2', '#168760'], 'read-only': ['#fff5e6', '#a8661a'], suspended: ['#fff0f1', '#c3454e'],
};
export const STATUS_DOT: Record<OrgStatusId, string> = { trial: '#3f65ae', active: '#168760', 'read-only': '#d78a24', suspended: '#c3454e' };
/** organisation status pill (dot + label) — `big` is the 13 px variant of the fiche */
type OrgStatusProps = { status: OrgStatusId; big?: boolean; className?: string };
export function OrgStatus({ status, big = false, className = '' }: OrgStatusProps) {
  const { t } = useTranslation('sa');
  const [bg, fg] = STATUS_STYLE[status] || STATUS_STYLE.trial;
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-pill font-semibold whitespace-nowrap', big ? 'px-3 py-1 text-[13px]' : 'px-2.5 py-1 text-[12px]', className)} style={{ background: bg, color: fg }}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />{t(`status.${status}`)}
    </span>
  );
}

type TypeTagProps = { type: ReactNode; dark?: boolean };
export function TypeTag({ type, dark = false }: TypeTagProps) {
  return <span className={cx('text-[11px] px-2 py-0.5 rounded-[10px] border', dark ? 'border-[#3a4f7a] text-[#c8d3ea]' : 'bg-white/50 border-line text-muted')}>{type}</span>;
}

/** « 1 j restant » / « Expiré le 28/11/2026 » / « — » */
export function useTrialLabel() {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  return (org: Pick<SaOrg, 'status' | 'trialEndsAt' | 'expiredAt'>, short = false) => {
    if (org.status === 'trial') {
      const n = trialLeft(org);
      return short ? t('dayCount', { count: n }) : t('orgs.daysLeft', { count: n });
    }
    if (org.status === 'read-only' && org.expiredAt) return short ? t('dash.expired') : t('orgs.expiredOn', { date: fmtDate(org.expiredAt, 'DD/MM/YYYY', lng) });
    return null;
  };
}

export const nowLabel = (lng: string, withTime = false) => `${fmtDate(NOW, 'ddd DD/MM/YYYY', lng)}${withTime ? `, ${fmtDate(NOW, 'HH:mm', lng)}` : ''}`;

type AvatarProps = { name?: string; initials: ReactNode };
export function Avatar({ name, initials }: AvatarProps) {
  return <span className="w-[30px] h-[30px] rounded-full bg-brand-soft text-brand flex items-center justify-center font-bold text-[11px] flex-none" aria-hidden="true">{initials}</span>;
}

/** coloured dot + text (statuses of the « État de la collecte » card, severities…) */
type DotProps = { color: string; className?: string };
export function Dot({ color, className = '' }: DotProps) {
  return <span className={cx('inline-block w-2 h-2 rounded-full flex-none', className)} style={{ background: color }} aria-hidden="true" />;
}

export const triggerBtn = 'h-11 px-3.5 rounded-field border border-line bg-white text-[14px] cursor-pointer hover:bg-[#f6f8fc] aria-expanded:border-brand';

/** « · 25 par page ▾ » — footer control next to the « 1–25 sur 28 » counter */
type PageSizeProps = { value: number; onChange: (n: number) => void; options?: number[] };
export function PageSize({ value, onChange, options = [10, 25, 50] }: PageSizeProps) {
  const { t } = useTranslation('sa');
  const text = `${t('common.perPage', { count: value })} ▾`;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true">·</span>
      <DropMenu label={text} trigger={text} anchor="top end" triggerClassName="bg-transparent border-0 p-0 text-[13px] text-muted cursor-pointer font-medium"
        items={options.map((n) => ({ label: t('common.perPage', { count: n }), onClick: () => onChange(n) }))} />
    </span>
  );
}

/**
 * Labelled field. The <label> carries the label text, the required mark and the hint/error so that its
 * accessible name matches the design (« Matricule fiscal Format attendu… »). Selects keep their label
 * apart (their option list must not leak into the name). Inline-block boxes keep innerText on one line.
 */
/** ARIA attributes SaField hands to its control. */
export type SaFieldAria = { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; 'aria-required'?: boolean };
type SaFieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: ReactNode | ((aria: SaFieldAria) => ReactNode);
  className?: string;
  select?: boolean;
};
export function SaField({ label, hint, error, required, children, className = '', select = false }: SaFieldProps) {
  const id = useId();
  const note = error || hint;
  const aria: SaFieldAria = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': note ? `${id}-note` : undefined, 'aria-required': required || undefined };
  const control = typeof children === 'function' ? children(aria) : isValidElement(children) ? cloneElement(children as ReactElement<SaFieldAria>, aria) : children;
  const noteEl = note ? <span id={`${id}-note`} role={error ? 'alert' : undefined} className={cx('inline-block w-full mt-1.5 text-[12px]', error ? 'font-semibold text-danger' : 'font-normal text-muted')}>{note}</span> : null;
  const text = <span className="inline-block w-full mb-1.5">{label}{required ? <span className="text-danger" aria-hidden="true"> *</span> : null}</span>;
  if (select) {
    return (
      <div className={cx('flex flex-col gap-1.5 min-w-0', className)}>
        <label htmlFor={id} className="text-[13px] font-semibold text-ink">{label}{required ? <span className="text-danger" aria-hidden="true"> *</span> : null}</label>
        {control}
        {note ? <span id={`${id}-note`} role={error ? 'alert' : undefined} className={cx('text-[12px]', error ? 'font-semibold text-danger' : 'font-normal text-muted')}>{note}</span> : null}
      </div>
    );
  }
  return (
    <label htmlFor={id} className={cx('block text-[13px] font-semibold text-ink min-w-0', className)}>
      {text}
      <span className="inline-block w-full align-top">{control}</span>
      {noteEl}
    </label>
  );
}
