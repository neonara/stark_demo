'use client';
// « Analyse énergétique » of the Super Admin (platform-wide balance): Action → périmètre / période → Phase.
// Same rules as the other roles: a missing day is hatched and left out of the totals (and the page says so).
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { Button, Card, EmptyState, ExportMenu, Notice, PageHeader, Segmented, Skeleton, cx } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useQueryParam } from '@/lib/query';
import { fmtNum } from '@/lib/format';
import { ORGS, SITES } from '@/mocks/data';
import { METRICS, deltas, isTri, qualityFor, seriesFor, shiftPeriod, TODAY } from '@/mocks/energy-data';
import { BalanceChart, COLORS } from './charts';
import { ChipButton, Hatch, StepBadge, SeriesLegend, num } from './shared';
import { DEFAULT_WEEK, canGoNext, incompleteNotes, periodContaining, periodText, rate, siteName, stepOfPeriod, stepPeriod, totalsOf } from './model';

const ACTIONS = [
  { id: 'production', color: COLORS.production }, { id: 'consumption', color: COLORS.consumption }, { id: 'selfConsumption', color: COLORS.selfConsumption },
  { id: 'injection', color: COLORS.injection }, { id: 'stegSupplement', color: COLORS.stegSupplement },
  { id: 'bilan', color: '#15264a' }, { id: 'bill', color: '#5b6880', phase: 'P2' }, { id: 'quality', color: '#5b6880' },
];
const KINDS = ['day', 'week', 'month', 'year', 'custom'];
const EQUIPMENT = ['all', 'inverter', 'meter'];
const EQ_METRICS = { all: METRICS, inverter: ['production'], meter: ['consumption', 'injection', 'stegSupplement'] };

/** « Organisation  Cap Bon Énergie ▾ » — label above the value, Headless UI menu (keyboard + focus handled) */
function Picker({ label, value, options, onChange, disabled }) {
  const cur = options.find((o) => o.value === value);
  return (
    <Menu as="div" className="relative">
      <MenuButton disabled={disabled} className="min-h-[52px] min-w-[170px] px-3.5 py-1.5 text-start rounded-field border border-line bg-white/80 cursor-pointer hover:bg-white aria-expanded:border-brand disabled:opacity-50 disabled:cursor-not-allowed">
        <span className="block text-[11px] text-muted leading-4">{label}</span>
        <span className="block text-[14px] font-semibold leading-5">{cur?.label ?? '—'} <span aria-hidden="true" className="text-[11px]">▾</span></span>
      </MenuButton>
      <MenuItems anchor={{ to: 'bottom start', gap: 6, padding: 8 }} className="menu-panel z-[60] min-w-[220px] focus:outline-none">
        {options.map((o) => (
          <MenuItem key={o.value}>
            <button type="button" onClick={() => onChange(o.value)} aria-current={o.value === value ? 'true' : undefined} className={cx('menu-item justify-between', o.value === value && 'bg-brand-soft')}>
              {o.label}{o.value === value ? <span aria-hidden="true">✓</span> : null}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}

export default function SuperAdminEnergy() {
  const { t } = useTranslation('energy');
  const { lng } = useLanguage();
  const [etat, setEtat] = useQueryParam('etat');
  const [action, setAction] = useState('bilan');
  const [orgId, setOrgId] = useState('cap-bon-energie');
  const [client, setClient] = useState('Famille Gharbi');
  const [siteId, setSiteId] = useState('villa-hammamet');
  const [equipment, setEquipment] = useState('all');
  const [period, setPeriod] = useState(DEFAULT_WEEK);
  const [phase, setPhase] = useState('all');
  const [hidden, setHidden] = useState(() => new Set());
  const [custom, setCustom] = useState({ from: '2026-12-01', to: '2026-12-06' });

  const orgSites = useMemo(() => SITES.filter((s) => s.orgId === orgId), [orgId]);
  const clients = useMemo(() => [...new Set(orgSites.map((s) => s.client))], [orgSites]);
  const clientSites = useMemo(() => orgSites.filter((s) => client === 'all' || s.client === client), [orgSites, client]);
  const siteIds = useMemo(() => (siteId === 'all' ? clientSites.map((s) => s.id) : [siteId].filter((id) => clientSites.some((s) => s.id === id))), [siteId, clientSites]);
  const step = stepOfPeriod(period.kind);

  const changeOrg = (id) => {
    setOrgId(id);
    const list = SITES.filter((s) => s.orgId === id);
    setClient(list[0]?.client || 'all'); setSiteId(list[0]?.id || 'all');
  };
  const changeClient = (c) => {
    setClient(c);
    const list = orgSites.filter((s) => c === 'all' || s.client === c);
    setSiteId(list.length === 1 ? list[0].id : 'all');
  };
  const reset = () => { setPeriod(DEFAULT_WEEK); setPhase('all'); setHidden(new Set()); setAction('bilan'); setEquipment('all'); setOrgId('cap-bon-energie'); setClient('Famille Gharbi'); setSiteId('villa-hammamet'); };
  const pickKind = (k) => {
    if (k === 'custom') { setPeriod({ kind: 'custom', ...custom }); return; }
    setPeriod(periodContaining(k, period.to > TODAY ? TODAY : period.to === '2026-12-06' && k === 'day' ? TODAY : period.to));
  };

  const rows = useMemo(() => {
    const base = seriesFor({ siteIds, period, step, phase, profile: 'sa' });
    return base.map((r) => (equipment === 'all' ? r : { ...r, ...Object.fromEntries(METRICS.filter((m) => !EQ_METRICS[equipment].includes(m)).map((m) => [m, null])) }));
  }, [siteIds, period, step, phase, equipment]);
  const qRows = useMemo(() => qualityFor({ siteIds, period, step, phase }), [siteIds, period, step, phase]);
  const { totals, flaggedDays } = useMemo(() => totalsOf(rows), [rows]);
  const dl = useMemo(() => deltas({ siteIds, period, phase, profile: 'sa' }), [siteIds, period, phase]);
  const flagged = rows.filter((r) => r.missing || r.incomplete).length;
  const realRows = rows.filter((r) => !r.noData).length;
  const chartRows = action === 'quality' ? qRows : rows;
  const noMeasure = rows.every((r) => r.noData || r.missing);
  const siteOne = siteIds.length === 1 ? siteIds[0] : null;

  const toggle = (k) => setHidden((h) => { const n = new Set(h); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const unit = action === 'quality' ? '%' : 'kWh';
  const periodName = periodText(t, period, true);
  const prevKey = period.kind === 'custom' ? 'period' : period.kind;

  const csv = () => ({
    columns: [{ label: t('table.site'), key: 'site' }, { label: t('csv.period'), key: 'label' }, ...METRICS.map((m) => ({ label: `${t(`series.${m}`)} (kWh)`, key: m })), { label: t('csv.status'), key: 'status' }],
    rows: siteIds.flatMap((id) => seriesFor({ siteIds: [id], period, step, phase, profile: 'sa' }).map((r) => ({
      site: siteName(id), label: r.label, ...Object.fromEntries(METRICS.map((m) => [m, r.missing || r[m] === null ? null : Math.round(r[m] * 10) / 10])),
      status: r.missing ? t('csv.missing') : r.incomplete ? t('csv.incomplete') : t('csv.complete'),
    }))),
  });

  const delta = (m) => {
    const v = dl[m];
    if (v === null || v === undefined) return <span className="text-[12px] text-muted">{t('sa.noDelta')}</span>;
    return <span className="text-[12px] text-muted"><bdi>{v >= 0 ? '▲' : '▼'} {fmtNum(Math.abs(v) * 100, 1, lng)} %</bdi> {t(`sa.vs_${prevKey}`)}{flaggedDays ? <span title={t('sa.partialCompare')} aria-label={t('sa.partialCompare')}> ⚠</span> : null}</span>;
  };
  const prod = totals.production; const selfC = totals.selfConsumption; const cons = totals.consumption;
  const kpi = [
    { key: 'production', label: t('series.production'), extra: null },
    { key: 'selfConsumption', label: t('series.selfConsumption'), extra: t('sa.selfRate', { pct: num(rate(selfC, prod), 1, lng) }) },
    { key: 'injection', label: t('sa.injectionGrid'), extra: null },
    { key: 'stegSupplement', label: t('series.stegSupplement'), extra: t('sa.coverRate', { pct: num(rate(selfC, cons), 1, lng) }) },
  ];

  const legendItems = action === 'bilan'
    ? [
      { key: 'selfConsumption', color: COLORS.selfConsumption, label: t('series.selfConsumption'), onClick: () => toggle('selfConsumption'), off: hidden.has('selfConsumption') },
      { key: 'injection', color: COLORS.injection, label: t('series.injection'), onClick: () => toggle('injection'), off: hidden.has('injection') },
      { key: 'stegSupplement', color: COLORS.stegSupplement, label: t('series.stegSupplement'), onClick: () => toggle('stegSupplement'), off: hidden.has('stegSupplement') },
    ]
    : [{ key: action, color: action === 'quality' ? '#3f65ae' : COLORS[action], label: t(`series.${action}`) }];
  legendItems.push({ key: 'missing', hatch: true, label: t('chart.missingShort') });

  const missingBadge = flagged ? t(`sa.missingBadge_${step}`, { count: flagged, total: realRows }) : null;
  const notes = step === 'day' ? incompleteNotes(t, rows, siteIds) : [];

  const analysis = () => {
    if (etat === 'chargement') return <div aria-busy="true" className="flex flex-col gap-5"><Skeleton className="h-[200px]" label={t('states.loading')} /><Skeleton className="h-[420px]" /></div>;
    if (etat === 'erreur') return <Notice tone="danger" title={t('states.errorTitle')} action={<Button variant="secondary" size="sm" onClick={() => setEtat('')}>{t('states.retry')}</Button>}>{t('states.errorText')}</Notice>;
    if (etat === 'vide' || !siteIds.length) return <Card><EmptyState icon="zap" title={t('sa.noSiteTitle')}>{t('sa.noSiteText')}</EmptyState></Card>;
    return (
      <>
        <Card>
          <div className="flex flex-wrap items-center gap-2 mb-3.5"><StepBadge n={3} /><h3 className="m-0 text-[15px] font-bold flex items-baseline gap-2">{t('analysis.step3')}
            <span className="text-[12px] font-normal text-muted">{siteOne ? (isTri(siteOne) ? t('sa.tri') : t('sa.mono')) : t('sa.manySites')}</span></h3>
            <div role="group" aria-label={t('analysis.step3')} className="flex flex-wrap gap-2 ms-1">
              {['all', 1, 2, 3].map((p) => <PhaseChip key={p} on={phase === p} onClick={() => setPhase(p)} disabled={p !== 'all' && siteOne !== null && !(isTri(siteOne) ? [1, 2, 3] : [1]).includes(p)}>{p === 'all' ? t('sa.total') : t('analysis.phase', { n: p })}</PhaseChip>)}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={() => setPeriod(stepPeriod(period, -1))}><span aria-hidden="true" className="rtl-flip">‹</span> {t('sa.prevPeriod')}</Button>
            <strong className="text-[16px]">{periodName}</strong>
            <Button variant="secondary" disabled={!canGoNext(period)} onClick={() => setPeriod(stepPeriod(period, 1))}>{t('sa.nextPeriod')} <span aria-hidden="true" className="rtl-flip">›</span></Button>
            {missingBadge ? <span className="ms-auto inline-flex items-center rounded-pill bg-warn-soft text-warn-ink px-3 py-1 text-[12px] font-bold">{missingBadge}</span> : null}
          </div>
          {action === 'bill' ? (
            <div className="mt-4"><Notice tone="info" title={t('sa.billTitle')} action={<Button variant="secondary" size="sm" href="/v2/super-admin/factures">{t('sa.billOpen')}</Button>}>{t('sa.billText')}</Notice></div>
          ) : (
            <>
              <SeriesLegend items={legendItems} className="mt-4" />
              {noMeasure && action !== 'quality' ? <EmptyState icon="data" title={t('states.noMeasureTitle')}>{phase !== 'all' ? t('states.noMeasurePhase') : t('states.noMeasureText')}</EmptyState> : (
                <div className="mt-2">
                  <BalanceChart rows={chartRows} mode={action === 'bilan' || action === 'quality' ? action : action} hidden={hidden} height={320} unit={unit} lightRight={false} lng={lng}
                    ariaLabel={t('sa.chartAria', { range: periodName })} />
                </div>
              )}
              <p className="m-0 mt-2 text-[12px] text-muted">{t('sa.chartNote')}{notes.length ? ` ${notes.join(' ')}` : ''}</p>
            </>
          )}
        </Card>
        <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))' }}>
          {kpi.map((k) => (
            <div key={k.key} className="glass p-[18px] flex flex-col gap-1" style={{ borderTop: `4px solid ${COLORS[k.key]}` }}>
              <div className="text-[13px] text-ink-2">{k.label}</div>
              <div className="text-[30px] leading-9 font-extrabold"><bdi>{num(totals[k.key], 1, lng)}{totals[k.key] === null ? null : <span className="text-[14px] font-medium text-muted"> kWh</span>}</bdi></div>
              {delta(k.key)}
              {k.extra ? <strong className="text-[13px]">{k.extra}</strong> : null}
            </div>
          ))}
        </div>
        <Card padded={false}>
          <details className="group">
            <summary className="cursor-pointer min-h-touch px-6 py-3.5 text-[14px] font-bold flex items-center">{t('sa.howTitle')}</summary>
            <p className="m-0 px-6 pb-4 text-[13px] leading-5 text-ink-2">{t('sa.howText')}</p>
          </details>
        </Card>
      </>
    );
  };

  return (
    <>
      <PageHeader title={t('sa.title')} actions={<ExportMenu filename={`energie-plateforme-${period.from}`} formats={['xlsx', 'csv', 'pdf']} entity={t('sa.title')} excelHint={t('export.excelHint')} pdfHint={t('export.pdfHint')} getCsv={csv} />} />
      <Card>
        <div className="flex flex-col gap-3.5">
          <h2 className="m-0 flex items-center gap-2.5 text-[15px] font-bold"><StepBadge n={1} />{t('sa.step1')}</h2>
          <div role="group" aria-label={t('sa.step1')} className="flex flex-wrap gap-2">
            {ACTIONS.map((a) => (
              <ChipButton key={a.id} dot={a.color} pressed={action === a.id} onClick={() => setAction(a.id)}
                className={cx('h-11 text-[14px] font-semibold rounded-field', action === a.id ? '!bg-white !text-brand !border-brand border-2' : '')}>
                {t(`series.${a.id}`)}{a.phase ? <span className="text-[10px] text-muted font-semibold">{a.phase}</span> : null}
              </ChipButton>
            ))}
          </div>
        </div>
      </Card>
      <Card>
        <div className="flex flex-col gap-3.5">
          <h2 className="m-0 flex items-center gap-2.5 text-[15px] font-bold"><StepBadge n={2} />{t('sa.step2')}</h2>
          <div className="flex flex-wrap gap-3">
            <Picker label={t('sa.org')} value={orgId} onChange={changeOrg} options={ORGS.map((o) => ({ value: o.id, label: o.name }))} />
            <Picker label={t('sa.client')} value={client} onChange={changeClient} disabled={!clients.length} options={[...clients.map((c) => ({ value: c, label: c })), { value: 'all', label: t('sa.allClients') }]} />
            <Picker label={t('sa.site')} value={siteId} onChange={setSiteId} disabled={!clientSites.length} options={[...clientSites.map((s) => ({ value: s.id, label: `${s.name} · ${s.kwc} kWc` })), { value: 'all', label: t('sa.allSites') }]} />
            <Picker label={t('sa.equipment')} value={equipment} onChange={setEquipment} options={EQUIPMENT.map((e) => ({ value: e, label: t(`sa.eq_${e}`) }))} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segmented label={t('sa.periodKind')} value={period.kind} onChange={pickKind} options={KINDS.map((k) => ({ value: k, label: t(`sa.kind_${k}`) }))} />
            <button type="button" onClick={reset} className="min-h-touch px-2 text-[13px] font-semibold underline text-brand">{t('sa.reset')}</button>
            {period.kind === 'custom' ? (
              <div className="flex flex-wrap items-end gap-2">
                <label className="flex flex-col text-[12px] font-semibold gap-1">{t('sa.from')}<input type="date" className="field !h-11 !w-[160px]" value={custom.from} max={TODAY} onChange={(e) => { const c = { ...custom, from: e.target.value }; setCustom(c); if (c.from && c.to && c.from <= c.to) setPeriod({ kind: 'custom', ...c }); }} /></label>
                <label className="flex flex-col text-[12px] font-semibold gap-1">{t('sa.to')}<input type="date" className="field !h-11 !w-[160px]" value={custom.to} max={TODAY} min={custom.from} onChange={(e) => { const c = { ...custom, to: e.target.value }; setCustom(c); if (c.from && c.to && c.from <= c.to) setPeriod({ kind: 'custom', ...c }); }} /></label>
              </div>
            ) : null}
          </div>
        </div>
      </Card>
      {analysis()}
    </>
  );
}

function PhaseChip({ on, onClick, disabled, children }) {
  return (
    <button type="button" aria-pressed={on} disabled={disabled} onClick={onClick}
      className={cx('min-h-[36px] px-4 rounded-pill text-[13px] font-semibold border disabled:opacity-45 disabled:cursor-not-allowed', on ? 'bg-brand-soft text-brand border-brand border-2' : 'bg-white text-ink border-line hover:bg-[#f6f8fc]')}>
      {children}
    </button>
  );
}
export { Hatch, Link };
