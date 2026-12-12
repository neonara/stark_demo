import { cx } from './cx';

const TONE = {
  info: 'bg-brand-soft text-brand-dark', warn: 'bg-warn-soft text-warn-ink', danger: 'bg-danger-soft text-danger',
  ok: 'bg-ok-soft text-ok', muted: 'bg-slate-soft text-th',
};
/** Inline notice (role=status, or role=alert for danger). */
export default function Notice({ tone = 'info', title, children, action, className = '', icon }) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('rounded-field px-4 py-3 text-[13px] flex flex-wrap items-center gap-x-2 gap-y-1', TONE[tone], className)}>
      {icon}
      {title ? <strong>{title}</strong> : null}
      <span className="flex-1 min-w-0">{children}</span>
      {action}
    </div>
  );
}
