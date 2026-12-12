import { cx } from './cx';

/** Glass card (design: translucent, blurred, radius 20). tone="dark" → glass-dark for the Client app. */
export default function Card({ as: Tag = 'section', tone = 'glass', padded = true, className = '', children, ...rest }) {
  return (
    <Tag className={cx(tone === 'dark' ? 'glass-dark' : tone === 'plain' ? 'bg-white border border-line rounded-card' : 'glass', padded && (tone === 'dark' ? 'p-[18px]' : 'px-6 py-[22px]'), className)} {...rest}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, sub, action, level = 2, className = '' }) {
  const H = `h${level}`;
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
