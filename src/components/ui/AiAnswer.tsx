'use client';
import type { MouseEventHandler, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from './Icon';
import { cx } from './cx';

/**
 * Every AI answer MUST be wrapped in this: shows « Généré par IA » + « À vérifier avant toute décision ».
 * The AI takes no technical action. « Parler à un humain » (<HumanButton/>) must always be visible next to the chat.
 */
export function AiBadge({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <span className={cx('inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-brand-soft text-brand-dark text-[11px] font-bold', className)}>
      <Icon name="sparkSm" size={11} stroke={2.4} />{t('ai.generated')}
    </span>
  );
}
type AiAnswerProps = { children?: ReactNode; tone?: string; className?: string };
export default function AiAnswer({ children, tone = 'light', className = '' }: AiAnswerProps) {
  const { t } = useTranslation();
  return (
    <div className={cx('rounded-2xl p-3.5 flex flex-col gap-2', tone === 'dark' ? 'bg-white/10 border border-white/20 text-white' : 'bg-white border border-line', className)}>
      <AiBadge className={tone === 'dark' ? '!bg-white/[.15] !text-white' : ''} />
      <div className="text-[14px] leading-[1.45]">{children}</div>
      <div className={cx('text-[12px] font-semibold', tone === 'dark' ? 'text-sun' : 'text-warn-ink')}>{t('ai.verify')}</div>
    </div>
  );
}
type HumanButtonProps = { onClick?: MouseEventHandler<HTMLButtonElement>; tone?: string; className?: string };
export function HumanButton({ onClick, tone = 'light', className = '' }: HumanButtonProps) {
  const { t } = useTranslation();
  return (
    <button type="button" onClick={onClick} className={cx('w-full min-h-[44px] rounded-field font-bold text-[14px] border', tone === 'dark' ? 'bg-white/10 text-white border-white/25' : 'bg-white text-ink border-line', className)}>
      {t('ai.human')}
    </button>
  );
}
