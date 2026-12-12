import type { ElementType, ReactNode } from 'react';
import { cx } from './cx';

type CardProps = {
  as?: ElementType;
  tone?: string;
  padded?: boolean;
  className?: string;
  children?: ReactNode;
  [key: string]: unknown;
};
/** Glass card (design: translucent, blurred, radius 20). tone="dark" → glass-dark for the Client app. */
export default function Card({ as: Tag = 'section', tone = 'glass', padded = true, className = '', children, ...rest }: CardProps) {
  return (
    <Tag className={cx(tone === 'dark' ? 'glass-dark' : tone === 'plain' ? 'bg-white border border-line rounded-card' : 'glass', padded && (tone === 'dark' ? 'p-[18px]' : 'px-6 py-[22px]'), className)} {...rest}>
      {children}
    </Tag>
  );
}

type CardHeaderProps = {
  title?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  level?: number;
  className?: string;
};
export function CardHeader({ title, sub, action, level = 2, className = '' }: CardHeaderProps) {
  const H = `h${level}` as ElementType;
  return (
    <div className={cx('flex items-start justify-between gap-3 flex-wrap', className)}>
      <div>
        <H className="m-0 text-[16px] leading-6 font-bold text-ink">{title}</H>
        {sub ? <div className="text-[12px] text-muted mt-0.5">{sub}</div> : null}
      </div>
      {action}
    </div>
  );
}
