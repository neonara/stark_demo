'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { Button, DataTable, RowMenu, ExportMenu, FilterSelect, SearchInput } from '@/components/ui';
import { fmtDate, fmtNum } from '@/lib/format';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import { GOVERNORATES, trialLeft } from '@/mocks/sa';
import { BASE, OrgStatus, PageSize, PillTabs, SaHeader, TypeTag, useTrialLabel } from './shared';
import { useOrgFlow } from './OrgFlow';
import type { ColumnDef } from '@tanstack/react-table';
import type { CsvData } from '@/lib/csv';
import type { SaOrg } from '@/types/sa';

const STATUSES: string[] = ['trial', 'active', 'read-only', 'suspended'];

export default function OrganisationsPage() {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [orgs] = useSlice('saOrgs');
  const flow = useOrgFlow();
  const trialLabel = useTrialLabel();
  const [statut, setStatut] = useQueryParam('statut', 'all');
  const [qParam] = useQueryParam('q'); // header search lands here (?q=…)
  const [q, setQ] = useState('');
  useEffect(() => { if (qParam) setQ(qParam); }, [qParam]);
  const [type, setType] = useState('all');
  const [gov, setGov] = useState('all');
  const [end, setEnd] = useState('all');
  const [pageSize, setPageSize] = useState(25);

  const tab = STATUSES.includes(statut) ? statut : 'all';
  const rows = useMemo(() => orgs.filter((o) => {
    if (tab !== 'all' && o.status !== tab) return false;
    if (type !== 'all' && o.type !== type) return false;
    if (gov !== 'all' && o.gov !== gov) return false;
    if (end !== 'all') {
      const left = trialLeft(o);
      if (end === 'expired' ? o.status !== 'read-only' || !o.expiredAt : left === null || left > Number(end)) return false;
    }
    const s = q.trim().toLowerCase();
    return !s || o.name.toLowerCase().includes(s) || o.adminEmail.toLowerCase().includes(s) || o.adminName.toLowerCase().includes(s);
  }), [orgs, tab, type, gov, end, q]);

  const count = (s: string) => orgs.filter((o) => o.status === s).length;
  const tabs = [{ value: 'all', label: t('orgs.tabAll'), count: orgs.length }, ...STATUSES.map((s) => ({ value: s, label: t(`status.${s}`), count: count(s) }))];
  const sortKey = (o: SaOrg) => (o.status === 'trial' ? trialLeft(o) : o.status === 'read-only' ? 1000 : 2000);

  const columns = useMemo((): ColumnDef<SaOrg, unknown>[] => [
    { id: 'name', accessorFn: (o) => o.name, header: t('orgs.cols.org'), cell: ({ row: { original: o } }) => (
      <span className="inline-block max-w-[200px] whitespace-normal"><Link href={`${BASE}/organisations/${o.id}`} className="font-semibold text-ink no-underline hover:underline">{o.name}</Link> <TypeTag type={o.type} /></span>
    ) },
    { id: 'status', accessorFn: (o) => o.status, header: t('orgs.cols.status'), cell: ({ row: { original: o } }) => <OrgStatus status={o.status} /> },
    { id: 'trial', accessorFn: sortKey, header: t('orgs.cols.trial'), cell: ({ row: { original: o } }) => {
      const label = trialLabel(o);
      return label ? <span className="font-semibold" style={{ color: '#a8661a' }}>{label}</span> : '—';
    } },
    { id: 'admin', accessorFn: (o) => o.adminName, header: t('orgs.cols.admin'), enableSorting: false, cell: ({ row: { original: o } }) => (
      <div><div>{o.adminName}</div>{o.adminPending ? <div className="text-[12px] text-warn-ink">{t('orgs.invitePending')}</div> : <div className="text-[12px] text-muted">{o.adminEmail}</div>}</div>
    ) },
    { id: 'sites', accessorFn: (o) => o.sites, header: t('orgs.cols.sites') },
    { id: 'users', accessorFn: (o) => o.users, header: t('orgs.cols.users') },
    { id: 'ai', accessorFn: (o) => o.aiCalls, header: t('orgs.cols.aiCalls'), meta: { num: true }, cell: ({ getValue }) => <bdi>{fmtNum(getValue<number>(), 0, lng)}</bdi> },
    { id: 'created', accessorFn: (o) => o.createdAt, header: t('orgs.cols.created'), cell: ({ getValue }) => fmtDate(getValue<string>(), 'DD/MM/YYYY', lng) },
    { id: 'actions', header: t('orgs.cols.actions'), enableSorting: false, cell: ({ row: { original: o } }) => <div className="text-end"><RowMenu name={o.name} items={flow.items(o)} /></div> },
  ], [t, lng, trialLabel, flow]);

  const csv = (): CsvData<SaOrg> => ({
    columns: [
      { label: t('orgs.cols.org'), key: 'name' }, { label: t('orgs.cols.type'), key: 'type' }, { label: t('orgs.cols.status'), value: (o) => t(`status.${o.status}`) },
      { label: t('orgs.cols.admin'), key: 'adminName' }, { label: t('orgs.csvEmail'), key: 'adminEmail' }, { label: t('orgs.cols.sites'), key: 'sites' }, { label: t('orgs.cols.users'), key: 'users' },
      { label: t('orgs.cols.aiCalls'), key: 'aiCalls' }, { label: t('orgs.cols.created'), value: (o) => fmtDate(o.createdAt, 'DD/MM/YYYY', lng) },
    ],
    rows,
  });

  return (
    <>
      <SaHeader size="sm" title={t('orgs.title')}
        actions={(
          <>
            <ExportMenu excelHint={t('common.excelHint')} filename="organisations" entity="Organisations" getCsv={csv} />
            <Button href={`${BASE}/organisations/nouvelle`} className="px-5">{t('dash.create')}</Button>
          </>
        )} />
      <PillTabs value={tab} onChange={(v) => setStatut(v)} tabs={tabs} label={t('orgs.filterStatus')} />
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} label={t('orgs.search')} placeholder={t('orgs.searchPh')} className="!flex-[1_1_280px]" />
        <FilterSelect label={t('orgs.type')} value={type} onChange={setType} showValue
          options={[{ value: 'all', label: t('orgs.all') }, { value: 'B2B', label: 'B2B' }, { value: 'B2C', label: 'B2C' }]} />
        <FilterSelect label={t('orgs.gov')} value={gov} onChange={setGov}
          options={[{ value: 'all', label: t('orgs.allGov') }, ...GOVERNORATES.map((g) => ({ value: g, label: g }))]} />
        <FilterSelect label={t('orgs.trialEnd')} value={end} onChange={setEnd}
          options={[{ value: 'all', label: t('orgs.all') }, { value: '5', label: t('orgs.within', { count: 5 }) }, { value: '15', label: t('orgs.within', { count: 15 }) }, { value: 'expired', label: t('orgs.expired') }]} />
      </div>
      <DataTable key={pageSize} columns={columns} data={rows} pageSize={pageSize} initialSort={{ id: 'trial', desc: false }} getRowId={(o) => o.id}
        caption={t('orgs.title')}
        footerExtra={<PageSize value={pageSize} onChange={setPageSize} options={[8, 25, 50]} />} />
      {flow.modal}
    </>
  );
}
