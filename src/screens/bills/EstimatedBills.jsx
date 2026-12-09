'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataTable, EmptyState, PageHeader } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { fmtDT } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import '@/mocks/bills';
import { reportUsed } from '@/mocks/bills';
import { computeEstimate, fmtDayTime, periodLabel } from './calc';
import EstimateDrawer from './EstimateDrawer';

// status badge colours copied from the design (provisional / validated / compared)
const ST = { provisional: ['#fff4d6', '#5b4a12'], validated: ['#e9f8f2', '#11724f'], compared: ['#edf3ff', '#315493'] };
const FILTERS = {
  all: () => true,
  todo: (r) => r.status === 'provisional' && r.complete,
  missing: (r) => !r.complete,
  done: (r) => r.status !== 'provisional',
};

/**
 * « Factures estimées à valider » — ONE component for Admin client, Exploitant and Super Admin (prop `role`).
 * Perimeter: admin = organisation, exploitant = assigned sites, super-admin = whole platform (+ « Organisation » column).
 * Row → drawer (detail of the calculation, REPORT history, validate / reject with a reason). Drawer is deep-linkable: ?estimation=<id>.
 */
export default function EstimatedBills({ role }) {
  const { t, i18n } = useTranslation('bills');
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [bills] = useSlice('bills');
  const [filter, setFilter] = useState('all');
  const [selId, setSelId] = useQueryParam('estimation');
  const platform = role === 'super-admin';

  const rows = useMemo(() => {
    const ids = new Set((ctx?.perimeter || []).map((s) => s.id));
    return bills.estimates
      .filter((e) => platform || ids.has(e.siteId))
      .map((e) => { const rep = reportUsed(e, bills.reports); return { ...e, rep, est: computeEstimate(e, rep) }; });
  }, [bills, ctx, platform]);

  const shown = rows.filter(FILTERS[filter]);
  const sel = rows.find((r) => r.id === selId) || null;

  const columns = useMemo(() => {
    const cols = [
      { id: 'client', accessorKey: 'client', header: t('table.client'), enableSorting: false, cell: ({ row: { original: r } }) => (
        <button type="button" onClick={(e) => { e.stopPropagation(); setSelId(r.id); }} aria-label={t('table.open', { client: r.client, period: periodLabel(r, lng) })}
          className="font-bold text-ink text-start bg-transparent border-0 p-0 cursor-pointer min-h-[24px]">{r.client}</button>
      ) },
      { id: 'site', accessorKey: 'site', header: t('table.site'), enableSorting: false, cell: ({ row: { original: r } }) => <div className="whitespace-normal min-w-[120px]">{r.site}<div className="text-[12px] text-muted">{r.city}</div></div> },
    ];
    if (platform) cols.push({ id: 'org', accessorKey: 'org', header: t('table.org'), enableSorting: false, cell: ({ row: { original: r } }) => <div className="whitespace-normal min-w-[100px]">{r.org}</div> });
    cols.push(
      { id: 'period', accessorFn: (r) => r.start, header: t('table.period'), cell: ({ row: { original: r } }) => <bdi>{periodLabel(r, lng)}</bdi> },
      { id: 'amount', accessorFn: (r) => (r.est ? r.est.total : null), header: t('table.amount'), enableSorting: false, meta: { num: true }, cell: ({ row: { original: r } }) => (
        r.est ? <span className="font-bold text-ink"><bdi>{fmtDT(r.est.total, lng)}</bdi></span> : <span className="font-bold text-[#a8661a]">{t('incomplete')}</span>
      ) },
      { id: 'status', accessorKey: 'status', header: t('table.status'), enableSorting: false, cell: ({ row: { original: r } }) => (
        <span className="inline-flex px-2.5 py-1 rounded-[14px] text-[12px] font-bold whitespace-nowrap" style={{ background: ST[r.status][0], color: ST[r.status][1] }}>{t(`status.${r.status}`)}</span>
      ) },
      { id: 'complete', accessorKey: 'complete', header: t('table.complete'), enableSorting: false, cell: ({ row: { original: r } }) => (
        <span className={r.complete ? 'font-bold text-[#11724f]' : 'font-bold text-[#a8661a]'}>{r.complete ? t('yes') : t('no')}</span>
      ) },
      { id: 'at', accessorKey: 'at', header: t('table.at'), enableSorting: false, cell: ({ row: { original: r } }) => <bdi className="text-ink-2">{fmtDayTime(r.at, lng)}</bdi> },
    );
    return cols;
  }, [t, lng, platform, setSelId]);

  return (
    <>
      <PageHeader title={t('title')} tag={t('tag')} sub={t(`sub.${platform ? 'superAdmin' : role}`)} />
      <div role="group" aria-label={t('filter.label')} className="flex flex-wrap gap-2">
        {Object.keys(FILTERS).map((k) => {
          const on = filter === k;
          return (
            <button key={k} type="button" aria-pressed={on} onClick={() => setFilter(k)}
              className={`h-10 px-4 rounded-chip text-[13px] font-bold cursor-pointer ${on ? 'bg-brand text-white border-0' : 'bg-white text-ink border border-line hover:bg-[#f6f8fc]'}`}>
              {t(`filter.${k}`)} <span className="opacity-70">{rows.filter(FILTERS[k]).length}</span>
            </button>
          );
        })}
      </div>
      <DataTable
        columns={columns} data={shown} pageSize={20} getRowId={(r) => r.id} caption={t('table.caption')}
        initialSort={{ id: 'period', desc: true }} onRowClick={(r) => setSelId(r.id)}
        empty={<EmptyState icon="search" title={t('table.emptyTitle')}>{t('table.emptyHint')}</EmptyState>}
      />
      <p className="m-0 text-[12px] text-muted">{t('footnote')}</p>
      <EstimateDrawer row={sel} role={role} onClose={() => setSelId('')} />
    </>
  );
}
