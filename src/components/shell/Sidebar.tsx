'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { ROLES, activeItem, hrefFor } from '@/config/roles';
import Icon from '@/components/ui/Icon';
import Brand from './Brand';
import { cx } from '@/components/ui/cx';

/** Desktop sidebar (design: dark glass gradient, brand, menu with phase tags P1/W7/P2, solar photo). */
export default function Sidebar() {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const pathname = usePathname();
  const [prefs] = useSlice('prefs');
  const cfg = ROLES[ctx.role];
  const items = [...cfg.menu!, ...(prefs.expert ? cfg.expertMenu || [] : [])];
  const cur = activeItem(ctx.role, pathname);
  return (
    <nav aria-label={t('nav.mainMenu')} className="glass-nav flex-[1_1_240px] max-w-full box-border flex flex-col sm:min-w-[240px] sm:max-w-[260px]">
      <Link href={cfg.base} className="px-[22px] pt-6 pb-5 no-underline" aria-label="STARK Renewable Energy"><Brand tagline={t('app.tagline')} /></Link>
      <div className="flex flex-col gap-0.5 px-3">
        {items.map((i) => {
          const on = cur?.key === i.key;
          return (
            <Link key={i.key} href={hrefFor(ctx.role, i.slug)} aria-current={on ? 'page' : undefined}
              className={cx('flex items-center gap-3 min-h-[40px] px-3.5 py-1.5 rounded-pill text-[14px] no-underline', on ? 'bg-brand text-white font-semibold shadow-brand' : 'text-white/[.85] font-medium hover:bg-white/10 hover:text-white')}>
              <Icon name={i.icon} size={20} className="flex-none" />
              <span className="flex-1">{t(`nav.${ctx.role}.${i.key}`)}</span>
              {i.phase ? <span className="text-[10px] opacity-60" title={i.phase}>{i.phase}</span> : null}
            </Link>
          );
        })}
      </div>
      <div className="side-photo mt-auto min-h-[200px]" aria-hidden="true" />
    </nav>
  );
}
