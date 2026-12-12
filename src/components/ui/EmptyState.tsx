import type { ReactNode } from 'react';
import Icon from './Icon';
import { cx } from './cx';

type EmptyStateProps = {
  icon?: string;
  title?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  tone?: string;
  className?: string;
};
/** Empty / no-result state. `tone="dark"` for the Client app. */
export default function EmptyState({ icon = 'data', title, children, action, tone = 'light', className = '' }: EmptyStateProps) {
  return (
    <div role="status" className={cx('flex flex-col items-center text-center gap-2 py-10 px-6', tone === 'dark' ? 'text-white' : 'text-ink', className)}>
      <span className={cx('w-14 h-14 rounded-full flex items-center justify-center', tone === 'dark' ? 'bg-white/10' : 'bg-brand-soft text-brand')}><Icon name={icon} size={26} /></span>
      <strong className="text-[16px]">{title}</strong>
      {children ? <div className={cx('text-[13px] max-w-[46ch]', tone === 'dark' ? 'text-white/75' : 'text-muted')}>{children}</div> : null}
      {action}
    </div>
  );
}
