'use client';
import { useQueryParam } from '@/lib/query';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui';
import { useState } from 'react';
import { PillTabs, SaHeader } from './shared';
import ConfigTab from './ConfigTab';
import SubprocessorsTab from './SubprocessorsTab';

export default function IaPage() {
  const { t } = useTranslation('sa');
  const [onglet, setOnglet] = useQueryParam('onglet', 'configuration');
  const tab = onglet === 'sous-traitants' ? 'sous-traitants' : 'configuration';
  const [selected, setSelected] = useState('s-ai');
  return (
    <>
      <SaHeader size="md" title={t('ai.title')} tag="W7" sub={t(tab === 'configuration' ? 'ai.sub' : 'ai.subSub')}
        actions={tab === 'sous-traitants' ? <Button write onClick={() => setSelected('new')}>{t('ai.subs.add')}</Button> : null} />
      <PillTabs value={tab} onChange={setOnglet} label={t('ai.title')} tabs={[{ value: 'configuration', label: t('ai.tabConfig') }, { value: 'sous-traitants', label: t('ai.tabSubs') }]} />
      {tab === 'configuration' ? <ConfigTab /> : <SubprocessorsTab selected={selected} setSelected={setSelected} />}
    </>
  );
}
