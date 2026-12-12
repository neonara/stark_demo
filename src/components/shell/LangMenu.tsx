'use client';
import Link from 'next/link';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { LANGS } from '@/lib/i18n';
import { useLanguage } from '@/components/I18nProvider';
import { hrefFor } from '@/config/roles';
import Icon from '@/components/ui/Icon';
import notify from '@/components/ui/notify';
import { cx } from '@/components/ui/cx';

/** « FR ▾ » language menu (fr · en · ar). The choice is remembered; Arabic switches the page to RTL. */
type LangMenuProps = { role?: string; tone?: string; className?: string };
export default function LangMenu({ role, tone = 'light', className = '' }: LangMenuProps) {
  const { t } = useTranslation();
  const { lng, setLanguage } = useLanguage();
  const cur = LANGS.find((l) => l.code === lng) || LANGS[0];
  const dark = tone === 'dark';
  return (
    <Menu as="div" className={cx('relative', className)}>
      <MenuButton aria-label={t('header.language', { lang: cur.label })}
        className={cx('h-10 min-w-touch px-3 rounded-pill text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer', dark ? 'bg-white/10 border border-white/20 text-white' : 'border border-line/90 bg-white/60 text-ink')}>
        <Icon name="globe" size={16} /><bdi>{cur.short}</bdi><span aria-hidden="true">▾</span>
      </MenuButton>
      <MenuItems anchor={{ to: 'bottom end', gap: 6, padding: 8 }} className="menu-panel z-[60] min-w-[220px] focus:outline-none">
        <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted">{t('header.languageMenu')}</div>
        {LANGS.map((l) => (
          <MenuItem key={l.code}>
            <button type="button" lang={l.code} dir={l.dir} className={cx('menu-item justify-between', l.code === lng && 'bg-brand-soft')}
              onClick={() => { setLanguage(l.code); notify.success(t('header.languageSaved', { lang: l.label, lng: l.code })); }}>
              <span>{l.label}</span>{l.code === lng ? <span aria-hidden="true">✓</span> : <bdi className="text-muted text-[11px]">{l.short}</bdi>}
            </button>
          </MenuItem>
        ))}
        {role === 'admin' || role === 'super-admin' ? (<><div className="menu-sep" role="separator" /><MenuItem><Link href={hrefFor('admin', 'langues')} className="menu-item">{t('header.languageRules')}</Link></MenuItem></>) : null}
      </MenuItems>
    </Menu>
  );
}
