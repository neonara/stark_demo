'use client';
import type { MouseEventHandler, ReactNode } from 'react';
import Link from 'next/link';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { cx } from './cx';

type Placement = 'top' | 'right' | 'bottom' | 'left';
type DropMenuItem = {
  label?: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  danger?: boolean;
  write?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  separator?: boolean;
  heading?: ReactNode;
};
type DropMenuProps = {
  label?: string;
  trigger?: ReactNode;
  items: DropMenuItem[];
  className?: string;
  triggerClassName?: string;
  panelClassName?: string;
  anchor?: Placement | `${Placement} start` | `${Placement} end`;
  width?: number | string;
};
/**
 * Dropdown / row ("⋯") menu. Keyboard: ↑/↓, Esc closes, Enter activates.
 * items: [{ label, href?, onClick?, danger?, write?, disabled?, icon? } | { separator: true } | { heading: 'text' }]
 *   write:true → disabled with « Compte en lecture seule » when the org is read-only.
 */
export default function DropMenu({ label, trigger, items, className = '', triggerClassName = '', panelClassName = '', anchor = 'bottom end', width }: DropMenuProps) {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const ro = !!ctx?.readOnly;
  return (
    <Menu as="div" className={cx('relative inline-block', className)}>
      <MenuButton aria-label={label} className={triggerClassName}>{trigger}</MenuButton>
      <MenuItems anchor={{ to: anchor, gap: 6, padding: 8 }} style={width ? { width } : undefined} className={cx('menu-panel z-[60] min-w-[220px] text-start focus:outline-none', panelClassName)}>
        {items.map((it, i) => {
          if (it.separator) return <div key={i} className="menu-sep" role="separator" />;
          if (it.heading) return <div key={i} className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted">{it.heading}</div>;
          const blocked = it.disabled || (it.write && ro);
          const cls = cx('menu-item', it.danger && 'is-danger');
          return (
            <MenuItem key={i} disabled={blocked}>
              {it.href && !blocked
                ? <Link href={it.href} className={cls} onClick={it.onClick}>{it.icon}{it.label}</Link>
                : <button type="button" className={cls} title={it.write && ro ? t('readOnly') : undefined} onClick={it.onClick}>{it.icon}{it.label}</button>}
            </MenuItem>
          );
        })}
      </MenuItems>
    </Menu>
  );
}

/** the « ⋯ » 36×36 button used at the end of table rows */
export function RowMenu({ name, items }: { name?: string; items: DropMenuItem[] }) {
  const { t } = useTranslation();
  return (
    <DropMenu label={t('actions.moreActions', { name })} items={items}
      trigger={<span aria-hidden="true">⋯</span>}
      triggerClassName="w-9 h-9 min-w-[36px] rounded-chip border border-line bg-white font-bold cursor-pointer hover:bg-brand-soft aria-expanded:bg-brand-soft aria-expanded:border-brand" />
  );
}
