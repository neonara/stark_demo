'use client';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui';

/** Shown for a planned route whose screen is not converted yet (tracked in docs/PARITY.md). */
export default function Placeholder({ title, role, path }) {
  const { t } = useTranslation();
  return (
    <Card>
      <h1 className="m-0 text-[24px] font-bold">{title}</h1>
      <p className="text-muted text-[13px]" data-placeholder={`${role}:${path}`}>{t('actions.loading')}</p>
    </Card>
  );
}
