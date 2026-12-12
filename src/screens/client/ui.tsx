'use client';
// Small building blocks of the Client app (dark glass). Values copied from the design.
import Link from 'next/link';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import type { TFunction } from 'i18next';
import { Switch } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import '@/mocks/client';
import { useSlice } from '@/mocks/store';
import { useWriteProps } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import Icon from '@/components/ui/Icon';

export const HOME = '/v2/client';

/** client slice + the active installation + current language */
export function useClient() {
  const [c, setC] = useSlice('client');
  const { i18n } = useTranslation();
  const { t } = useTranslation('client');
  const found = c.installations.find((i) => i.id === c.activeId) || c.installations[0];
  const name = (i: { id: string; name: string }) => t(`names.${i.id}`, { defaultValue: i.name });
  const active = { ...found, name: name(found) };
  return { c, setC, active, name, firstName: c.profile.firstName === 'Rania' ? t('names.rania') : c.profile.firstName, lng: i18n.language?.slice(0, 2) || 'fr' };
}

/** title block: « Dar Kélibia · P2 » + H1 (design: 28/800 with a soft shadow) */
type PageHeadProps = { sub?: ReactNode; title?: ReactNode };
export function PageHead({ sub, title }: PageHeadProps) {
  return (
    <div className="pt-2 px-1 pb-1">
      <div className="text-[13px] text-white/80">{sub}</div>
      <h1 className="mt-0.5 mb-0 text-[28px] font-extrabold" style={{ textShadow: '0 2px 12px rgba(0,0,0,.35)' }}>{title}</h1>
    </div>
  );
}

/** « › » chevron that mirrors in RTL */
export const Chev = ({ className = '' }: { className?: string }) => (
  <span aria-hidden="true" className={cx('opacity-70', className)}><span className="rtl:hidden">›</span><span className="hidden rtl:inline">‹</span></span>
);

/** floating assistant button (white disc, sun ring) — bottom of the phone column, above the tabs */
export function AssistantFab() {
  const { t } = useTranslation('client');
  const { c } = useClient();
  if (!c.aiEnabled) return null; // the client refused the AI: no shortcut to it
  return (
    <div className="fixed inset-x-0 bottom-[98px] mx-auto max-w-phone h-0 z-30 pointer-events-none">
      <Link href={`${HOME}/assistant`} aria-label={t('fab')}
        className="pointer-events-auto absolute bottom-0 end-[18px] w-[62px] h-[62px] rounded-full bg-white overflow-hidden border-[3px] border-sun flex items-start justify-center shadow-[0_12px_30px_rgba(246,195,68,.45)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/assistant-mascot.svg" alt="" className="w-[46px] mt-2.5" />
      </Link>
    </div>
  );
}

/** primary (sun) / secondary (outline) / success (green) buttons of the design */
const BTN = {
  sun: 'bg-sun text-navy-2 font-extrabold',
  outline: 'border border-white/35 bg-white/[.08] text-white font-bold',
  green: 'bg-gradient-to-br from-[#2fb985] to-ok text-white font-extrabold shadow-[0_12px_30px_rgba(22,135,96,.4)]',
  glass: 'border border-white/25 bg-white/10 text-white font-bold',
};
type DarkButtonProps = {
  variant?: keyof typeof BTN;
  tall?: boolean;
  write?: boolean;
  href?: string;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentProps<'button'>, 'className' | 'children'>;
export function DarkButton({ variant = 'sun', tall = false, write = false, href, className = '', children, ...rest }: DarkButtonProps) {
  const guard = useWriteProps(write);
  const cls = cx('inline-flex items-center justify-center gap-2 rounded-[14px] px-4 text-[14px] cursor-pointer text-center', tall ? 'min-h-[54px] rounded-[16px] text-[16px]' : 'min-h-[46px]', BTN[variant], 'disabled:opacity-50 disabled:cursor-not-allowed no-underline', className);
  if (href && !guard.disabled) return <Link href={href} className={cls} {...(rest as object)}>{children}</Link>;
  return <button type="button" className={cls} {...guard} {...rest}>{children}</button>;
}

/** labelled field for the dark modals */
type DarkFieldAria = { id: string; 'aria-invalid': true | undefined; 'aria-describedby': string | undefined };
type DarkFieldProps = {
  label?: ReactNode;
  error?: ReactNode;
  children?: ReactNode | ((aria: DarkFieldAria) => ReactNode);
  className?: string;
};
export function DarkField({ label, error, children, className = '' }: DarkFieldProps) {
  const id = useId();
  const aria: DarkFieldAria = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-e` : undefined };
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[13px] font-semibold text-white">{label}</label>
      {typeof children === 'function' ? children(aria) : children}
      {error ? <div id={`${id}-e`} role="alert" className="text-[12px] font-semibold text-[#ff9aa1]">{error}</div> : null}
    </div>
  );
}

/** 52×30 switch of the design (green when on) */
type DarkSwitchProps = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  write?: boolean;
  className?: string;
};
export function DarkSwitch({ checked, onChange, label, write = false, className = '' }: DarkSwitchProps) {
  const guard = useWriteProps(write);
  return (
    <Switch checked={checked} onChange={onChange} aria-label={label} {...guard}
      className={cx('relative inline-flex flex-none w-[52px] h-[30px] rounded-[15px] transition-colors data-[disabled]:opacity-50', checked ? 'bg-[#2fb985]' : 'bg-white/25', className)}>
      <span aria-hidden="true" className={cx('absolute top-[3px] w-6 h-6 rounded-full bg-white transition-all', checked ? 'end-[3px]' : 'start-[3px]')} />
    </Switch>
  );
}

/** pill badge of the design (11/700, radius 12) */
type PillProps = { tone?: 'sun' | 'green' | 'blue' | 'glass'; children?: ReactNode; className?: string };
export function Pill({ tone = 'sun', children, className = '' }: PillProps) {
  const T = { sun: 'bg-sun/90 text-navy-2', green: 'bg-[#2fb985]/85 text-white', blue: 'bg-brand/90 text-white', glass: 'bg-white/[.15] text-white' };
  return <span className={cx('inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-xl whitespace-nowrap', T[tone], className)}>{children}</span>;
}

/** label of a request / maintenance etc. that may be a translation key (seed data) or a plain string (typed by the user) */
export const txt = (t: TFunction, key: string | null | undefined, plain: string | null | undefined, values?: Record<string, unknown>): string | null | undefined => (key ? t(key, values ?? {}) : plain);
