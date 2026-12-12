'use client';
// « Énergie » of the Admin client, the Exploitant and the Installateur: ONE component, `role` only changes the
// perimeter (sites of the session) and the lead sentence. Analysis order: Action → Filtre → Phase.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import type { EnergyMetric, PhaseFilter } from '@/types/energy';
import type { CsvData } from '@/lib/csv';
import type { RoleId } from '@/types/roles';
import { Button, Card, CardHeader, DataTable, EmptyState, ExportMenu, Notice, PageHeader, SelectField, Skeleton, StatusBadge } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { fmtNum } from '@/lib/format';
import { ROLES } from '@/config/roles';
import { METRICS, PERIOD_OPTIONS, SITE_QUALITY, dailyRows, periodId, rangeDates, seriesFor, isTri } from '@/mocks/energy-data';
import { BalanceChart } from './charts';
import type { BalanceMode } from './charts';
import { ChipButton, KpiTile, SeriesLegend, StepTitle, balanceLegend, num } from './shared';
import { incompleteNotes, periodText, rate, siteName, totalsOf } from './model';
import { COLORS } from './charts';

const ACTIONS: BalanceMode[] = ['bilan', 'production', 'consumption', 'selfConsumption', 'injection', 'stegSupplement'];
const PHASES: PhaseFilter[] = ['all', 1, 2, 3];
const STEP_OPTIONS = ['day', 'week'];
/** one CSV line: a site over one bucket of the period (a missing value is null) */
type EnergyCsvRow = { site: string; label: string; status: string } & Partial<Record<EnergyMetric, number | null>>;

export default function EnergyAnalysis({ role }: { role: RoleId }) {
  const { t } = useTranslation('energy');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const [etat, setEtat] = useQueryParam('etat');
  const sites = ctx.perimeter;
  const [action, setAction] = useState<BalanceMode>('bilan');
  const [siteSel, setSiteSel] = useState('all');
  const [periodSel, setPeriodSel] = useState(periodId(PERIOD_OPTIONS[0]));
  const [step, setStep] = useState('day');
  const [phase, setPhase] = useState<PhaseFilter>('all');

  const period = PERIOD_OPTIONS.find((p) => periodId(p) === periodSel) || PERIOD_OPTIONS[0];
  const allIds = useMemo(() => sites.map((s) => s.id), [sites]);
  const siteIds = useMemo(() => (siteSel === 'all' ? allIds : [siteSel].filter((id) => allIds.includes(id))), [siteSel, allIds]);
  const rows = useMemo(() => seriesFor({ siteIds, period, step, phase }), [siteIds, period, step, phase]);
  const { totals, flaggedDays } = useMemo(() => totalsOf(rows), [rows]);
  const noData = rows.every((r) => r.noData || r.missing);

  const perSite = useMemo(() => siteIds.map((id) => {
    const dates = rangeDates(period.from, period.to);
    const r = dailyRows([id], dates, phase);
    const tot = totalsOf(r);
    const real = r.filter((x) => !x.noData);
    const na = phase !== 'all' && !allPhasesOf(id).includes(phase);
    const status = na ? 'na' : real.some((x) => x.missing || x.incomplete) || SITE_QUALITY[id] === 'missing' ? 'missing' : real.some((x) => x.estimated) || SITE_QUALITY[id] === 'estimated' ? 'estimated' : 'complete';
    return { id, name: siteName(id), ...tot.totals, status };
  }), [siteIds, period, phase]);

  const roleBase = ROLES[role].base;
  const unitKwh = 'kWh';
  const metricLabel = (m: string) => t(`series.${m}`);
  const kpis: { key: EnergyMetric; sub: string }[] = [
    { key: 'production', sub: flaggedDays ? t('kpi.incomplete', { count: flaggedDays }) : t('kpi.complete') },
    { key: 'consumption', sub: t('kpi.sites', { count: siteIds.length }) },
    { key: 'selfConsumption', sub: rate(totals.selfConsumption, totals.production) === null ? '' : t('kpi.ofProduction', { pct: fmtNum(rate(totals.selfConsumption, totals.production), 0, lng) }) },
    { key: 'injection', sub: t('kpi.toGrid') },
    { key: 'stegSupplement', sub: t('kpi.fromGrid') },
  ];
  const stepLabel = t(`chart.by_${step}`);
  const title = action === 'bilan' ? t('chart.titleBilan', { by: stepLabel }) : t('chart.titleSingle', { metric: metricLabel(action), by: stepLabel });
  const aria = `${title}${t('chart.ariaRange', { from: rows[0]?.label ?? '', to: rows[rows.length - 1]?.label ?? '' })}`;
  const notes = step === 'day' ? incompleteNotes(t, rows, siteIds) : [];

  const csv = (): CsvData<EnergyCsvRow> => ({
    columns: [
      { label: t('table.site'), key: 'site' }, { label: t('csv.period'), key: 'label' },
      ...METRICS.map((m) => ({ label: `${metricLabel(m)} (kWh)`, key: m })), { label: t('csv.status'), key: 'status' },
    ],
    rows: siteIds.flatMap((id) => seriesFor({ siteIds: [id], period, step, phase }).map((r) => ({
      site: siteName(id), label: r.label, ...Object.fromEntries(METRICS.map((m) => [m, r.missing ? null : r[m] === null ? null : Math.round(r[m] * 10) / 10])),
      status: r.missing ? t('csv.missing') : r.incomplete ? t('csv.incomplete') : r.estimated ? t('csv.estimated') : t('csv.complete'),
    }))),
  });

  const lead = role === 'installateur' ? t('lead.installateur', { org: ctx.org?.name || '' }) : t(`lead.${role}`, { count: allIds.length });

  const columns = useMemo(() => [
    { accessorKey: 'name', header: t('table.site'), cell: ({ row }: { row: { original: { id: string; name: string } } }) => <Link href={`${roleBase}/sites/${row.original.id}`} className="font-semibold underline text-brand">{row.original.name}</Link> },
    ...METRICS.map((m) => ({ accessorKey: m, header: metricLabel(m), cell: ({ getValue }: { getValue: () => number | null | undefined }) => { const v = getValue(); return v === null || v === undefined ? null : <bdi>{fmtNum(v, 0, lng)} {unitKwh}</bdi>; } })),
    { accessorKey: 'status', header: t('table.data'), cell: ({ getValue }: { getValue: () => string }) => { const s = getValue(); return <StatusBadge status={s === 'complete' ? 'ok' : s === 'na' ? 'offline' : 'estimated'}>{t(`status.${s}`)}</StatusBadge>; } },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [t, lng, roleBase]);

  const body = () => {
    if (etat === 'chargement') {
      return <div className="flex flex-col gap-5" aria-busy="true"><Skeleton className="h-[210px]" label={t('states.loading')} /><Skeleton className="h-[110px]" /><Skeleton className="h-[420px]" /></div>;
    }
    if (etat === 'erreur') {
      return <Notice tone="danger" title={t('states.errorTitle')} action={<Button variant="secondary" size="sm" onClick={() => setEtat('')}>{t('states.retry')}</Button>}>{t('states.errorText')}</Notice>;
    }
    if (etat === 'vide' || !sites.length) {
      return <Card><EmptyState icon="zap" title={t('states.emptyTitle')}>{t('states.emptyText')}</EmptyState></Card>;
    }
    return (
      <>
        <Card className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-3.5">
            <StepTitle n={1}>{t('analysis.step1')}</StepTitle>
            <div role="group" aria-label={t('analysis.step1')} className="flex flex-wrap gap-2">
              {ACTIONS.map((a) => <ChipButton key={a} pressed={action === a} onClick={() => setAction(a)}>{a === 'bilan' ? t('series.bilan') : metricLabel(a)}</ChipButton>)}
            </div>
            <StepTitle n={2}>{t('analysis.step2')}</StepTitle>
            <div className="flex flex-wrap gap-3">
              <SelectField write={false} label={t('analysis.sites')} className="flex-1 basis-[200px] min-w-0" value={siteSel} onChange={(e) => setSiteSel(e.target.value)}
                options={[{ value: 'all', label: t('analysis.allSites', { count: allIds.length }) }, ...sites.map((s) => ({ value: s.id, label: s.name }))]} />
              <SelectField write={false} label={t('analysis.period')} className="flex-1 basis-[200px] min-w-0" value={periodSel} onChange={(e) => setPeriodSel(e.target.value)}
                options={PERIOD_OPTIONS.map((p) => ({ value: periodId(p), label: periodText(t, p) }))} />
              <SelectField write={false} label={t('analysis.timeStep')} className="flex-1 basis-[200px] min-w-0" value={step} onChange={(e) => setStep(e.target.value)}
                options={STEP_OPTIONS.map((s) => ({ value: s, label: t(`analysis.step_${s}`) }))} />
            </div>
            <StepTitle n={3}>{t('analysis.step3')}</StepTitle>
            <div role="group" aria-label={t('analysis.step3')} className="flex flex-wrap gap-2">
              {PHASES.map((p) => <ChipButton key={p} pressed={phase === p} onClick={() => setPhase(p)}>{p === 'all' ? t('analysis.allPhases') : t('analysis.phase', { n: p })}</ChipButton>)}
            </div>
          </div>
        </Card>

        <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))' }}>
          {kpis.map((k) => <KpiTile key={k.key} color={COLORS[k.key]} label={metricLabel(k.key)} value={num(totals[k.key], 0, lng)} unit={totals[k.key] === null ? '' : unitKwh} sub={k.sub} />)}
        </div>

        <Card>
          <CardHeader title={title} action={<SeriesLegend items={balanceLegend(t)} />} />
          {noData ? (
            <EmptyState icon="data" title={t('states.noMeasureTitle')}>{phase !== 'all' ? t('states.noMeasurePhase') : t('states.noMeasureText')}</EmptyState>
          ) : (
            <BalanceChart rows={rows} mode={action} height={380} ariaLabel={aria} lng={lng} />
          )}
          <p className="m-0 mt-2 text-[12px] leading-[18px] text-muted">
            {t('chart.legendNote')}{notes.length ? ` ${notes.join(' ')}` : ''}
          </p>
        </Card>

        <Card>
          <CardHeader title={t('table.title')} level={2}
            action={<ExportMenu filename={`energie-${role}-${period.from}`} formats={['xlsx', 'csv']} entity={t('table.title')} excelHint={t('export.excelHint')} getCsv={csv} />} />
          <div className="mt-3">
            <DataTable columns={columns} data={perSite} getRowId={(r) => r.id} pageSize={10} caption={t('table.title')} empty={t('states.emptyTitle')} />
          </div>
        </Card>
      </>
    );
  };

  return (
    <>
      <PageHeader title={t('analysis.title')} sub={lead} />
      {body()}
    </>
  );
}

function allPhasesOf(id: string): number[] { return isTri(id) ? [1, 2, 3] : [1]; }
