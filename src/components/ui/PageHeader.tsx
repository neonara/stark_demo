import type { ReactNode } from 'react';
import { cx } from './cx';

type PageHeaderProps = {
  title?: ReactNode;
  count?: ReactNode;
  tag?: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  className?: string;
  tone?: string;
};
/** Page title row: <h1> (+ count) and actions on the other side. */
export default function PageHeader({ title, count, tag, sub, actions, className = '', tone = 'light' }: PageHeaderProps) {
  return (
    <div className={cx('flex flex-wrap justify-between items-center gap-4', className)}>
      <div>
        <h1 className={cx('m-0 text-[28px] leading-9 font-semibold', tone === 'dark' && 'text-white')}>
          {title}{count != null ? <> <span className="text-[16px] text-muted font-medium">{count}</span></> : null}
          {tag ? <> <span className="text-[12px] text-muted font-semibold align-middle">{tag}</span></> : null}
        </h1>
        {sub ? <p className="mt-1 mb-0 text-[16px] text-ink-2">{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2.5 items-center">{actions}</div> : null}
    </div>
  );
}
