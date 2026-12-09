'use client';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, notify } from '@/components/ui';
import { useQueryParam } from '@/lib/query';
import { read } from '@/mocks/store';
import { addTariff, importCodes } from '@/mocks/saRef';
import { PillTabs, SaHeader } from './shared';
import CodesTab from './CodesTab';
import TariffsTab from './TariffsTab';

const SEV_ALIAS = { critique: 'critical', critical: 'critical', majeure: 'major', major: 'major', mineure: 'minor', minor: 'minor', info: 'info' };

/** « code;marque;libellé technique;libellé client;sévérité » (« ; » or « , » separator, optional header row) */
function parseCsv(text) {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows = [];
  for (const line of lines) {
    const c = line.split(line.includes(';') ? ';' : ',').map((x) => x.trim().replace(/^"|"$/g, ''));
    if (c.length < 5) return null;
    const sev = SEV_ALIAS[c[4].toLowerCase()];
    if (!sev) { if (rows.length === 0 && /s[ée]v[ée]rit[ée]|severity/i.test(c[4])) continue; return null; }
    rows.push({ code: c[0], brand: c[1], technical: c[2], client: c[3], severity: sev });
  }
  return rows.length ? rows : null;
}

export default function ReferentielsPage() {
  const { t } = useTranslation('sa');
  const [onglet, setOnglet] = useQueryParam('onglet', 'codes-defauts');
  const tab = onglet === 'tarifs-steg' ? 'tarifs-steg' : 'codes-defauts';
  const [selected, setSelected] = useState(() => read('saCodes')?.[0]?.id || 'new');
  const [gridId, setGridId] = useState(() => read('saTariffs')?.[0]?.id);
  const fileRef = useRef(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const rows = parseCsv(await file.text());
    if (!rows) { notify.error(t('ref.codes.importError')); return; }
    notify.success(t('ref.codes.imported', { count: importCodes(rows) }));
  };

  const actions = tab === 'codes-defauts' ? (
    <>
      <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" aria-label={t('ref.codes.import')} onChange={onFile} tabIndex={-1} />
      <Button variant="secondary" write onClick={() => fileRef.current?.click()}>{t('ref.codes.import')}</Button>
      <Button write onClick={() => setSelected('new')}>{t('ref.codes.add')}</Button>
    </>
  ) : (
    <Button write onClick={() => { const g = addTariff(); setGridId(g.id); notify.success(t('ref.tariffs.created')); }}>{t('ref.tariffs.new')}</Button>
  );

  return (
    <>
      <SaHeader size="md" title={t('ref.title')} tag="P2" sub={t(tab === 'codes-defauts' ? 'ref.codes.sub' : 'ref.tariffs.sub')} actions={actions} />
      <PillTabs value={tab} onChange={setOnglet} label={t('ref.title')}
        tabs={[{ value: 'codes-defauts', label: t('ref.tabCodes') }, { value: 'tarifs-steg', label: t('ref.tabTariffs') }]} />
      {tab === 'codes-defauts' ? <CodesTab selected={selected} setSelected={setSelected} /> : <TariffsTab gridId={gridId} setGridId={setGridId} />}
    </>
  );
}
