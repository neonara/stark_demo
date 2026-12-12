'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { RoleId } from '@/types/roles';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { useSlice } from '@/mocks/store';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import { matchRoute } from '@/screens/route-match';
import Icon from '@/components/ui/Icon';
import { TONES } from '@/components/ui/Badge';
import { cx } from '@/components/ui/cx';

// A target the role does not have (e.g. « tickets » for the Client) falls back to the closest page it does have.
const ALT: Record<string, string[]> = { tickets: ['alarmes', 'alerte', 'demandes'], planning: ['plus'], factures: ['facture'], 'sites/villa-hammamet': ['sites'], support: ['demandes', 'plus'] };
function target(role: RoleId, to: string) {
  for (const c of [to, ...(ALT[to] || [])]) if (matchRoute(role, c ? c.split('/') : [])) return hrefFor(role, c);
  return hrefFor(role, '');
}

/** Bell + notification panel (all / unread tabs, mark all as read, links). tone="dark" for the Client app. */
type NotificationBellProps = { role?: RoleId; tone?: string; className?: string; ariaLabel?: string };
export default function NotificationBell({ role: roleProp, tone = 'light', className = '', ariaLabel }: NotificationBellProps) {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const role = roleProp || ctx?.role;
  const [all, setAll] = useSlice('notifications');
  const items = all[role] || [];
  const unread = items.filter((n) => n.unread).length;
  const [tab, setTab] = useState('all');
  const shown = useMemo(() => (tab === 'unread' ? items.filter((n) => n.unread) : items), [items, tab]);
  const mark = (id: string) => setAll((a) => ({ ...a, [role]: (a[role] || []).map((n) => (n.id === id ? { ...n, unread: false } : n)) }));
  const markAll = () => setAll((a) => ({ ...a, [role]: (a[role] || []).map((n) => ({ ...n, unread: false })) }));
  const label = ariaLabel && unread ? ariaLabel : unread ? t('header.notificationsUnread', { count: unread }) : t('header.notificationsNone');
  const dark = tone === 'dark';

  return (
    <Popover className={cx('relative', className)}>
      <PopoverButton aria-label={label}
        className={cx('relative w-11 h-11 min-w-touch flex items-center justify-center cursor-pointer', dark ? 'text-white bg-white/10 border border-white/20 rounded-full backdrop-blur-[18px]' : 'rounded-field border border-line bg-white data-[open]:border-brand data-[open]:bg-brand-soft')}>
        <Icon name="bell" size={dark ? 20 : 18} />
        {unread ? (dark
          ? <span className="absolute top-2 end-[9px] w-[9px] h-[9px] rounded-full bg-sun" aria-hidden="true" />
          : <span className="absolute -top-[5px] -end-[5px] bg-danger text-white text-[10px] font-bold rounded-[9px] px-1.5 py-0.5" aria-hidden="true">{unread}</span>) : null}
      </PopoverButton>
      <PopoverPanel anchor={{ to: dark ? 'bottom start' : 'bottom end', gap: 8, padding: 8 }} role="dialog" aria-label={t('header.notifications')}
        className="z-[60] w-[min(380px,calc(100vw-24px))] rounded-[18px] bg-white/[.97] border border-line shadow-pop text-ink focus:outline-none overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
          <h2 className="m-0 text-[16px] font-bold">{t('header.notifications')}</h2>
          <button type="button" onClick={markAll} className="text-[12px] font-bold text-brand bg-transparent min-h-[32px] px-1">{t('header.markAllRead')}</button>
        </div>
        <div role="tablist" aria-label={t('header.notifications')} className="flex gap-1 px-3 border-b border-line">
          {[['all', t('header.all')], ['unread', t('header.unread', { count: unread })]].map(([v, l]) => (
            <button key={v} type="button" role="tab" aria-selected={tab === v} onClick={() => setTab(v)}
              className={cx('min-h-[40px] px-3 text-[13px] font-semibold border-b-[3px] -mb-px', tab === v ? 'border-brand text-brand' : 'border-transparent text-ink-2')}>{l}</button>
          ))}
        </div>
        <div className="max-h-[380px] overflow-y-auto">
          {shown.length ? shown.map((n) => {
            const [bg, fg] = TONES[n.tone] || TONES.muted;
            return (
              <Link key={n.id} href={target(role, n.to)} onClick={() => mark(n.id)} className={cx('flex gap-3 px-4 py-3 text-ink no-underline hover:bg-brand-soft', n.unread && 'bg-[#f7f9ff]')}>
                <span className="w-9 h-9 rounded-full flex-none flex items-center justify-center text-[12px] font-extrabold" style={{ background: bg, color: fg }} aria-hidden="true">{n.glyph}</span>
                <span className="min-w-0 flex-1 leading-[1.35]">
                  <strong className="block text-[13px]">{t(n.title)}</strong>
                  <span className="block text-[12px] text-ink-2">{t(n.text)}</span>
                  <span className="block text-[11px] text-muted mt-0.5">{t(n.when)}</span>
                </span>
                {n.unread ? <span className="w-2 h-2 rounded-full bg-brand mt-2 flex-none" aria-hidden="true" /> : null}
              </Link>
            );
          }) : <div role="status" className="px-4 py-8 text-center text-[13px] text-muted">{tab === 'unread' ? t('header.noUnread') : t('header.noNotifications')}</div>}
        </div>
        <div className="flex justify-between gap-2 px-4 py-3 border-t border-line text-[13px] font-semibold">
          <Link href={target(role, role === 'super-admin' ? 'organisations' : 'tickets')} className="text-brand">{t('header.seeAllAlerts')}</Link>
          <Link href={target(role, role === 'admin' ? 'organisation' : role === 'technicien' || role === 'client' ? (role === 'client' ? 'compte' : 'plus') : 'support')} className="text-brand">{t('header.notificationSettings')}</Link>
        </div>
      </PopoverPanel>
    </Popover>
  );
}
