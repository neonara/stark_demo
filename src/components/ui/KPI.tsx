import type { ReactNode } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { cx } from './cx';

type KPIProps = {
  icon?: string;
  d?: string;
  color?: string;
  soft?: string;
  label?: ReactNode;
  tag?: ReactNode;
  value?: ReactNode;
  sub?: ReactNode;
  href?: string;
  tone?: string;
  className?: string;
};
/** KPI tile (design: round tinted icon + label/tag + big value + sub). Link when `href` is given. */
export default function KPI({ icon, d, color = '#3f65ae', soft = '#edf3ff', label, tag, value, sub, href, tone = 'glass', className = '' }: KPIProps) {
  const body = (
    <>
      <span className="w-[46px] h-[46px] rounded-full flex items-center justify-center flex-none" style={{ background: soft, color }}>
        <Icon name={icon} d={d} size={22} />
      </span>
      <span className="leading-[1.3] min-w-0">
        <span className={cx('block text-[12px] font-semibold', tone === 'dark' ? 'text-white/80' : 'text-ink-2')}>
          {label} {tag ? <span className="opacity-60">{tag}</span> : null}
        </span>
        <span className="block text-[24px] font-extrabold"><bdi>{value}</bdi></span>
        {sub ? <span className={cx('text-[12px]', tone === 'dark' ? 'text-white/70' : 'text-muted')}>{sub}</span> : null}
      </span>
    </>
  );
  const cls = cx(tone === 'dark' ? 'glass-dark' : 'glass', 'p-[18px] flex gap-3 items-center no-underline text-ink', tone === 'dark' && 'text-white', className);
  return href ? <Link href={href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>;
}
