import type { ComponentProps, ReactNode } from 'react';
import { cx } from './cx';

/** Badge colours by tone: [background, text]. */
export const TONES: Record<string, [bg: string, fg: string]> = {
  ok: ['#e9f8f2', '#168760'], danger: ['#fff0f1', '#c3454e'], muted: ['#eef1f6', '#5b6880'], warn: ['#fff5e6', '#8a5414'],
  yellow: ['#fff7dc', '#7a5a00'], info: ['#edf3ff', '#315493'], violet: ['#f1edfb', '#6a4fb0'],
};

type BadgeProps = {
  tone?: string;
  dot?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentProps<'span'>, 'className' | 'children'>;
/** small pill; dot adds the status dot used in tables */
export function Badge({ tone = 'muted', dot = false, className = '', children, ...rest }: BadgeProps) {
  const [bg, fg] = TONES[tone] || TONES.muted;
  return (
    <span className={cx('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-[12px] font-semibold whitespace-nowrap', className)} style={{ background: bg, color: fg }} {...rest}>
      {dot ? <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

// site / equipment / ticket statuses → tone
export const STATUS_TONE: Record<string, string> = {
  ok: 'ok', fault: 'danger', offline: 'muted', commissioning: 'yellow', estimated: 'yellow', critical: 'danger', major: 'warn', minor: 'info',
  done: 'ok', pending: 'yellow', validated: 'ok', rejected: 'danger', disabled: 'muted', trial: 'warn', active: 'ok', readOnly: 'muted', suspended: 'danger',
};
type StatusBadgeProps = { status?: string; tone?: string; children?: ReactNode } & Omit<BadgeProps, 'tone' | 'children' | 'dot'>;
/** <StatusBadge status="ok">En service</StatusBadge> */
export function StatusBadge({ status = 'muted', tone, children, ...rest }: StatusBadgeProps) {
  return <Badge tone={tone || STATUS_TONE[status] || 'muted'} dot {...rest}>{children}</Badge>;
}
export default Badge;
