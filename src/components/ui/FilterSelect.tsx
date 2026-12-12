'use client';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import type { ReactNode } from 'react';
import { cx } from './cx';

type FilterSelectProps = {
  label: string;
  value?: unknown;
  onChange: (value: any) => void;
  options: { value: unknown; label?: ReactNode }[];
  allValue?: unknown;
  showValue?: boolean;
  className?: string;
};
/**
 * Filter dropdown button — design text: « Statut : Tous ▾ » / « Client ▾ ».
 * options: [{ value, label }]; the first option is the « all » value (value === allValue).
 */
export default function FilterSelect({ label, value, onChange, options, allValue = 'all', showValue = false, className = '' }: FilterSelectProps) {
  const cur = options.find((o) => o.value === value);
  const isAll = value === allValue;
  const text = showValue || !isAll ? `${label} : ${cur?.label ?? ''}` : label;
  return (
    <Menu as="div" className={cx('relative', className)}>
      <MenuButton className="h-11 px-3.5 border border-line rounded-field bg-white text-[14px] cursor-pointer hover:bg-[#f6f8fc] aria-expanded:border-brand">
        {text} <span aria-hidden="true">▾</span>
      </MenuButton>
      <MenuItems anchor={{ to: 'bottom start', gap: 6, padding: 8 }} className="menu-panel z-[60] min-w-[200px] focus:outline-none">
        {options.map((o) => (
          <MenuItem key={String(o.value)}>
            <button type="button" onClick={() => onChange(o.value)} aria-current={o.value === value ? 'true' : undefined}
              className={cx('menu-item justify-between', o.value === value && 'bg-brand-soft')}>
              {o.label}{o.value === value ? <span aria-hidden="true">✓</span> : null}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
