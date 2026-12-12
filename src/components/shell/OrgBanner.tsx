'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { usePathname } from 'next/navigation';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import Notice from '@/components/ui/Notice';

/** Organisation banner: last trial day / trial ending / read-only. Hidden for the Super Admin and active orgs. */
export default function OrgBanner() {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const pathname = usePathname() || '';
  if (!ctx || ctx.role === 'super-admin' || !ctx.org) return null;
  if (ctx.role === 'admin' && pathname.endsWith('/organisation')) return null; // the page has its own trial/read-only hero (design)
  const contact = hrefFor(ctx.role, ctx.role === 'admin' ? 'organisation' : 'support');
  const link = <Link href={contact} className="font-semibold text-warn-ink">{t('banner.contact')}</Link>;
  if (ctx.readOnly) {
    return <Notice tone="muted" className="mx-8 mt-4" title={t('banner.readOnlyTitle')} action={link}>{t('banner.readOnlyBody')}</Notice>;
  }
  const d = ctx.trialDaysLeft;
  if (d === null || d > 3) return null;
  return d <= 1
    ? <Notice tone="warn" className="mx-8 mt-4" title={t('banner.lastDayTitle')} action={link}>{t('banner.lastDayBody')}</Notice>
    : <Notice tone="warn" className="mx-8 mt-4" title={t('banner.daysTitle')} action={link}>{t('banner.daysBody', { count: d })}</Notice>;
}
