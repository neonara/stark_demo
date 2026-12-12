'use client';
import { cx } from './cx';
/** Search box (type=search) — filters as you type. */
export default function SearchInput({ value, onChange, label, placeholder, className = '' }) {
  return (
    <input type="search" aria-label={label || placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}
      className={cx('field flex-[1_1_280px]', className)} />
  );
}
