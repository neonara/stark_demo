'use client';
// « Mon énergie » of the client (phone, dark glass): 3 steps — what to see → which period → (phase) then chart + 4 tiles.
// Missing data is never zero: a missing day has no bar (hatched placeholder), estimated days are dashed.
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import type { Measure } from '@/types/common';
import type { EnergyMetric, PhaseFilter } from '@/types/energy';
import { Button, Card, EmptyState, Notice, Skeleton, cx } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { fmtNum } from '@/lib/format';
import { TODAY, ddmm, deltas, qualityFor, seriesFor } from '@/mocks/energy-data';
import { StepBadge } from './shared';
import { DEFAULT_WEEK, canGoNext, periodContaining, rate, stepOfPeriod, stepPeriod, totalsOf } from './model';

/** what the client may look at: one metric, the balance, the bill or the data quality */
type ClientAction = EnergyMetric | 'bilan' | 'bill' | 'quality';
/** one stack of a bar: segment values (null = missing) and colours */
type BarStack = { v: Measure; color: string }[];
/** one bar of the client chart */
type ClientBar = { label?: string; missing?: boolean; estimated?: boolean; none?: boolean; left: BarStack | null; right?: BarStack | null; title: string };

const C: Record<ClientAction, string> = { production: '#6f93dc', consumption: '#f6c344', selfConsumption: '#2fb985', injection: '#9b84e0', stegSupplement: '#e0646d', bill: '#ffe39a', quality: '#c8d3ea', bilan: '#ffffff' };
const ACTIONS: ClientAction[] = ['production', 'consumption', 'selfConsumption', 'injection', 'stegSupplement', 'bilan', 'bill', 'quality'];
const KINDS = ['day', 'week', 'month', 'year', 'custom'];
const GLASS = 'glass-dark !p-3.5 flex flex-col gap-2.5';

export default function ClientEnergy() {
  const { t } = useTranslation('energy');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const [etat, setEtat] = useQueryParam('etat');
  const site = ctx.perimeter[0];
  const [action, setAction] = useState<ClientAction>('bilan');
  const [period, setPeriod] = useState(DEFAULT_WEEK);
  const [phase, setPhase] = useState<PhaseFilter>('all');
  const [custom, setCustom] = useState({ from: '2026-12-01', to: '2026-12-06' });
  const siteIds = useMemo(() => (site ? [site.id] : []), [site]);
  const step = stepOfPeriod(period.kind);
  const tri = site?.phase === 'Triphasé';

  const rows = useMemo(() => seriesFor({ siteIds, period, step, phase, profile: 'client' }), [siteIds, period, step, phase]);
  const qRows = useMemo(() => qualityFor({ siteIds, period, step, phase }), [siteIds, period, step, phase]);
  const { totals } = useMemo(() => totalsOf(rows), [rows]);
  const dl = useMemo(() => deltas({ siteIds, period, phase, profile: 'client' }), [siteIds, period, phase]);

  const pickKind = (k: string) => {
    if (k === 'custom') { setPeriod({ kind: 'custom', ...custom }); return; }
    setPeriod(periodContaining(k, period.kind === 'week' && k === 'day' ? TODAY : period.to > TODAY ? TODAY : period.to));
  };
  const label = () => {
    const f = (d: string) => `${ddmm(d)}`;
    if (period.kind === 'week' || period.kind === 'custom') return `${f(period.from)} – ${ddmm(period.to)}/${period.to.slice(0, 4)}`;
    if (period.kind === 'day') return `${ddmm(period.from)}/${period.from.slice(0, 4)}`;
    if (period.kind === 'month') return t(`period.month${period.from.slice(5, 7)}`, { year: period.from.slice(0, 4) });
    return period.from.slice(0, 4);
  };
  const prevKey = period.kind === 'custom' ? 'period' : period.kind;
  const estimated = rows.filter((r) => r.estimated && !r.noData).map((r) => r.label);

  // bars: [{ label, left: [{v,color}], right?: [...] , missing, estimated, title }]
  const fmt = (v: Measure | undefined) => (v === null || v === undefined ? t('chart.missingShort') : `${fmtNum(v, step === 'month' ? 0 : 1, lng)} kWh`);
  const bars = useMemo((): ClientBar[] => {
    if (action === 'quality') return qRows.map((r) => ({ label: r.shortLabel, missing: r.missing, estimated: r.estimated, none: r.noData, left: r.quality === null ? null : [{ v: r.quality, color: C.quality }], title: `${r.label} · ${r.quality === null ? t('chart.missingShort') : `${fmtNum(r.quality, 0, lng)} %`}${r.estimated ? ` · ${t('client.estimated')}` : ''}` }));
    return rows.map((r) => {
      const none = r.noData; const miss = r.missing;
      let left: BarStack | null = null; let right: BarStack | null = null;
      if (!none && !miss) {
        if (action === 'bilan') {
          left = [{ v: r.selfConsumption, color: C.selfConsumption }, { v: r.injection, color: C.injection }];
          right = [{ v: r.selfConsumption, color: C.selfConsumption }, { v: r.stegSupplement, color: C.stegSupplement }];
        } else if (action !== 'bill' && r[action] !== null && r[action] !== undefined) left = [{ v: r[action], color: C[action] }];
      }
      return { label: r.shortLabel, missing: miss, estimated: r.estimated, none, left, right, title: miss ? `${r.label} · ${t('chart.missingShort')}` : `${r.label} · ${t('client.produced')} ${fmt(r.production)} · ${t('client.consumed')} ${fmt(r.consumption)}${r.estimated ? ` · ${t('client.estimated')}` : ''}` };
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, qRows, action, lng, step]);
  const stackSum = (s: { v: Measure }[] | null | undefined) => (s ? s.reduce((a, x) => a + (x.v ?? 0), 0) : 0);
  const max = Math.max(1, ...bars.map((b) => Math.max(stackSum(b.left), stackSum(b.right))));
  const dense = bars.length > 12;

  const legend: ClientAction[] = action === 'bilan' ? ['selfConsumption', 'injection', 'stegSupplement'] : action === 'bill' ? [] : [action];
  const tile = (key: EnergyMetric, labelKey: string, extra?: ReactNode) => (
    <div className="glass-dark !rounded-[20px] p-3.5 min-h-[104px]" style={{ borderTop: `3px solid ${C[key]}` }}>
      <div className="text-[13px] text-white/85">{t(labelKey)}</div>
      <div className="text-[26px] leading-8 font-extrabold"><bdi>{totals[key] === null || totals[key] === undefined ? '—' : fmtNum(totals[key], 1, lng)}{totals[key] === null ? null : <span className="text-[14px] font-bold text-white/80"> kWh</span>}</bdi></div>
      {dl[key] !== null && dl[key] !== undefined ? <div className="text-[12px] text-white/80"><bdi>{dl[key] >= 0 ? '▲' : '▼'} {fmtNum(Math.abs(dl[key]) * 100, 1, lng)} %</bdi>{key === 'production' ? ` ${t(`client.vs_${prevKey}`)}` : ''}</div> : null}
      {extra ? <div className="text-[12px] font-bold text-sun mt-0.5">{extra}</div> : null}
    </div>
  );

  const chartCard = () => {
    if (action === 'bill') {
      return <Notice tone="muted" className="!bg-white/10 !text-white" title={t('client.billTitle')} action={<Button variant="secondary" size="sm" href="/v2/client/facture" className="min-h-touch">{t('client.billOpen')}</Button>}>{t('client.billText')}</Notice>;
    }
    if (rows.every((r) => r.noData || r.missing) && action !== 'quality') return <EmptyState tone="dark" icon="data" title={t('states.noMeasureTitle')}>{t('states.noMeasureText')}</EmptyState>;
    return (
      <div role="img" aria-label={t('client.chartAria', { range: label() })}>
        <div className="flex items-end gap-2 h-[190px] border-b border-white/25" style={{ gap: dense ? 3 : 8 }}>
          {bars.map((b, i) => (
            <div key={i} title={b.title} className="flex-1 min-w-0 h-full flex items-end justify-center gap-[3px]">
              {b.missing || b.none || !b.left ? (
                <div className="w-full h-full rounded-md" style={b.none ? undefined : { background: 'repeating-linear-gradient(45deg,rgba(255,255,255,.28) 0 2px,transparent 2px 6px)', outline: b.estimated ? '2px dashed #ffe39a' : undefined }} aria-label={b.none ? undefined : t('chart.missingShort')} />
              ) : (
                [b.left, b.right].filter((x): x is BarStack => Boolean(x)).map((stack, k) => (
                  <div key={k} className="flex flex-col-reverse rounded-t-[5px] overflow-hidden justify-start" style={{ width: b.right ? '42%' : '60%', height: `${(stackSum(stack) / max) * 100}%`, outline: b.estimated ? '2px dashed #ffe39a' : undefined, outlineOffset: b.estimated ? 1 : undefined }}>
                    {stack.map((s, j) => <div key={j} style={{ height: `${((s.v ?? 0) / stackSum(stack)) * 100}%`, background: s.color, opacity: action === 'bilan' && k === 1 && j === 0 ? 0.85 : 1 }} />)}
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
        <div className="flex mt-2 text-[11px] text-white/80" style={{ gap: dense ? 3 : 8 }}>
          {bars.map((b, i) => <span key={i} className="flex-1 min-w-0 text-center"><bdi>{dense && i % Math.ceil(bars.length / 8) !== 0 ? '' : b.label}</bdi></span>)}
        </div>
      </div>
    );
  };

  if (etat === 'chargement') return <div aria-busy="true" className="flex flex-col gap-3.5"><Skeleton tone="dark" className="h-[150px]" label={t('states.loading')} /><Skeleton tone="dark" className="h-[330px]" /></div>;
  if (etat === 'erreur') return <Notice tone="danger" title={t('states.errorTitle')} action={<Button variant="secondary" size="sm" onClick={() => setEtat('')}>{t('states.retry')}</Button>}>{t('states.errorText')}</Notice>;
  if (etat === 'vide' || !site) return <Card tone="dark"><EmptyState tone="dark" icon="zap" title={t('client.emptyTitle')}>{t('client.emptyText')}</EmptyState></Card>;

  return (
    <>
      <div className="px-1 pt-2">
        <div className="text-[13px] text-white/80">{site.name} · {site.kwc} kWc</div>
        <h1 className="m-0 mt-0.5 text-[28px] leading-9 font-extrabold [text-shadow:0_2px_12px_rgba(0,0,0,.35)]">{t('client.title')}</h1>
      </div>

      <section className={GLASS} aria-labelledby="ce-1">
        <h2 id="ce-1" className="m-0 flex items-center gap-2.5 text-[14px] font-bold"><StepBadge n={1} tone="dark" />{t('client.step1')}</h2>
        <div role="group" aria-label={t('client.step1')} className="flex gap-2 overflow-x-auto pb-0.5">
          {ACTIONS.map((a) => {
            const on = action === a;
            return (
              <button key={a} type="button" aria-pressed={on} onClick={() => setAction(a)}
                className={cx('flex-none flex items-center gap-1.5 h-11 px-3.5 rounded-field text-[13px] whitespace-nowrap', on ? 'bg-white text-navy-2 font-bold' : 'bg-white/[.08] text-white border border-white/[.22]')}>
                <span className="w-2 h-2 rounded-full" style={{ background: C[a] }} aria-hidden="true" />{t(`client.action_${a}`)}
              </button>
            );
          })}
        </div>
        <p className="m-0 text-[12px] leading-[18px] text-white/80">{t(`client.hint_${action}`)}</p>
      </section>

      <section className={GLASS} aria-labelledby="ce-2">
        <h2 id="ce-2" className="m-0 flex items-center gap-2.5 text-[14px] font-bold"><StepBadge n={2} tone="dark" />{t('client.step2')}</h2>
        <div role="group" aria-label={t('client.step2')} className="flex bg-black/20 rounded-field p-1 text-[12px] font-semibold">
          {KINDS.map((k) => (
            <button key={k} type="button" aria-pressed={period.kind === k} onClick={() => pickKind(k)}
              className={cx('flex-1 min-h-[44px] rounded-[10px] text-center', period.kind === k ? 'bg-white text-navy-2' : 'text-white')}>{t(`client.kind_${k}`)}</button>
          ))}
        </div>
        {period.kind === 'custom' ? (
          <div className="flex gap-2">
            {(['from', 'to'] satisfies ('from' | 'to')[]).map((k) => (
              <label key={k} className="flex-1 flex flex-col gap-1 text-[12px] font-semibold">{t(`client.${k}`)}
                <input type="date" value={custom[k]} max={TODAY} min={k === 'to' ? custom.from : undefined} className="h-11 rounded-field px-3 bg-white/10 border border-white/25 text-white [color-scheme:dark]"
                  onChange={(e) => { const c = { ...custom, [k]: e.target.value }; setCustom(c); if (c.from && c.to && c.from <= c.to) setPeriod({ kind: 'custom', ...c }); }} />
              </label>
            ))}
          </div>
        ) : null}
        {tri ? (
          <div role="group" aria-label={t('client.step3')} className="flex items-center gap-2.5 flex-wrap text-[12px] text-white/80">
            <StepBadge n={3} tone="dark" soft />
            {(['all', 1, 2, 3] satisfies PhaseFilter[]).map((p) => (
              <button key={p} type="button" aria-pressed={phase === p} onClick={() => setPhase(p)} className={cx('min-h-[44px] px-3 rounded-pill border text-[13px] font-semibold', phase === p ? 'bg-white text-navy-2 border-white' : 'border-white/25 text-white')}>{p === 'all' ? t('sa.total') : t('analysis.phase', { n: p })}</button>
            ))}
          </div>
        ) : (
          <div className="flex gap-2.5 items-center text-[12px] text-white/75"><StepBadge n={3} tone="dark" soft />{t('client.mono')}</div>
        )}
      </section>

      <section className="glass-dark !p-4 flex flex-col gap-3" aria-label={t('client.chartTitle')}>
        <div className="flex justify-between items-center text-[13px]">
          <button type="button" aria-label={t(`client.prev_${period.kind === 'custom' ? 'custom' : period.kind}`)} onClick={() => setPeriod(stepPeriod(period, -1))} className="w-11 h-11 rounded-xl border border-white/25 text-[16px]"><span className="rtl-flip inline-block" aria-hidden="true">‹</span></button>
          <strong><bdi>{label()}</bdi></strong>
          <button type="button" aria-label={t(`client.next_${period.kind === 'custom' ? 'custom' : period.kind}`)} disabled={!canGoNext(period)} onClick={() => setPeriod(stepPeriod(period, 1))} className="w-11 h-11 rounded-xl border border-white/25 text-[16px] disabled:opacity-40"><span className="rtl-flip inline-block" aria-hidden="true">›</span></button>
        </div>
        {legend.length ? (
          <ul className="m-0 p-0 list-none flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-white/85">
            {legend.map((k) => <li key={k} className="flex items-center gap-1.5"><span className="w-[9px] h-[9px] rounded-[3px]" style={{ background: C[k] }} aria-hidden="true" />{t(`client.legend_${k}`)}</li>)}
          </ul>
        ) : null}
        {chartCard()}
        {action !== 'bill' && estimated.length ? <p className="m-0 text-[12px] text-sun">{t('client.estimatedNote', { days: estimated.join(', ') })}</p> : null}
      </section>

      <div className="grid grid-cols-2 gap-3">
        {tile('production', 'client.tileProduced')}
        {tile('selfConsumption', 'client.tileUsed', rate(totals.selfConsumption, totals.production) === null ? null : t('client.ofProduction', { pct: fmtNum(rate(totals.selfConsumption, totals.production), 1, lng) }))}
        {tile('injection', 'client.tileSent')}
        {tile('stegSupplement', 'client.tileBought', rate(totals.selfConsumption, totals.consumption) === null ? null : t('client.sunCover', { pct: fmtNum(rate(totals.selfConsumption, totals.consumption), 1, lng) }))}
      </div>

      <Link href="/v2/client/assistant" aria-label={t('client.assistant')} className="fixed bottom-[104px] end-4 z-30 w-[60px] h-[60px] rounded-full bg-white border-[3px] border-sun shadow-[0_8px_24px_rgba(0,0,0,.4)] flex items-center justify-center overflow-hidden" style={{ insetInlineEnd: 'max(16px, calc(50% - 204px))' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/assistant-mascot.svg" alt="" width={44} height={44} />
      </Link>
    </>
  );
}
