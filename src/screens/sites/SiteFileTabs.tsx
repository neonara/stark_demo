'use client';
import { useMemo, useState } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, CardHeader, DataTable, EmptyState, ExportMenu, Icon, Modal, notify } from '@/components/ui';
import type { CsvData } from '@/lib/csv';
import type { SiteExt } from '@/types/sites';
import { whatLabel } from './siteChecks';
import type { SiteRow } from './siteModel';

// state of a measurement source → [background, text, bar colour] (design: Hors ligne #eef1f6/#5b6880, En retard #fff7dc/#7a5a00)
export const SRC_TONE: Record<string, string[]> = {
  offline: ['#eef1f6', '#5b6880', '#71809b'], late: ['#fff7dc', '#7a5a00', '#f6c344'], ok: ['#e9f8f2', '#168760', '#168760'],
  fault: ['#fff0f1', '#c3454e', '#c3454e'], pending: ['#fff7dc', '#7a5a00', '#f6c344'],
};
const stateBadge = (t: TFunction<'sites'>, s: string) => <span className="inline-flex items-center px-2.5 py-1 rounded-pill text-[12px] font-semibold" style={{ background: SRC_TONE[s][0], color: SRC_TONE[s][1] }}>{t(`file.src.${s}`)}</span>;

/** rows of the measurement sources of a site: device + its state */
export function sourceRows(ext: SiteExt) {
  return ext.devices.map((d, i) => ({ i, ...d, state: ext.srcState[i]?.[0] || 'pending', pct: ext.srcState[i]?.[1] ?? null, last: ext.srcState[i]?.[2] ?? null }));
}

/** one row of sourceRows() */
type SourceRow = ReturnType<typeof sourceRows>[number];

/** « Sources de mesure » table (Aperçu and tab) — « Vérifier » opens the check drawer for that source. */
type SourcesTableProps = { site: SiteRow; onCheck: (sourceIndex: number) => void; withExport?: boolean };
export function SourcesTable({ site, onCheck, withExport = false }: SourcesTableProps) {
  const { t } = useTranslation('sites');
  const rows = useMemo(() => sourceRows(site.ext), [site.ext]);
  const columns = useMemo((): ColumnDef<SourceRow, unknown>[] => [
    { id: 'eq', header: t('file.cols.equipment'), accessorFn: (r) => r.name, cell: ({ row: { original: r } }) => <strong>{r.name}</strong> },
    { id: 'sn', header: t('file.cols.serial'), accessorFn: (r) => r.sn },
    { id: 'what', header: t('file.cols.measure'), accessorFn: (r) => whatLabel(t, r) },
    { id: 'last', header: t('file.cols.last'), accessorFn: (r) => r.last, cell: ({ row: { original: r } }) => (r.last ? <bdi>{r.last}</bdi> : '—') },
    { id: 'pct', header: t('file.cols.completeness'), accessorFn: (r) => r.pct,
      cell: ({ row: { original: r } }) => (r.pct === null ? '—' : (
        <span className="inline-flex items-center gap-2">
          <span className="flex w-20 h-2 rounded bg-[#e3e8f1]" aria-hidden="true"><span className="h-2 rounded" style={{ width: `${r.pct}%`, background: SRC_TONE[r.state][2] }} /></span>
          <bdi>{r.pct}%</bdi>
        </span>
      )) },
    { id: 'state', header: t('file.cols.state'), accessorFn: (r) => t(`file.src.${r.state}`), cell: ({ row: { original: r } }) => stateBadge(t, r.state) },
    { id: 'check', header: () => <span className="sr-only-abs">{t('file.cols.actions')}</span>, enableSorting: false,
      cell: ({ row: { original: r } }) => <button type="button" onClick={() => onCheck(r.i)} className="h-8 px-3 rounded-chip border border-brand bg-white text-brand font-semibold cursor-pointer hover:bg-brand-soft">{t('file.check')}</button> },
  ], [t, onCheck]);
  const getCsv = (): CsvData<SourceRow> => ({
    columns: [
      { label: t('file.cols.equipment'), value: (r) => r.name }, { label: t('file.cols.serial'), value: (r) => r.sn }, { label: t('file.cols.measure'), value: (r) => whatLabel(t, r) },
      { label: t('file.cols.last'), value: (r) => r.last }, { label: t('file.cols.completeness'), value: (r) => r.pct }, { label: t('file.cols.state'), value: (r) => t(`file.src.${r.state}`) },
    ],
    rows,
  });
  return (
    <Card>
      <CardHeader title={t('file.sources')} className="mb-2" action={withExport ? <ExportMenu filename={`sources-${site.id}`} formats={['xlsx', 'csv']} entity={`${site.name} · ${t('file.sources')}`} getCsv={getCsv} size="sm" /> : null} />
      {rows.length ? <DataTable columns={columns} data={rows} getRowId={(r) => String(r.i)} pageSize={10} className="!bg-transparent !shadow-none !border-0 !backdrop-blur-none" />
        : <EmptyState icon="src" title={t('file.noSources')}>{t('file.noSourcesHint')}</EmptyState>}
    </Card>
  );
}

/** « Équipements » tab */
type SitePanelProps = { site: SiteRow };
export function EquipmentPanel({ site }: SitePanelProps) {
  const { t } = useTranslation('sites');
  const rows = useMemo(() => sourceRows(site.ext), [site.ext]);
  const columns = useMemo((): ColumnDef<SourceRow, unknown>[] => [
    { id: 'name', header: t('file.cols.equipment'), accessorFn: (r) => r.name, cell: ({ row: { original: r } }) => <strong>{r.name}</strong> },
    { id: 'sn', header: t('file.cols.serial'), accessorFn: (r) => r.sn },
    { id: 'role', header: t('file.cols.role'), accessorFn: (r) => (r.role === 'inverter' ? t('file.role.inverter') : r.phase ? t('file.role.meterPhase', { n: r.phase }) : t('file.role.meter')) },
    { id: 'installed', header: t('file.cols.installed'), accessorFn: (r) => r.installed, cell: ({ row: { original: r } }) => <bdi>{r.installed}</bdi> },
    { id: 'state', header: t('file.cols.state'), accessorFn: (r) => t(`file.src.${r.state}`), cell: ({ row: { original: r } }) => stateBadge(t, r.state) },
  ], [t]);
  const getCsv = (): CsvData<SourceRow> => ({
    columns: [{ label: t('file.cols.equipment'), value: (r) => r.name }, { label: t('file.cols.serial'), value: (r) => r.sn }, { label: t('file.cols.role'), value: (r) => (r.role === 'inverter' ? t('file.role.inverter') : t('file.role.meter')) }, { label: t('file.cols.installed'), value: (r) => r.installed }],
    rows,
  });
  return (
    <Card>
      <CardHeader title={t('file.equipment')} sub={t('file.equipmentSub')} className="mb-2" action={<ExportMenu filename={`equipements-${site.id}`} formats={['xlsx', 'csv']} entity={`${site.name} · ${t('file.equipment')}`} getCsv={getCsv} size="sm" />} />
      {rows.length ? <DataTable columns={columns} data={rows} getRowId={(r) => String(r.i)} pageSize={10} className="!bg-transparent !shadow-none !border-0 !backdrop-blur-none" />
        : <EmptyState icon="src" title={t('file.noEquipment')}>{t('file.noEquipmentHint')}</EmptyState>}
    </Card>
  );
}

/** « Photos et documents » tab — « Ouvrir » shows a preview card (no real file in the demo) */
export function DocsPanel({ site }: SitePanelProps) {
  const { t } = useTranslation('sites');
  const [open, setOpen] = useState<{ key: string; type: string; date: string; size: string } | null>(null);
  const docs = site.ext.docs.map(([key, type, date, size]) => ({ key, type, date, size }));
  if (!docs.length) return <Card><EmptyState icon="report" title={t('file.noDocs')}>{t('file.noDocsHint')}</EmptyState></Card>;
  return (
    <Card>
      <CardHeader title={t('file.docs')} sub={t('file.docsSub', { count: docs.length })} className="mb-3" />
      <ul className="m-0 p-0 list-none grid gap-3 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
        {docs.map((d) => (
          <li key={d.key} className="rounded-field border border-line bg-white/70 p-3 flex gap-3 items-center">
            <span className="w-11 h-11 rounded-chip flex-none flex items-center justify-center" style={{ background: d.type === 'photo' ? '#edf3ff' : '#f1edfb', color: d.type === 'photo' ? '#3f65ae' : '#6a4fb0' }}><Icon name={d.type === 'photo' ? 'pin' : 'report'} size={20} /></span>
            <span className="min-w-0 flex-1">
              <strong className="block text-[13px] truncate">{t(`file.doc.${d.key}`)}</strong>
              <span className="text-[12px] text-muted"><bdi>{d.date} · {d.size}</bdi></span>
            </span>
            <button type="button" onClick={() => setOpen(d)} aria-label={`${t('file.openDoc')} — ${t(`file.doc.${d.key}`)}`} className="h-9 px-3 rounded-chip border border-brand bg-white text-brand text-[13px] font-semibold cursor-pointer hover:bg-brand-soft">{t('file.openDoc')}</button>
          </li>
        ))}
      </ul>
      {open ? (
        <Modal open onClose={() => setOpen(null)} size="md" title={t(`file.doc.${open.key}`)} subtitle={`${site.name} · ${open.date}`}
          footer={<><Button variant="secondary" onClick={() => setOpen(null)}>{t('file.close')}</Button><Button onClick={() => notify.info(t('file.downloadToast', { name: t(`file.doc.${open.key}`) }))}>{t('file.download')}</Button></>}>
          <div className="rounded-field h-[200px] flex items-center justify-center text-th text-[13px]" style={{ background: 'linear-gradient(135deg,#e9effb,#f3f0fb)' }}>
            <Badge tone={open.type === 'photo' ? 'info' : 'violet'}>{t(`file.type.${open.type}`)}</Badge>&nbsp;<bdi>{open.size}</bdi>
          </div>
        </Modal>
      ) : null}
    </Card>
  );
}

/** « Historique MES » tab — commissioning timeline */
export function MesPanel({ site }: SitePanelProps) {
  const { t } = useTranslation('sites');
  const items = site.ext.mes;
  if (!items.length) return <Card><EmptyState icon="check" title={t('file.noMes')}>{t('file.noMesHint')}</EmptyState></Card>;
  return (
    <Card>
      <CardHeader title={t('file.mes')} sub={t('file.mesSub')} className="mb-3" />
      <ol className="m-0 p-0 list-none flex flex-col">
        {[...items].reverse().map(([kind, date, who]) => (
          <li key={kind} className="flex gap-3.5 py-3 border-b border-line-2 last:border-0">
            <span aria-hidden="true" className="w-[26px] h-[26px] rounded-full flex-none flex items-center justify-center text-[13px] font-extrabold" style={kind === 'validated' ? { background: '#e9f8f2', color: '#168760' } : kind === 'scheduled' ? { background: '#fff7dc', color: '#7a5a00' } : { background: '#edf3ff', color: '#3f65ae' }}>{kind === 'validated' ? '✓' : kind === 'scheduled' ? '◷' : '•'}</span>
            <span className="flex flex-col gap-0.5"><strong className="text-[14px]">{t(`file.mesKind.${kind}`)}</strong><span className="text-[13px] text-ink-2"><bdi>{date}</bdi> · {t('file.by', { name: who })}</span></span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
