'use client';
// Guided data explorer (expert mode): Admin client (desktop) and Technicien (phone bottom sheet).
// Everything is built from pickers / chips / checkboxes with FRIENDLY labels — no query box, and no database,
// bucket or field name anywhere. Missing data is never zero: curves break and the period is hatched.
import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { TFunction } from 'i18next';
import type { EnergyView } from '@/types/energy';
import type { RoleId } from '@/types/roles';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, DataTable, DropMenu, EmptyState, ExportMenu, Modal, Notice, PageHeader, Segmented, Skeleton, TextField, cx, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import '@/mocks/energy';
import { DEFAULT_MEASURES, EXPLORER_GROUPS, FUNCTIONS, MAX_CURVES, MAX_UNITS, MEASURES, STEPS, canAdd, explorerData, selectionStats, windowOf, fmtStamp } from '@/mocks/energy-explorer';
import { isTri } from '@/mocks/energy-data';
import { ExplorerChart, curveColor, curveDash } from './charts';
import type { CellContext, ColumnDef } from '@tanstack/react-table';
import type { ExplorerDataRow } from '@/mocks/energy-explorer';

const PERIOD_KINDS = ['hour', '24h', '7d', '30d', '12m', 'custom'];
const REFRESH = ['off', '30s', '1m', '5m'];

function useExplorer(role: RoleId) {
  const { t } = useTranslation('energy');
  const ctx = useRoleCtx();
  const sites = ctx.perimeter;
  const [views, setViews] = useSlice('energyViews');
  const first = sites.find((s) => s.id === 'villa-hammamet') || sites[0];
  const [siteId, setSiteId] = useState(first?.id || '');
  const [equipment, setEquipment] = useState('all');
  const [measureIds, setMeasureIds] = useState<string[]>(DEFAULT_MEASURES);
  const [phases, setPhases] = useState<(number | string)[]>([1, 2]);
  const [kind, setKind] = useState('24h');
  const [offset, setOffset] = useState(0);
  const [custom, setCustom] = useState({ from: '2026-12-01', to: '2026-12-06' });
  const [step, setStep] = useState('auto');
  const [fn, setFn] = useState('default');
  const [compare, setCompare] = useState(false);
  const [refresh, setRefresh] = useState('1m');
  const [view, setView] = useState('chart');
  const [query, setQuery] = useState('');

  const tri = siteId ? isTri(siteId) : false;
  const period = useMemo(() => ({ kind, offset, ...custom }), [kind, offset, custom]);
  const phasesEff: (number | string)[] = tri ? phases : ['total'];
  const data = useMemo(() => (siteId ? explorerData({ siteId, measureIds, phases: phasesEff, period, step, fn, compare }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [siteId, measureIds, phases, tri, period, step, fn, compare]);
  const stats = selectionStats(measureIds, phasesEff, siteId);
  const site = sites.find((s) => s.id === siteId);

  const toggleMeasure = (id: string) => setMeasureIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : canAdd(id, cur, phasesEff, siteId) ? [...cur, id] : cur));
  const togglePhase = (p: number | 'total') => setPhases((cur) => {
    if (p === 'total') return [];
    const next = cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p].sort();
    return next;
  });
  const curveLabel = (c: { measureId: string; group: string; phase?: number | string | null }) => `${t(`explorer.measure.${c.measureId}`)} · ${t(`explorer.group.${c.group}`)}${typeof c.phase === 'number' ? ` · ${t('analysis.phase', { n: c.phase })}` : ''}`;
  const mine = views.filter((v) => v.owner === ctx.user.id);
  const loadView = (v: EnergyView) => {
    setSiteId(v.siteId); setMeasureIds(v.measureIds); setPhases(v.phases.filter((p) => p !== 'total')); setKind(v.period); setOffset(0);
    notify.success(t('explorer.viewLoaded', { name: v.name }));
  };
  const saveView = (name: string) => {
    setViews((l) => [...l, { id: `v${l.length + 1}-${Date.now() % 100000}`, name, siteId, measureIds, phases: phasesEff, period: kind === 'custom' ? '24h' : kind, owner: ctx.user.id }]);
    notify.success(t('explorer.viewSaved', { name }));
  };
  const copyLink = async () => {
    const u = new URL(window.location.href);
    u.searchParams.set('site', siteId); u.searchParams.set('periode', kind);
    try { await navigator.clipboard.writeText(u.toString()); } catch { /* clipboard may be unavailable */ }
    notify.success(t('explorer.linkCopied'));
  };
  const csv = () => ({
    columns: [{ label: t('explorer.csvTime'), key: 'stamp' }, ...(data?.curves || []).map((c) => ({ label: `${curveLabel(c)} (${c.unit})`, key: c.key }))],
    rows: data?.rows || [],
  });
  return { t, ctx, role, sites, site, siteId, setSiteId, equipment, setEquipment, measureIds, toggleMeasure, phases, togglePhase, tri, kind, setKind, offset, setOffset, custom, setCustom, step, setStep, fn, setFn, compare, setCompare, refresh, setRefresh, view, setView, query, setQuery, data, stats, curveLabel, mine, loadView, saveView, copyLink, csv, period };
}

/** everything the explorer screens read (state, setters, data) */
type Explorer = ReturnType<typeof useExplorer>;
/** a curve of the result, with its statistics */
type Curve = NonNullable<Explorer['data']>['curves'][number];

const limitHint = (ex: Explorer) => (ex.stats.units >= MAX_UNITS ? ex.t('explorer.limitUnits') : ex.t('explorer.limitCurves'));
const sinceOf = (lng: string) => (lng === 'fr' ? '11 h 35' : '11:35');
const fmtVal = (v: number | null | undefined, unit: string, lng: string) => (v === null || v === undefined ? '—' : `${fmtNum(v, unit === 'cos φ' ? 3 : 2, lng)} ${unit}`);

type SwatchProps = { i: number; curve: { phase?: number | string | null }; wide?: boolean };
function Swatch({ i, curve, wide = true }: SwatchProps) {
  const dash = curveDash(curve);
  return <svg width={wide ? 22 : 16} height="8" aria-hidden="true" className="flex-none"><line x1="0" y1="4" x2={wide ? 22 : 16} y2="4" stroke={curveColor(i)} strokeWidth="3" strokeDasharray={dash} /></svg>;
}

type StatCardProps = { c: Curve; i: number; lng: string; t: TFunction<'energy'>; label: string };
function StatCard({ c, i, lng, t, label }: StatCardProps) {
  return (
    <div className="glass p-4 flex flex-col gap-1 min-w-0">
      <div className="flex items-center gap-2 text-[13px] font-semibold"><Swatch i={i} curve={c} />{label}</div>
      <div className="text-[26px] leading-8 font-extrabold"><bdi>{fmtVal(c.stats.last, c.unit, lng)}</bdi></div>
      {c.stats.lastAt ? <div className="text-[11px] text-muted">{t('explorer.at', { when: c.stats.lastAt })}</div> : <div className="text-[11px] text-muted">{t('explorer.noValue')}</div>}
      <div className="flex flex-wrap gap-x-3 text-[11px] text-ink-2">
        <span>{t('explorer.min')} <strong><bdi>{fmtVal(c.stats.min, c.unit, lng)}</bdi></strong></span>
        <span>{t('explorer.max')} <strong><bdi>{fmtVal(c.stats.max, c.unit, lng)}</bdi></strong></span>
        <span>{t('explorer.avg')} <strong><bdi>{fmtVal(c.stats.avg, c.unit, lng)}</bdi></strong></span>
      </div>
      <div className="text-[11px] text-muted">{t('explorer.missingPct', { pct: fmtNum(c.stats.missingPct, 1, lng) })}</div>
      {c.stats.missingPct > 0 ? <Badge tone="yellow" className="self-start !text-[11px]">{t('explorer.missingBadge')}</Badge> : null}
    </div>
  );
}

function ResultTable({ ex, lng }: { ex: Explorer; lng: string }) {
  const { t, data } = ex;
  const columns = useMemo((): ColumnDef<ExplorerDataRow, unknown>[] => [
    { id: 'stamp', accessorFn: (r) => r.stamp, header: t('explorer.csvTime') },
    ...data!.curves.map((c) => ({ id: c.key, accessorFn: (r: ExplorerDataRow) => r[c.key], header: `${ex.curveLabel(c)} (${c.unit})`, cell: ({ getValue }: CellContext<ExplorerDataRow, unknown>) => { const v = getValue<number | null | undefined>(); return v === null || v === undefined ? null : <bdi>{fmtNum(v, c.unit === 'cos φ' ? 3 : 2, lng)}</bdi>; } })),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [data, lng]);
  return <DataTable columns={columns} data={data!.rows} getRowId={(r) => String(r.t)} pageSize={12} dense caption={t('explorer.tableTitle')} />;
}

type SaveViewModalProps = { open: boolean; onClose: () => void; onSave: (name: string) => void; t: TFunction<'energy'> };
function SaveViewModal({ open, onClose, onSave, t }: SaveViewModalProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { name: '' } });
  useEffect(() => { if (open) reset({ name: '' }); }, [open, reset]);
  return (
    <Modal open={open} onClose={onClose} title={t('explorer.saveTitle')} subtitle={t('explorer.saveSub')} size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>{t('explorer.cancel')}</Button><Button type="submit" form="save-view-form" write>{t('explorer.saveView')}</Button></>}>
      <form id="save-view-form" noValidate onSubmit={handleSubmit(({ name }) => { onSave(name.trim()); onClose(); })}>
        <TextField label={t('explorer.viewName')} required autoFocus error={errors.name?.message} {...register('name', { required: t('explorer.nameRequired'), validate: (v) => !!v.trim() || t('explorer.nameRequired') })} />
      </form>
    </Modal>
  );
}

// ───────────────────────── desktop ─────────────────────────
function Desktop({ ex }: { ex: Explorer }) {
  const { t, data, site } = ex;
  const { lng } = useLanguage();
  const [prefs, setPrefs] = useSlice('prefs');
  const [saveOpen, setSaveOpen] = useState(false);
  const [zoomKey, setZoomKey] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => { if (!prefs.expert) setPrefs({ ...prefs, expert: true }); }, [prefs, setPrefs]);

  const q = ex.query.trim().toLowerCase();
  const groups = EXPLORER_GROUPS.filter((g) => ex.equipment === 'all' || g.id === ex.equipment);
  const live = ex.refresh !== 'off' && ex.offset === 0;
  const win = windowOf(ex.period);
  const rangeText = ex.kind === 'custom' ? `${ex.custom.from} → ${ex.custom.to}` : `${fmtStamp(win.start)} → ${fmtStamp(win.end)}`;
  const nonDefaultSite = ex.sites.map((s) => ({ value: s.id, label: `${s.name} · ${s.city} · ${s.phase === 'Triphasé' ? t('explorer.tri') : t('explorer.mono')}` }));

  return (
    <>
      <PageHeader title={<>{t('explorer.title')} <span className="align-middle text-[12px] font-extrabold text-violet bg-brand-soft rounded-[10px] px-2 py-0.5">{t('explorer.beta')}</span></>} sub={t('explorer.lead')}
        actions={<a href="#feedback" onClick={(e) => { e.preventDefault(); notify.info(t('explorer.feedbackToast')); }} className="text-[13px] font-semibold underline">{t('explorer.feedback')}</a>} />
      <div className="flex flex-wrap gap-5 items-start">
        <Card as="aside" aria-label={t('explorer.build')} className="flex-[0_0_372px] max-w-full flex flex-col gap-4">
          <h2 className="m-0 text-[17px] font-bold">{t('explorer.build')}</h2>
          <section aria-labelledby="ex-s1" className="flex flex-col gap-3">
            <h3 id="ex-s1" className="m-0 flex items-center gap-2 text-[14px] font-bold"><Step n={1} />{t('explorer.source')}</h3>
            <label className="flex flex-col gap-1 text-[12px] font-semibold text-muted">{t('explorer.site')}
              <select className="field !text-[14px] !text-ink font-normal" value={ex.siteId} onChange={(e) => ex.setSiteId(e.target.value)}>{nonDefaultSite.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-semibold text-muted">{t('explorer.equipment')}
              <select className="field !text-[14px] !text-ink font-normal" value={ex.equipment} onChange={(e) => ex.setEquipment(e.target.value)}>
                <option value="all">{t('explorer.allEquipment')}</option>{EXPLORER_GROUPS.map((g) => <option key={g.id} value={g.id}>{t(`explorer.group.${g.id}`)}</option>)}
              </select>
            </label>
          </section>
          <hr className="m-0 border-line" />
          <section aria-labelledby="ex-s2" className="flex flex-col gap-2">
            <h3 id="ex-s2" className="m-0 flex items-center gap-2 text-[14px] font-bold"><Step n={2} />{t('explorer.measures')}</h3>
            <div className="text-[11px] text-muted" aria-live="polite">{t('explorer.limits', { curves: ex.stats.curves, maxCurves: MAX_CURVES, units: ex.stats.units, maxUnits: MAX_UNITS })}</div>
            <label className="relative block"><span className="sr-only">{t('explorer.searchMeasure')}</span>
              <input type="search" value={ex.query} onChange={(e) => ex.setQuery(e.target.value)} placeholder={t('explorer.searchMeasure')} className="field !text-[13px]" />
            </label>
            {groups.map((g) => {
              const list = g.measures.filter((m) => !q || t(`explorer.measure.${m.id}`).toLowerCase().includes(q));
              if (!list.length) return null;
              return (
                <fieldset key={g.id} className="m-0 p-0 border-0 flex flex-col">
                  <legend className="text-[11px] font-extrabold tracking-wide text-muted uppercase py-1.5">{t(`explorer.groupHead.${g.id}`)}</legend>
                  {list.map((m) => {
                    const on = ex.measureIds.includes(m.id);
                    const blocked = !on && !canAdd(m.id, ex.measureIds, ex.tri ? ex.phases : ['total'], ex.siteId);
                    return (
                      <label key={m.id} className={cx('flex items-center gap-3 min-h-[42px] text-[14px]', blocked ? 'text-muted cursor-not-allowed' : 'cursor-pointer')} title={blocked ? limitHint(ex) : undefined}>
                        <input type="checkbox" className="w-[18px] h-[18px] accent-[#3f65ae]" checked={on} disabled={blocked} onChange={() => ex.toggleMeasure(m.id)} />
                        <span className="flex-1">{t(`explorer.measure.${m.id}`)}</span>
                        <span className="text-[11px] font-bold text-muted"><bdi>{m.unit}</bdi></span>
                      </label>
                    );
                  })}
                </fieldset>
              );
            })}
          </section>
          <hr className="m-0 border-line" />
          <section aria-labelledby="ex-s3" className="flex flex-col gap-2">
            <h3 id="ex-s3" className="m-0 flex items-center gap-2 text-[14px] font-bold"><Step n={3} />{t('explorer.phase')}</h3>
            <div role="group" aria-label={t('explorer.phase')} className="flex flex-wrap gap-2">
              <PhaseBtn on={!ex.tri || ex.phases.length === 0} onClick={() => ex.togglePhase('total')}>{t('sa.total')}</PhaseBtn>
              {[1, 2, 3].map((p) => <PhaseBtn key={p} on={ex.tri && ex.phases.includes(p)} disabled={!ex.tri} onClick={() => ex.togglePhase(p)}>{ex.tri && ex.phases.includes(p) ? '✓ ' : ''}{t('analysis.phase', { n: p })}</PhaseBtn>)}
            </div>
            {!ex.tri ? <div className="text-[11px] text-muted">{t('explorer.monoNote')}</div> : null}
          </section>
          <hr className="m-0 border-line" />
          <section aria-labelledby="ex-s4" className="flex flex-col gap-2">
            <h3 id="ex-s4" className="m-0 flex items-center gap-2 text-[14px] font-bold"><Step n={4} />{t('explorer.aggregation')}</h3>
            <div className="flex gap-2.5">
              <label className="flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted">{t('explorer.stepLabel')}
                <select className="field !text-[14px] !text-ink font-normal" value={ex.step} onChange={(e) => ex.setStep(e.target.value)}>
                  <option value="auto">{t('explorer.auto')}</option>{Object.keys(STEPS).map((s) => <option key={s} value={s}>{t(`explorer.step_${s}`)}</option>)}
                </select></label>
              <label className="flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted">{t('explorer.function')}
                <select className="field !text-[14px] !text-ink font-normal" value={ex.fn} onChange={(e) => ex.setFn(e.target.value)}>{FUNCTIONS.map((f) => <option key={f} value={f}>{t(`explorer.fn_${f}`)}</option>)}</select></label>
            </div>
            {data && ex.step !== 'auto' && data.step !== STEPS[ex.step] ? <div className="text-[11px] text-muted">{t('explorer.stepAdjusted', { step: t(`explorer.step_${Object.keys(STEPS).find((k) => STEPS[k] === data.step)}`) })}</div> : null}
          </section>
          <hr className="m-0 border-line" />
          <section aria-labelledby="ex-s5" className="flex flex-col gap-2">
            <h3 id="ex-s5" className="m-0 flex items-center gap-2 text-[14px] font-bold"><Step n={5} />{t('explorer.period')}</h3>
            <div role="group" aria-label={t('explorer.period')} className="flex flex-wrap gap-2">
              {PERIOD_KINDS.map((k) => <PhaseBtn key={k} on={ex.kind === k} onClick={() => { ex.setKind(k); ex.setOffset(0); }}>{t(`explorer.kind_${k}`)}</PhaseBtn>)}
            </div>
            {ex.kind === 'custom' ? (
              <div className="flex gap-2">
                {(['from', 'to'] satisfies ('from' | 'to')[]).map((k) => (
                  <label key={k} className="flex-1 flex flex-col gap-1 text-[12px] font-semibold text-muted">{t(`sa.${k}`)}
                    <input type="date" className="field" value={ex.custom[k]} max="2026-12-07" onChange={(e) => { const c = { ...ex.custom, [k]: e.target.value }; if (c.from <= c.to) ex.setCustom(c); }} /></label>
                ))}
              </div>
            ) : null}
            <div className="flex items-center gap-2 text-[11px] text-muted">
              <button type="button" aria-label={t('explorer.prev')} onClick={() => ex.setOffset(ex.offset + 1)} disabled={ex.kind === 'custom'} className="w-11 h-11 rounded-xl border border-line bg-white text-[16px] disabled:opacity-40"><span className="rtl-flip inline-block" aria-hidden="true">‹</span></button>
              <span className="flex-1 text-center"><bdi>{rangeText}</bdi></span>
              <button type="button" aria-label={t('explorer.next')} onClick={() => ex.setOffset(Math.max(0, ex.offset - 1))} disabled={ex.offset === 0 || ex.kind === 'custom'} className="w-11 h-11 rounded-xl border border-line bg-white text-[16px] disabled:opacity-40"><span className="rtl-flip inline-block" aria-hidden="true">›</span></button>
            </div>
          </section>
        </Card>

        <div className="flex-[1_1_620px] min-w-0 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Segmented label={t('explorer.display')} value={ex.view} onChange={ex.setView} options={[{ value: 'chart', label: t('explorer.chart') }, { value: 'table', label: t('explorer.table') }]} />
            <button type="button" aria-pressed={ex.compare} onClick={() => ex.setCompare(!ex.compare)} className={cx('btn btn-secondary', ex.compare && '!border-brand !bg-brand-soft')}>⇄ {t('explorer.compare')}</button>
            <label className="flex items-center gap-2 text-[12px] text-muted font-semibold">{t('explorer.refresh')}
              <select className="field !h-11 !w-auto !px-3 !text-[13px] !text-ink font-bold" value={ex.refresh} onChange={(e) => ex.setRefresh(e.target.value)}>{REFRESH.map((r) => <option key={r} value={r}>{t(`explorer.refresh_${r}`)}</option>)}</select>
            </label>
            <span className={cx('flex items-center gap-1.5 text-[12px] font-bold', live ? 'text-ok' : 'text-muted')}><span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />{live ? t('explorer.live') : t('explorer.paused')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <DropMenu label={t('explorer.myViews')} triggerClassName="btn btn-secondary" anchor="bottom start" width={300}
              trigger={<>{t('explorer.myViews')} <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-brand-soft text-brand text-[11px] font-bold px-1">{ex.mine.length}</span> <span aria-hidden="true">▾</span></>}
              items={ex.mine.length ? ex.mine.map((v) => ({ label: v.name, onClick: () => ex.loadView(v) })) : [{ label: t('explorer.noViews'), disabled: true }]} />
            <Button variant="secondary" onClick={ex.copyLink}>{t('explorer.copyLink')}</Button>
            <ExportMenu filename={`explorateur-${ex.siteId}`} formats={['xlsx', 'csv']} entity={t('explorer.title')} excelHint={t('export.excelHint')} getCsv={ex.csv} />
            <Button write onClick={() => setSaveOpen(true)}>{t('explorer.saveView')}</Button>
          </div>

          {!data || !data.curves.length ? (
            <Card><EmptyState icon="data" title={t('explorer.pickTitle')}>{t('explorer.pickText')}</EmptyState></Card>
          ) : (
            <>
              <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
                {data.curves.map((c, i) => <StatCard key={c.key} c={c} i={i} lng={lng} t={t} label={ex.curveLabel(c)} />)}
              </div>
              <Card>
                <div className="flex flex-wrap items-start gap-2">
                  <ul className="m-0 p-0 list-none flex flex-wrap gap-2 flex-1 min-w-0">
                    {data.curves.map((c, i) => (
                      <li key={c.key} className="inline-flex items-center gap-2 px-3 min-h-[36px] rounded-xl border border-line bg-white text-[12px]"><Swatch i={i} curve={c} wide={false} />{ex.curveLabel(c)} <bdi>( {c.unit} )</bdi></li>
                    ))}
                  </ul>
                  {ex.view === 'chart' ? <button type="button" disabled={!zoomed} onClick={() => { setZoomKey((k) => k + 1); setZoomed(false); }} className="min-h-[36px] px-3 rounded-xl border border-line text-[12px] text-muted disabled:opacity-60">{t('explorer.resetZoom')}</button> : null}
                </div>
                {ex.compare ? <p className="m-0 mt-2 text-[11px] text-muted">{t('explorer.compareNote')}</p> : null}
                <div className="mt-3">
                  {ex.view === 'chart' ? (
                    <ExplorerChart key={`${zoomKey}-${data.rows.length}-${data.curves.map((c) => c.key).join()}-${ex.compare}`} data={data.rows} curves={data.curves.map((c) => ({ ...c, label: ex.curveLabel(c) }))} missingFromIndex={data.missingFromIndex} compare={ex.compare} height={330} lng={lng}
                      ariaLabel={data.missingFromIndex !== null ? t('explorer.chartAriaMissing', { span: t(`explorer.span.${ex.kind}`), time: sinceOf(lng) }) : t('explorer.chartAriaOk', { span: t(`explorer.span.${ex.kind}`) })} onZoomChange={setZoomed} />
                  ) : <ResultTable ex={ex} lng={lng} />}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
      <SaveViewModal open={saveOpen} onClose={() => setSaveOpen(false)} onSave={ex.saveView} t={t} />
    </>
  );
}

const Step = ({ n }: { n: number }) => <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-brand text-white text-[12px] font-extrabold" aria-hidden="true">{n}</span>;
type PhaseBtnProps = { on: boolean; onClick: () => void; disabled?: boolean; children?: ReactNode };
function PhaseBtn({ on, onClick, disabled, children }: PhaseBtnProps) {
  return <button type="button" aria-pressed={on} disabled={disabled} onClick={onClick} className={cx('min-h-[38px] px-3.5 rounded-pill text-[13px] font-semibold border disabled:opacity-45 disabled:cursor-not-allowed', on ? 'bg-brand-soft text-brand border-brand' : 'bg-white text-ink-2 border-line')}>{children}</button>;
}

// ───────────────────────── phone (technicien) ─────────────────────────
function Phone({ ex }: { ex: Explorer }) {
  const { t, data, site, ctx } = ex;
  const { lng } = useLanguage();
  const [vue, setVue] = useQueryParam('vue');
  const open = vue !== 'resultat';
  const [saveOpen, setSaveOpen] = useState(false);
  const curves = data?.curves || [];
  const sub = `${site?.name || ''} · ${t(`explorer.kind_${ex.kind}`)} · ${t('explorer.curves', { count: curves.length })}`;
  const measureLabel = (m: { id: string; group: string }) => `${t(`explorer.measure.${m.id}`)} · ${t(`explorer.group.${m.group}`)}`;
  const all = Object.values(MEASURES);

  return (
    <>
      <header className="flex items-center justify-between px-4 py-3.5 text-white" style={{ background: 'linear-gradient(180deg,#15264a,#1b2f5c)' }}>
        <h1 className="m-0 text-[20px] font-extrabold flex items-center gap-2">{t('explorer.titleShort')} <span className="text-[10px] font-extrabold tracking-wider bg-white/20 rounded-lg px-1.5 py-0.5">{t('explorer.beta')}</span></h1>
        <span className="w-10 h-10 rounded-full bg-[#c89b3c] text-white font-extrabold flex items-center justify-center" aria-label={ctx.user.name}>{ctx.user.initials}</span>
      </header>
      <div className="px-3.5 pt-3.5 flex flex-col gap-3">
        <div className="flex gap-2.5">
          <button type="button" onClick={() => setVue('')} className="flex-1 min-h-[48px] rounded-[16px] glass font-bold text-[15px]">⚙ {t('explorer.settings')}</button>
          <button type="button" onClick={() => ex.setView(ex.view === 'chart' ? 'table' : 'chart')} aria-pressed={ex.view === 'table'} className="min-h-[48px] px-5 rounded-[16px] glass font-bold text-[14px]">{ex.view === 'chart' ? t('explorer.table') : t('explorer.chart')}</button>
        </div>
        <p className="m-0 text-[12px] text-th">{sub}</p>
        {!data || !curves.length ? <Card><EmptyState icon="data" title={t('explorer.pickTitle')}>{t('explorer.pickText')}</EmptyState></Card> : (
          <>
            <div className="flex gap-2.5 overflow-x-auto snap-x -mx-3.5 px-3.5 pb-1" tabIndex={0} aria-label={t('explorer.cards')}>
              {curves.map((c, i) => (
                <div key={c.key} className="glass p-3.5 min-w-[200px] snap-start flex-none">
                  <div className="flex items-center gap-1.5 text-[12px] font-bold"><Swatch i={i} curve={c} wide={false} />{ex.curveLabel(c)}</div>
                  <div className="text-[22px] font-extrabold"><bdi>{fmtVal(c.stats.last, c.unit, lng)}</bdi></div>
                  <div className="text-[11px] text-muted">{c.stats.lastAt ? t('explorer.at', { when: c.stats.lastAt }) : t('explorer.noValue')}</div>
                  {c.stats.missingPct > 0 ? <Badge tone="yellow" className="mt-1 !text-[11px]">{t('explorer.missingBadge')}</Badge> : null}
                </div>
              ))}
            </div>
            <Card padded={false} className="p-2.5">
              {ex.view === 'chart'
                ? <ExplorerChart key={`${data.rows.length}-${curves.map((c) => c.key).join()}`} data={data.rows} curves={curves.map((c) => ({ ...c, label: ex.curveLabel(c) }))} missingFromIndex={data.missingFromIndex} compare={false} height={260} lng={lng} compact ariaLabel={data.missingFromIndex !== null ? t('explorer.chartAriaShort', { span: t(`explorer.span.${ex.kind}`), time: sinceOf(lng) }) : t('explorer.chartAriaOk', { span: t(`explorer.span.${ex.kind}`) })} />
                : <ResultTable ex={ex} lng={lng} />}
            </Card>
            <div className="flex flex-wrap gap-2.5">
              <ExportMenu filename={`explorateur-${ex.siteId}`} formats={['xlsx', 'csv']} entity={t('explorer.title')} excelHint={t('export.excelHint')} getCsv={ex.csv} />
              <Button variant="secondary" className="min-h-touch" onClick={ex.copyLink}>{t('explorer.copyLink')}</Button>
              <Button className="min-h-touch" write onClick={() => setSaveOpen(true)}>{t('explorer.saveView')}</Button>
            </div>
          </>
        )}
      </div>

      <Dialog open={open} onClose={() => setVue('resultat')} className="relative z-[70]">
        <DialogBackdrop className="fixed inset-0 bg-[rgba(13,24,50,.45)]" />
        <div className="fixed inset-x-0 bottom-0 mx-auto max-w-phone">
          <DialogPanel className="bg-[#f6f8fc] rounded-t-[28px] shadow-pop max-h-[88vh] flex flex-col">
            <div className="mx-auto mt-2 w-10 h-1 rounded-full bg-[#cfd7e6]" aria-hidden="true" />
            <div className="flex items-center justify-between px-[18px] pt-3">
              <DialogTitle as="h2" className="m-0 text-[18px] font-bold">{t('explorer.build')}</DialogTitle>
              <button type="button" onClick={() => setVue('resultat')} aria-label={t('explorer.close')} className="w-11 h-11 rounded-[14px] border border-line bg-white text-[18px]">×</button>
            </div>
            <div className="px-[18px] py-3 overflow-y-auto flex flex-col gap-4">
              <section className="flex flex-col gap-2">
                <h3 className="m-0 flex items-center gap-2 text-[15px] font-bold"><Step n={1} />{t('explorer.source')}</h3>
                <select aria-label={t('explorer.site')} className="field" value={ex.siteId} onChange={(e) => ex.setSiteId(e.target.value)}>
                  {ex.sites.map((s) => <option key={s.id} value={s.id}>{s.name} · {s.phase === 'Triphasé' ? t('explorer.triShort') : t('explorer.monoShort')}</option>)}
                </select>
                <p className="m-0 text-[12px] text-th">{t('explorer.onlyAssigned', { org: ctx.org?.name || '' })}</p>
              </section>
              <section className="flex flex-col gap-1">
                <h3 className="m-0 flex items-center gap-2 text-[15px] font-bold"><Step n={2} />{t('explorer.measures')} <span className="text-[12px] text-th font-normal">{t('explorer.countOf', { n: ex.measureIds.length, max: MAX_CURVES })}</span></h3>
                {all.map((m) => {
                  const on = ex.measureIds.includes(m.id);
                  const blocked = !on && !canAdd(m.id, ex.measureIds, ['total'], ex.siteId);
                  return (
                    <label key={m.id} title={blocked ? limitHint(ex) : undefined} className={cx('flex items-center gap-3 min-h-[48px] text-[15px]', blocked && 'text-muted')}>
                      <input type="checkbox" className="w-[22px] h-[22px] accent-[#3f65ae]" checked={on} disabled={blocked} onChange={() => ex.toggleMeasure(m.id)} />
                      <span className="flex-1">{measureLabel(m)}</span><span className="text-[12px] font-bold text-th"><bdi>{m.unit}</bdi></span>
                    </label>
                  );
                })}
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="m-0 flex items-center gap-2 text-[15px] font-bold"><Step n={3} />{t('explorer.period')}</h3>
                <div role="group" aria-label={t('explorer.period')} className="flex flex-wrap gap-2">
                  {['hour', '24h', '7d'].map((k) => <button key={k} type="button" aria-pressed={ex.kind === k} onClick={() => ex.setKind(k)} className={cx('min-h-[44px] px-4 rounded-pill border text-[14px] font-semibold', ex.kind === k ? 'bg-brand-soft text-brand border-brand' : 'bg-white border-line')}>{t(`explorer.kind_${k}`)}</button>)}
                </div>
              </section>
            </div>
            <div className="px-[18px] pb-5 pt-2"><button type="button" onClick={() => setVue('resultat')} className="w-full min-h-[52px] rounded-[16px] bg-brand text-white font-bold text-[15px]">{t('explorer.showResult')}</button></div>
          </DialogPanel>
        </div>
      </Dialog>
      <SaveViewModal open={saveOpen} onClose={() => setSaveOpen(false)} onSave={ex.saveView} t={t} />
    </>
  );
}

export default function DataExplorer({ role }: { role: RoleId }) {
  const ex = useExplorer(role);
  const { t } = ex;
  const [etat, setEtat] = useQueryParam('etat');
  if (etat === 'chargement') return <div aria-busy="true" className="flex flex-col gap-4 p-4"><Skeleton className="h-[120px]" label={t('states.loading')} /><Skeleton className="h-[320px]" /></div>;
  if (etat === 'erreur') return <div className="p-4"><Notice tone="danger" title={t('states.errorTitle')} action={<Button variant="secondary" size="sm" onClick={() => setEtat('')}>{t('states.retry')}</Button>}>{t('states.errorText')}</Notice></div>;
  if (etat === 'vide' || !ex.sites.length) return <Card><EmptyState icon="data" title={t('explorer.noSiteTitle')}>{t('explorer.noSiteText')}</EmptyState></Card>;
  return role === 'technicien' ? <Phone ex={ex} /> : <Desktop ex={ex} />;
}
