'use client';
// Small building blocks shared by the energy screens (roles, Super Admin, client, explorer).
import { useTranslation } from 'react-i18next';
import { cx } from '@/components/ui';
import { COLORS } from './charts';

/** numbered step bubble: navy (desktop) or yellow (client phone, dark glass) */
export function StepBadge({ n, tone = 'light', soft = false }) {
  return (
    <span className={cx('inline-flex items-center justify-center flex-none rounded-full font-extrabold text-[12px]', tone === 'dark' ? 'w-6 h-6' : 'w-[22px] h-[22px]',
      tone === 'dark' ? (soft ? 'bg-white/20 text-white' : 'bg-sun text-navy-2') : 'bg-navy-2 text-white')} aria-hidden="true">{n}</span>
  );
}

export function StepTitle({ n, children, tone = 'light', as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={cx('m-0 flex items-center gap-2 text-[13px] font-bold', tone === 'dark' ? 'text-white text-[14px] gap-2.5' : 'text-ink-2', className)}>
      <StepBadge n={n} tone={tone} />{children}
    </Tag>
  );
}

/** action / phase chip of the desktop pages (38 px, radius 12) */
export function ChipButton({ pressed, onClick, children, dot, disabled, title, className = '' }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} disabled={disabled} title={title}
      className={cx('h-[38px] min-h-[38px] px-3.5 rounded-chip inline-flex items-center gap-2 text-[13px] font-bold border transition-colors disabled:opacity-45 disabled:cursor-not-allowed',
        pressed ? 'bg-brand text-white border-brand' : 'bg-white/70 text-ink border-line hover:bg-white', className)}>
      {dot ? <span className="w-2 h-2 rounded-full flex-none" style={{ background: dot }} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

/** legend entries of a desktop chart: squares (design) — optionally toggle buttons */
export function SeriesLegend({ items, className = '' }) {
  return (
    <ul className={cx('m-0 p-0 list-none flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-ink-2', className)}>
      {items.map((it) => {
        const swatch = <span className="w-2.5 h-2.5 rounded-[3px] flex-none" style={it.hatch ? { background: 'repeating-linear-gradient(45deg,#c9d1e0 0 2px,#fff 2px 5px)', border: '1px solid #dfe5f0' } : { background: it.color }} aria-hidden="true" />;
        return (
          <li key={it.key}>
            {it.onClick ? (
              <button type="button" onClick={it.onClick} aria-pressed={!it.off} className={cx('inline-flex items-center gap-1.5 min-h-[28px] rounded-lg px-1', it.off && 'opacity-45 line-through')}>{swatch}{it.label}</button>
            ) : <span className="inline-flex items-center gap-1.5">{swatch}{it.label}</span>}
          </li>
        );
      })}
    </ul>
  );
}

export const FIVE = ['production', 'consumption', 'selfConsumption', 'injection', 'stegSupplement'];

/** the 5 balance legend entries in their fixed colours */
export function balanceLegend(t) {
  return FIVE.map((k) => ({ key: k, color: COLORS[k], label: t(`series.${k}`) }));
}

/** KPI tile of the role pages: coloured 4 px top border */
export function KpiTile({ color, label, value, unit, sub, extra, className = '' }) {
  return (
    <div className={cx('glass p-[18px]', className)} style={{ borderTop: `4px solid ${color}` }}>
      <div className="text-[13px] font-semibold text-ink-2">{label}</div>
      <div className="text-[26px] leading-8 font-extrabold mt-1"><bdi>{value}{unit ? <>{' '}<span className="text-[26px]">{unit}</span></> : null}</bdi></div>
      {sub ? <div className="text-[12px] text-muted">{sub}</div> : null}
      {extra}
    </div>
  );
}

/** « 1 459 » · « 206,1 » · « — » when the total does not exist (never 0) */
const LOC = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN-u-nu-latn' };
export const num = (v, digits, lng) => (v === null || v === undefined ? '—' : new Intl.NumberFormat(LOC[lng] || 'fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: true }).format(v));

/** is the statement « the period has data » true? (some bar is drawn) */
export const hasAnyData = (rows, key) => rows.some((r) => r[key] !== null && r[key] !== undefined);

export function Hatch({ className = '' }) {
  return <span className={cx('inline-block w-3 h-3 rounded-[3px] align-middle', className)} style={{ background: 'repeating-linear-gradient(45deg,#c9d1e0 0 2px,#fff 2px 5px)', border: '1px solid #dfe5f0' }} aria-hidden="true" />;
}

/** `etat` states shared by every energy screen */
export function useEtatLabels() {
  const { t } = useTranslation('energy');
  return { empty: t('states.emptyTitle'), error: t('states.errorTitle') };
}
