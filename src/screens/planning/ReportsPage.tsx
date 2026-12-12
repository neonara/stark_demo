'use client';
import { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, DataTable, EmptyState, Field, PageHeader, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { NOW_ISO } from '@/lib/clock';
import { downloadCsv } from '@/lib/csv';
import type { CsvData } from '@/lib/csv';
import type { ColumnDef } from '@tanstack/react-table';
import { fmtDate, fmtNum } from '@/lib/format';
import { read, update, useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import type { Site } from '@/types/core';
import type { AutoReport, GeneratedReport } from '@/types/planning';
import { L, dd, useLng } from './common';

const TYPES = ['energy', 'availability', 'tickets', 'measures'];
const FORMATS: [string, ReportFormat][] = [['PDF', 'pdf'], ['XLSX', 'xlsx'], ['CSV', 'csv']];
const MONTHS = ['2026-11', '2026-10', '2026-09'];
const FLAT = '!bg-transparent !border-0 !shadow-none !rounded-none [backdrop-filter:none]';
const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

type ReportFormat = 'pdf' | 'xlsx' | 'csv';
/** a generated report read field by field: `period` / `sites` with the members of ReportPeriod / ReportSites flattened */
type ReportRow = Omit<GeneratedReport, 'period' | 'sites'> & { period: { month?: string; from?: string; to?: string }; sites: { count?: number; siteId?: string } };
type CsvRow = { date: string; site: string; kwh: number | null };
type ReportForm = { type: string; scope: string; month: string; format: ReportFormat; auto: boolean };

/** Rapports — admin · exploitant · installateur (same page, the perimeter decides the sites) */
export default function ReportsPage() {
  const { t } = useTranslation('planning');
  const { t: tc } = useTranslation('common');
  const lng = useLng();
  const ctx = useRoleCtx();
  const [generated] = useSlice('reportsGenerated');
  const [auto] = useSlice('reportsAuto');
  const [people] = useSlice('people');
  const [sites] = useSlice('sites');
  const perimeter = ctx.perimeter;

  const monthLabel = (m: string) => cap(fmtDate(`${m}-01`, 'MMMM YYYY', lng));
  const periodLabel = (p: ReportRow['period']) => (p.month ? monthLabel(p.month) : `${dd(p.from!)} – ${dd(p.to!)}/${p.to!.slice(5, 7)}`);
  const sitesLabel = (s: ReportRow['sites']) => (s.siteId ? sites.find((x) => x.id === s.siteId)?.name ?? '' : t('sitesCount', { count: s.count }));
  const typeName = (r: ReportRow) => L(t, r.name);

  /** real CSV: one line per site and day; a missing measure stays an EMPTY cell (never 0) */
  const csvFor = (r: ReportRow): CsvData<CsvRow> => {
    const days = r.period.month ? Array.from({ length: 30 }, (_, i) => `${r.period.month}-${String(i + 1).padStart(2, '0')}`) : Array.from({ length: 30 }, (_, i) => `${r.period.from!.slice(0, 8)}${String(i + 1).padStart(2, '0')}`);
    const list = r.sites.siteId ? perimeter.filter((s) => s.id === r.sites.siteId) : perimeter;
    const rows: CsvRow[] = [];
    list.forEach((s, si) => days.forEach((d, di) => {
      const missing = s.quality === 'missing' && (di === 26 || di === 27);
      rows.push({ date: fmtDate(d, 'DD/MM/YYYY', lng), site: s.name, kwh: missing ? null : Math.round((s.kwc * 3.1 + ((di * 7 + si * 3) % 9) / 3) * 10) / 10 });
    }));
    return { columns: [{ label: t('csv.date'), key: 'date' }, { label: t('csv.site'), key: 'site' }, { label: t('csv.production'), value: (x) => (x.kwh == null ? '' : fmtNum(x.kwh, 1, lng)) }], rows };
  };
  const download = (r: ReportRow) => {
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: `export ${r.format}`, target: typeName(r) });
    if (r.format === 'CSV') {
      const { columns, rows } = csvFor(r);
      const file = `${typeName(r)}-${r.period.month || r.period.from!.slice(0, 7)}`.replace(/\s+/g, '-').toLowerCase();
      downloadCsv(file, columns, rows);
      notify.success(tc('export.csvDone', { file: `${file}.csv` }));
    } else {
      notify.info(tc('export.serverPrepared', { format: r.format === 'XLSX' ? 'Excel' : 'PDF' }));
    }
  };

  const genCols = useMemo((): ColumnDef<ReportRow, unknown>[] => [
    { id: 'name', header: t('col.report'), accessorFn: (r) => typeName(r), cell: ({ row: { original: r } }) => (
      <><div className="font-bold">{typeName(r)}</div><div className="text-[12px] text-muted">{r.pages ? t('formatPages', { format: r.format, count: r.pages }) : r.format}</div></>) },
    { id: 'period', header: t('col.period'), accessorFn: (r) => periodLabel(r.period) },
    { id: 'sites', header: t('col.sites'), accessorFn: (r) => sitesLabel(r.sites) },
    { id: 'created', header: t('col.created'), accessorFn: (r) => r.createdAt, cell: ({ row }) => fmtDate(row.original.createdAt, 'DD/MM HH:mm', lng) },
    { id: 'dl', header: '', enableSorting: false, cell: ({ row: { original: r } }) => (
      <button type="button" onClick={() => download(r)} className="font-bold text-[13px] text-brand underline min-h-[24px]">{t('download')}</button>) },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [t, lng, sites, perimeter]);

  const personName = (id: string) => people.find((p) => p.id === id)?.name ?? id;
  const autoCols = useMemo((): ColumnDef<AutoReport, unknown>[] => [
    { id: 'name', header: t('col.report'), accessorFn: (r) => L(t, r.name) },
    { id: 'freq', header: t('col.frequency'), accessorFn: (r) => t(`freq.${r.freq}`) },
    { id: 'to', header: t('col.recipients'), accessorFn: (r) => r.recipients.map(personName).join(', ') },
    { id: 'state', header: t('col.state'), accessorFn: (r) => (r.active ? 1 : 0), cell: ({ row }) => <Badge tone={row.original.active ? 'ok' : 'muted'} dot className="font-bold">{row.original.active ? t('state.active') : t('state.paused')}</Badge> },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [t, people]);
  const autoName = (r: AutoReport) => L(t, r.name);
  const autoActions = (r: AutoReport) => [
    { label: r.active ? t('auto.pause') : t('auto.resume'), write: true, onClick: () => { update('reportsAuto', (l) => l.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x))); notify.success(r.active ? t('auto.paused') : t('auto.resumed')); } },
    { label: t('auto.remove'), write: true, danger: true, onClick: () => { update('reportsAuto', (l) => l.filter((x) => x.id !== r.id)); notify.success(t('auto.removed')); } },
  ];

  return (
    <>
      <PageHeader title={t('reports.title')} tag="P2" sub={t('reports.sub')} />
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_560px] min-w-0 flex flex-col gap-5">
          <Card as="section" aria-label={t('reports.generated')} className="!p-[14px]">
            <h2 className="m-0 mb-2 px-1 text-[17px] font-bold">{t('reports.generated')}</h2>
            <DataTable className={FLAT} columns={genCols} data={generated} caption={t('reports.generated')} getRowId={(r) => r.id} pageSize={10}
              empty={<EmptyState icon="report" title={t('reports.none')}>{t('reports.noneHint')}</EmptyState>} />
          </Card>
          <Card as="section" aria-label={t('reports.auto')} className="!p-[14px]">
            <h2 className="m-0 mb-2 px-1 text-[17px] font-bold">{t('reports.auto')}</h2>
            <DataTable className={FLAT} columns={autoCols} data={auto} caption={t('reports.auto')} getRowId={(r) => r.id} rowActions={autoActions} rowName={autoName}
              empty={<EmptyState icon="report" title={t('reports.noAuto')}>{t('reports.noAutoHint')}</EmptyState>} />
          </Card>
        </div>
        <div className="flex-[2_1_340px] min-w-0">
          <CreateReport perimeter={perimeter} monthLabel={monthLabel} onCreated={download} />
        </div>
      </div>
    </>
  );
}

type CreateReportProps = { perimeter: Site[]; monthLabel: (month: string) => string; onCreated: (rep: GeneratedReport) => void };
function CreateReport({ perimeter, monthLabel, onCreated }: CreateReportProps) {
  const { t } = useTranslation('planning');
  const ctx = useRoleCtx();
  const { register, handleSubmit, control, setValue, setError, clearErrors, reset, formState: { errors } } = useForm<ReportForm>({ defaultValues: { type: 'energy', scope: 'all', month: '2026-11', format: 'pdf', auto: false } });
  const format = useWatch({ control, name: 'format' });
  const submit = (v: ReportForm) => {
    if (v.type === 'measures' && v.format === 'pdf') { setError('format', { type: 'validate', message: t('create.errors.measuresFormat') }); return; }
    const fmt = { pdf: 'PDF', xlsx: 'XLSX', csv: 'CSV' }[v.format];
    const rep = { id: `rp-${read('reportsGenerated').length + 1}-${v.type}-${v.month}`, name: `@type.${v.type}`, format: fmt, pages: fmt === 'PDF' ? 8 : null, period: { month: v.month }, sites: v.scope === 'all' ? { count: perimeter.length } : { siteId: v.scope }, createdAt: NOW_ISO, type: v.type };
    update('reportsGenerated', (l) => [rep, ...l]);
    notify.success(t('create.done', { name: t(`type.${v.type}`) }));
    if (v.auto) {
      update('reportsAuto', (l) => [...l, { id: `au-${read('reportsAuto').length + 1}-${v.type}`, name: `@type.${v.type}`, freq: 'monthly1', recipients: [ctx.user?.id], active: true }]);
      notify.success(t('create.autoOn'));
    }
    onCreated(rep);
    reset();
  };
  return (
    <Card as="section" aria-label={t('create.title')} className="!p-[22px]">
      <h2 className="m-0 mb-3 text-[17px] font-bold">{t('create.title')}</h2>
      <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <Field label={t('create.type')} error={errors.type?.message}>
          <select className="field" {...register('type', { required: t('create.errors.type'), onChange: () => clearErrors('format') })}>
            {TYPES.map((k) => <option key={k} value={k}>{t(`type.${k}`)}</option>)}
          </select>
        </Field>
        <Field label={t('create.sites')} error={errors.scope?.message}>
          <select className="field" {...register('scope', { required: t('create.errors.sites') })}>
            <option value="all">{t('create.allSites', { count: perimeter.length })}</option>
            {perimeter.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </Field>
        <Field label={t('create.period')} error={errors.month?.message}>
          <select className="field" {...register('month', { required: t('create.errors.period') })}>
            {MONTHS.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
          </select>
        </Field>
        <div role="group" aria-labelledby="fmt-label" className="flex flex-col gap-1.5">
          <span id="fmt-label" className="text-[13px] font-semibold">{t('create.format')}</span>
          <div className="flex gap-2 flex-wrap">
            {FORMATS.map(([label, v]) => (
              <button key={v} type="button" aria-pressed={format === v} onClick={() => { setValue('format', v); clearErrors('format'); }}
                className={cx('h-11 px-4 rounded-field text-[13px] font-bold border', format === v ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line hover:bg-[#f6f8fc]')}>
                {v === 'xlsx' ? t('create.excel') : label}
              </button>
            ))}
          </div>
          {errors.format ? <div role="alert" className="text-[12px] font-semibold text-danger">{errors.format.message}</div> : null}
        </div>
        <label className="flex gap-2 items-center text-[13px] min-h-touch"><input type="checkbox" className="w-[18px] h-[18px]" {...register('auto')} /> {t('create.auto')}</label>
        <Button write type="submit" className="!h-[46px] !font-bold">{t('create.submit')}</Button>
      </form>
    </Card>
  );
}
