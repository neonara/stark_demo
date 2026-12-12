'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, notify } from '@/components/ui';
import { read } from '@/mocks/store';
import { addTariff } from '@/mocks/saRef';
import { SaHeader } from './shared';
import TariffsTab from './TariffsTab';

/** Référentiels — STEG tariff grids only. RGPD: alarm codes belong to each organisation (see « Codes alarme »). */
export default function ReferentielsPage() {
  const { t } = useTranslation('sa');
  const [gridId, setGridId] = useState(() => read('saTariffs')?.[0]?.id);
  return (
    <>
      <SaHeader size="md" title={t('ref.title')} tag="P2" sub={t('ref.tariffs.sub')}
        actions={<Button write onClick={() => { const g = addTariff(); setGridId(g.id); notify.success(t('ref.tariffs.created')); }}>{t('ref.tariffs.new')}</Button>} />
      <TariffsTab gridId={gridId} setGridId={setGridId} />
    </>
  );
}
