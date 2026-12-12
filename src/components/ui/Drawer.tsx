'use client';
import type { ReactNode } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import Icon from './Icon';
import { cx } from './cx';

/** Side drawer (inline-end: right in LTR, left in RTL). Esc closes, focus trapped. */
type DrawerProps = {
  open?: boolean;
  onClose: () => void;
  title?: ReactNode;
  subtitle?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  width?: number | string;
  tone?: string;
  children?: ReactNode;
};
export default function Drawer({ open, onClose, title, subtitle, header, footer, width = 460, tone = 'light', children }: DrawerProps) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={onClose} className="relative z-[70]">
      <DialogBackdrop className="fixed inset-0 bg-[rgba(13,24,50,.45)] backdrop-blur-[3px]" />
      <div className="fixed inset-y-0 end-0 flex max-w-full p-4">
        <DialogPanel style={{ width }} className={cx('max-w-full h-full flex flex-col rounded-[24px] shadow-pop border overflow-hidden', tone === 'dark' ? 'bg-navy-3 text-white border-white/20' : 'bg-white border-line')}>
          {header || (
            <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-3 border-b border-line">
              <div className="min-w-0">
                <DialogTitle as="h2" className="m-0 text-[20px] font-bold leading-7">{title}</DialogTitle>
                {subtitle ? <div className="text-[13px] text-muted mt-0.5">{subtitle}</div> : null}
              </div>
              <button type="button" onClick={onClose} aria-label={t('actions.close')} className="min-w-touch min-h-touch -mt-2 -me-2 rounded-full flex items-center justify-center hover:bg-slate-soft"><Icon name="close" size={18} /></button>
            </div>
          )}
          <div className="flex-1 overflow-y-auto">{children}</div>
          {footer ? <div className="px-5 py-4 border-t border-line">{footer}</div> : null}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
