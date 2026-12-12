'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { useStore } from '@/mocks/store';
import { ROLES, activeItem, hrefFor } from '@/config/roles';
import Icon from '@/components/ui/Icon';
import { cx } from '@/components/ui/cx';

/** Bottom tabs of the phone apps: light glass (Technicien) or dark glass pill (Client). ≥ 44 px touch targets. */
export default function BottomTabs() {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const pathname = usePathname();
  const cfg = ROLES[ctx.role];
  const dark = cfg.theme === 'dark';
  const cur = activeItem(ctx.role, pathname);
  const alarms = useStore((s) => (s.tickets ? s.tickets.filter?.((x) => x.alarm && x.status !== 'closed').length : 3));
  return (
    <nav aria-label={t('nav.navigation')} className={cx('fixed bottom-0 inset-x-0 mx-auto max-w-phone z-40', dark ? 'px-3 pb-4' : '')}>
      <div className={cx('flex gap-0.5', dark ? 'glass-dock-dark p-1.5' : 'glass-dock px-2 pt-1.5 pb-[calc(8px+env(safe-area-inset-bottom))]')}>
        {cfg.tabs!.map((i) => {
          const on = cur?.key === i.key;
          const badge = ctx.role === 'technicien' && i.key === 'alarms' ? (Number.isFinite(alarms) ? alarms : 3) : null;
          return (
            <Link key={i.key} href={hrefFor(ctx.role, i.slug)} aria-current={on ? 'page' : undefined}
              className={cx('flex-1 flex flex-col items-center justify-center gap-0.5 no-underline text-[10px] min-h-[44px] py-[7px] rounded-[18px] box-border relative',
                dark ? (on ? 'bg-white/95 !text-navy-2 font-bold' : '!text-white/80 font-medium') : (on ? '!text-brand font-bold' : '!text-ink-2 font-medium'))}>
              <span className="relative">
                <Icon name={i.icon} size={dark ? 20 : 22} />
                {badge ? <span className="absolute -top-1.5 -end-2.5 bg-danger text-white text-[9px] font-bold rounded-[9px] px-1 leading-[14px] min-w-[14px] text-center">{badge}</span> : null}
              </span>
              {t(`nav.${ctx.role}.${i.key}`)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
