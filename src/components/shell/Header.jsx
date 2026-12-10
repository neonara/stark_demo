'use client';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { useLanguage } from '@/components/I18nProvider';
import { fmtDate } from '@/lib/format';
import { NOW } from '@/lib/clock';
import { matchPath } from '@/screens/route-match';
import { useQueryParam } from '@/lib/query';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Icon from '@/components/ui/Icon';
import NotificationBell from './NotificationBell';
import LangMenu from './LangMenu';
import AccountMenu from './AccountMenu';
import ExpertToggle from './ExpertToggle';

const AssistantDrawer = dynamic(() => import('@/screens/admin/AssistantDrawer'), { ssr: false });

/** Desktop header: breadcrumb + title, trial pill, live status, expert switch, language, bell, account. */
export default function Header() {
  const { t } = useTranslation();
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const pathname = usePathname();
  const m = matchPath(ctx.role, pathname);
  const title = m ? t(m.entry.title) : ctx.role === 'super-admin' ? t('titles.accessDenied') : '';
  const [assistantParam, setAssistantParam] = useQueryParam('assistant');
  const [assistantLocal, setAssistantLocal] = useState(false);
  const assistantOpen = assistantLocal || assistantParam === 'ouvert';
  const closeAssistant = () => { setAssistantLocal(false); setAssistantParam(''); };
  const isSA = ctx.role === 'super-admin';
  const router = useRouter();
  const [search, setSearch] = useState('');
  const d = ctx.trialDaysLeft;

  return (
    <header className="glass-bar px-5 py-3.5 flex items-center gap-1.5 min-w-0 [&>*:not(:first-child)]:whitespace-nowrap [&>*:not(:first-child)]:flex-none">
      <div className="flex-1 min-w-[190px] mr-1">
        {isSA ? (
          <Menu as="div" className="relative inline-block">
            <MenuButton className="text-[12px] text-muted bg-transparent font-semibold cursor-pointer min-h-[24px]">{t('header.allOrgs')} <span aria-hidden="true">▾</span></MenuButton>
            <MenuItems anchor={{ to: 'bottom start', gap: 6, padding: 8 }} className="menu-panel z-[60] min-w-[240px] focus:outline-none">
              <MenuItem><span className="menu-item bg-brand-soft">{t('header.allOrgs')}</span></MenuItem>
              {ctx.orgs.map((o) => <MenuItem key={o.id}><a className="menu-item" href={`/v2/super-admin/organisations/${o.id}`}>{o.name}</a></MenuItem>)}
            </MenuItems>
          </Menu>
        ) : <div className="text-[12px] text-muted truncate">{ctx.org?.name} › {title}</div>}
        <div className="text-[20px] font-bold leading-tight truncate">{title}</div>
      </div>
      {isSA ? (
        <form role="search" onSubmit={(e) => { e.preventDefault(); router.push(`/v2/super-admin/organisations${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`); }} className="w-[260px] hidden lg:block">
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label={t('header.search')} placeholder={t('header.searchPh')} className="field w-full !h-11" />
        </form>
      ) : null}
      <span className="text-muted text-[13px] whitespace-nowrap hidden xl:inline" aria-label={t('header.dateAria')}><bdi>{fmtDate(NOW, 'ddd DD/MM/YYYY', lng)}</bdi></span>
      {!isSA && d !== null && !ctx.readOnly ? (
        <span className="h-10 px-3 rounded-pill bg-warn-soft text-warn-ink flex items-center gap-2 text-[13px] font-semibold">
          <Icon name="cal" size={16} className="text-[#d78a24]" />{t('header.trial', { count: d })}
        </span>
      ) : null}
      {ctx.readOnly ? <span className="h-10 px-3.5 rounded-pill bg-slate-soft text-th flex items-center text-[13px] font-semibold">{t('header.readOnlyBadge')}</span> : null}
      <span className="flex items-center gap-1.5 font-semibold text-ok text-[13px]"><span className="w-2 h-2 rounded-full bg-ok shadow-[0_0_0_4px_#e9f8f2]" aria-hidden="true" />{t('header.live')}</span>
      {!isSA ? <ExpertToggle /> : null}
      {ctx.role === 'admin' ? (
        <button type="button" onClick={() => setAssistantLocal(true)} aria-haspopup="dialog" aria-label={t('header.assistant')} className="h-10 min-w-touch px-3 rounded-pill border border-line bg-white/60 flex items-center gap-1.5 text-[13px] font-semibold cursor-pointer">
          <Icon name="sparkSm" size={16} className="text-brand" /><span className="hidden 2xl:inline">{t('header.assistant')}</span>
        </button>
      ) : null}
      <LangMenu role={ctx.role} />
      <NotificationBell />
      <AccountMenu />
      {ctx.role === 'admin' && assistantOpen ? <AssistantDrawer open onClose={closeAssistant} /> : null}
    </header>
  );
}
