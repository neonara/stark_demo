'use client';
import { useTranslation } from 'react-i18next';
import { Button, Card, EmptyState } from '@/components/ui';

/** « Accès refusé » — every company page requested by the Super Admin (RGPD: STARK has no access to an organisation's data). */
export default function AccessDenied({ role }: { role?: string }) {
  const { t } = useTranslation('common');
  return (
    <Card>
      <EmptyState icon="shield" title={t('denied.title')} action={<Button href={role === 'super-admin' ? '/v2/super-admin/organisations' : '/login'} variant="secondary">{t('denied.back')}</Button>}>
        {t('denied.text')}
      </EmptyState>
    </Card>
  );
}
