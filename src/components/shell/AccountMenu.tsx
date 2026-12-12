'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { matchPath } from '@/screens/route-match';
import { resetAll } from '@/mocks/store';
import notify from '@/components/ui/notify';
import { cx } from '@/components/ui/cx';

/** Account chip + menu: states of the current page (demo), reset sample data, sign out. */
type AccountMenuProps = { tone?: string; compact?: boolean; className?: string };
export default function AccountMenu({ tone = 'light', compact = false, className = '' }: AccountMenuProps) {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const router = useRouter();
  const pathname = usePathname();
  const m = matchPath(ctx.role, pathname);
  const states = m?.entry.states || [];
  const stateLabel: Record<string, string> = { vide: 'states.empty', chargement: 'states.loading', erreur: 'states.error', 'lecture-seule': 'states.readOnly', 'report-en-attente': 'states.waiting', comparee: 'states.compared', organisation: 'states.org' };
  const u = ctx.user;
  const dark = tone === 'dark';
  return (
    <Menu as="div" className={cx('relative', className)}>
      <MenuButton aria-label={compact ? t('header.account', { name: u.name }) : undefined} className="flex items-center gap-2.5 bg-transparent border-0 text-start cursor-pointer min-h-touch">
        <span className={cx('w-10 h-10 rounded-full flex items-center justify-center font-bold flex-none', dark ? 'bg-sun text-navy-2' : compact ? 'bg-brand-soft text-brand' : 'bg-brand text-white')}>{u.initials}</span>
        {compact ? null : (
          <span className="leading-tight hidden sm:block max-w-[116px]">
            <span className="block font-bold text-[13px] truncate">{u.name}</span>
            <span className="block text-[12px] text-muted truncate">{t(u.roleKey)}{ctx.org && ctx.role !== 'admin' ? ` · ${ctx.org.name}` : ''}</span>
          </span>
        )}
        {compact ? null : <span aria-hidden="true" className="text-muted">▾</span>}
      </MenuButton>
      <MenuItems anchor={{ to: 'bottom end', gap: 6, padding: 8 }} className="menu-panel z-[60] min-w-[260px] focus:outline-none">
        <div className="px-3 pt-2 pb-2"><strong className="block text-[14px]">{u.name}</strong><span className="text-[12px] text-muted"><bdi>{u.email}</bdi></span></div>
        {states.length ? (
          <>
            <div className="menu-sep" role="separator" />
            <div className="px-3 pt-1 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted">{t('header.demoStates')}</div>
            <MenuItem><Link href={pathname} className="menu-item">{t('states.default')}</Link></MenuItem>
            {states.map((s) => <MenuItem key={s}><Link href={`${pathname}?etat=${s}`} className="menu-item">{t(stateLabel[s] || s)}</Link></MenuItem>)}
          </>
        ) : null}
        <div className="menu-sep" role="separator" />
        <MenuItem><button type="button" className="menu-item" onClick={() => { resetAll(); notify.success(t('header.resetDone')); }}>{t('header.resetData')}</button></MenuItem>
        <MenuItem><button type="button" className="menu-item is-danger" onClick={() => { notify.success(t('header.signedOut')); router.push('/login'); }}>{t('header.signOut')}</button></MenuItem>
      </MenuItems>
    </Menu>
  );
}
