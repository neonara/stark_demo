'use client';
import type { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { cx } from './cx';

const VARIANT = { primary: 'btn-primary', secondary: 'btn-secondary', danger: 'btn-danger', ghost: 'btn-ghost' };

type WriteProps = { disabled?: boolean; 'aria-disabled'?: boolean; title?: string; 'data-readonly'?: string };
/** read-only helper for ANY control: const w = useWriteProps(); <input {...w} /> */
export function useWriteProps(write = true): WriteProps {
  const ctx = useRoleCtx();
  const { t } = useTranslation();
  if (write && ctx?.readOnly) return { disabled: true, 'aria-disabled': true, title: t('readOnly'), 'data-readonly': 'true' };
  return {};
}

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | string;
  write?: boolean;
  href?: string;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
} & Omit<ComponentProps<'button'>, 'type' | 'className' | 'children'>;
/**
 * <Button write>…</Button>  — a WRITE control: stays visible but is disabled with the tooltip
 * « Compte en lecture seule » when the organisation is read-only.
 * Pass `href` for a link that looks like a button.
 */
export default function Button({ variant = 'primary', size, write = false, href, loading = false, className = '', children, type = 'button', ...rest }: ButtonProps) {
  const guard = useWriteProps(write);
  const cls = cx('btn', VARIANT[variant], size === 'sm' && 'btn-sm', className);
  if (href && !guard.disabled) return <Link href={href} className={cls} {...(rest as object)}>{children}</Link>;
  if (href && guard.disabled) return <span role="link" {...guard} className={cx(cls, 'opacity-50 cursor-not-allowed')}>{children}</span>;
  return (
    <button type={type} className={cls} {...guard} {...(loading ? { 'aria-busy': true, disabled: true } : {})} {...rest}>
      {children}
    </button>
  );
}
