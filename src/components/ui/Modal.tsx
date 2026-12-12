'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Description } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import Icon from './Icon';
import { cx } from './cx';

/**
 * Modal dialog — Esc closes, focus is trapped and restored (Headless UI Dialog), scroll locked.
 * footer: node (buttons). Use <Modal open onClose title subtitle footer>…</Modal>
 */
type ModalProps = {
  open?: boolean;
  onClose: () => void;
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: string;
  children?: ReactNode;
  initialFocus?: ComponentProps<typeof Dialog>['initialFocus'];
};
export default function Modal({ open, onClose, title, subtitle, description, footer, size = 'md', tone = 'light', children, initialFocus }: ModalProps) {
  const { t } = useTranslation();
  const w = { sm: 'max-w-[420px]', md: 'max-w-[520px]', lg: 'max-w-[720px]', xl: 'max-w-[920px]' }[size];
  return (
    <Dialog open={open} onClose={onClose} initialFocus={initialFocus} className="relative z-[70]">
      <DialogBackdrop className="fixed inset-0 bg-[rgba(13,24,50,.45)] backdrop-blur-[2px]" />
      <div className="fixed inset-0 flex items-end sm:items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <DialogPanel className={cx('w-full rounded-[22px] shadow-pop border max-h-[92vh] flex flex-col', tone === 'dark' ? 'app-dark bg-navy-3 text-white border-white/20' : 'bg-white border-line', w)}>
          <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-3">
            <div className="min-w-0">
              <DialogTitle as="h2" className="m-0 text-[20px] leading-7 font-bold">{title}</DialogTitle>
              {subtitle ? <div className="text-[13px] text-muted mt-0.5">{subtitle}</div> : null}
              {description ? <Description className="text-[13px] text-ink-2 mt-2">{description}</Description> : null}
            </div>
            <button type="button" onClick={onClose} aria-label={t('actions.close')} className="min-w-touch min-h-touch -mt-2 -me-2 rounded-full flex items-center justify-center hover:bg-slate-soft">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="px-6 pb-4 overflow-y-auto">{children}</div>
          {footer ? <div className="px-6 py-4 border-t border-line flex flex-wrap justify-end gap-2.5">{footer}</div> : null}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
