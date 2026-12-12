'use client';
import type { ComponentProps } from 'react';
import { Switch } from '@headlessui/react';
import { useWriteProps } from './Button';
import { cx } from './cx';

/** Switch (role="switch"). 44×26 as in the design. `write` → disabled in read-only accounts. */
type ToggleProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  write?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Switch>, 'checked' | 'onChange' | 'className' | 'children'>;
export default function Toggle({ checked, onChange, label, write = false, className = '', ...rest }: ToggleProps) {
  const guard = useWriteProps(write);
  return (
    <Switch checked={checked} onChange={onChange} aria-label={label} {...guard}
      className={cx('relative inline-flex flex-none w-[44px] h-[26px] rounded-[13px] transition-colors data-[disabled]:opacity-50', checked ? 'bg-brand' : 'bg-[#d5dcea]', className)} {...rest}>
      <span aria-hidden="true" className={cx('absolute top-[3px] w-5 h-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.2)] transition-all', checked ? 'start-[21px]' : 'start-[3px]')} />
    </Switch>
  );
}
