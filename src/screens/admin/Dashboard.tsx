'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { useTranslation } from 'react-i18next';
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useRoleCtx } from '@/lib/session';
import { fmtNum } from '@/lib/format';
import { SERIES } from '@/lib/energy';
import { SITES } from '@/mocks/data';
import { DAILY_RANGE_MAX, DAILY_RANGE_MIN, DASH, daySeries, monthSeries, rangeSeries, weekSeries, yearSeries } from '@/mocks/admin';
import type { Site, SiteStatus } from '@/types/core';
import type { DashKpi } from '@/types/admin';

const PERIODS = ['day', 'week', 'month', 'year', 'custom'];
const SITE_TONE: Partial<Record<SiteStatus, string>> = { ok: '#168760', fault: '#c3454e', offline: '#71809b', commissioning: '#d78a24' };

function Spark({ values, color }: { values: number[]; color: string }) {
  const pts = values.map((y, i) => `${(i * 100 / (values.length - 1)).toFixed(1)},${y}`).join(' ');
  return (
    <svg aria-hidden="true" width="80" height="30" viewBox="0 0 100 32" preserveAspectRatio="none" className="flex-none" dir="ltr">
      <polygon points={`0,32 ${pts} 100,32`} fill={color} opacity=".15" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

/** Admin client › Tableau de bord entreprise: KPIs of the day, energy curve (Jour/Semaine/Mois/Année/Personnalisé), coverage, alerts, sites, data quality, AI card. */
export default function Dashboard() {
  const { t } = useTranslation('admin');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const [period, setPeriod] = useState('day');
  const [from, setFrom] = useState('2026-12-01');
  const [to, setTo] = useState('2026-12-07');
  const n = (v: number | null | undefined, d = 1) => fmtNum(v, d, lng);
  const first = (ctx?.user?.name || '').split(' ')[0];

  const data = useMemo(() => (period === 'day' ? daySeries() : period === 'week' ? weekSeries() : period === 'month' ? monthSeries() : period === 'year' ? yearSeries() : rangeSeries(from, to)), [period, from, to]);
  const isDay = period === 'day';
  const note = isDay ? t('dash.chartNote.day') : period === 'year' ? t('dash.chartNote.months') : t('dash.chartNote.days');
  const ticks = isDay ? ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:45'] : undefined;
  const tickFmt = (v: string) => (isDay ? (v === '23:45' ? '24h' : `${v.slice(0, 2)}h`) : v);
  const series = [
    { key: 'production', name: t('dash.seriesProd'), color: SERIES.production.color, op: 0.12 },
    { key: 'consumption', name: t('dash.seriesCons'), color: SERIES.consommation.color, op: 0.16 },
    { key: 'selfConsumption', name: t('dash.seriesAuto'), color: SERIES.autoconsommation.color, op: 0.18 },
  ];
  const cover = DASH.coverPct;
  const subText = (s: DashKpi['sub']) => (s.k === 'atTime' ? t('dash.atTime', { time: s.time }) : s.k === 'autoRate' ? t('dash.autoRate', { pct: s.pct }) : s.k === 'surplus' ? t('dash.surplus') : t('dash.coverRate', { pct: s.pct }));
  const sites = DASH.siteIds.map((id) => SITES.find((s) => s.id === id)).filter((s): s is Site => Boolean(s));

  return (
    <>
      <section className="hero-dash -mx-8 -mt-6 px-8 pt-9 pb-24">
        <h1 className="m-0 text-[38px] leading-[46px] font-extrabold tracking-[-.01em]">{t('dash.greeting', { name: first })}</h1>
        <p className="mt-1.5 mb-0 text-[18px]">{t('dash.sub', { count: ctx?.perimeter?.length || DASH.sitesCount })}</p>
        <span className="block w-16 h-[3px] rounded-sm bg-sun mt-[18px]" aria-hidden="true" />
      </section>

      <div className="-mt-[84px] grid gap-4 grid-cols-[repeat(auto-fit,minmax(230px,1fr))]">
        {DASH.kpis.map((k) => (
          <div key={k.key} className="glass !shadow-[0_18px_55px_rgba(22,42,82,.11)] p-5 flex gap-3.5 items-start">
            <span className="w-[46px] h-[46px] rounded-full flex items-center justify-center flex-none text-white" style={{ background: k.color }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={k.key === 'inj' || k.key === 'steg' ? '' : ''}><path d={k.icon} /></svg>
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-ink-2">{t(`dash.kpi.${k.key}`)}</div>
              <div className="text-[26px] font-bold tabular-nums mt-0.5"><bdi>{n(k.value)}</bdi> <span className="text-[14px] font-semibold text-muted-design">kWh</span></div>
              <div className="flex justify-between items-end gap-1.5">
                <span className="text-[12px] leading-[17px]">
                  <span className="text-ink-2 font-semibold"><bdi>{t('dash.vsYesterday', { arrow: k.trend, pct: n(k.pct) })}</bdi></span><br />
                  <span className="text-muted-design">{subText(k.sub)}</span>
                </span>
                <Spark values={k.spark} color={k.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[3_1_520px] min-w-0 flex flex-col gap-3">
          <div className="flex flex-wrap justify-between gap-3 items-center">
            <h2 className="m-0 text-[17px] font-bold">{t('dash.evolution')}</h2>
            <div role="group" aria-label={t('dash.periodsLabel')} className="flex bg-white/50 rounded-field p-1 text-[12px] font-medium">
              {PERIODS.map((p) => (
                <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)} className={`min-h-[32px] px-3 py-1.5 rounded-[10px] ${period === p ? 'bg-brand text-white' : 'text-ink'}`}>{t(`dash.periods.${p}`)}</button>
              ))}
            </div>
          </div>
          {period === 'custom' ? (
            <div className="flex flex-wrap gap-3 text-[12px] items-center">
              <label className="flex items-center gap-1.5">{t('dash.from')}<input type="date" className="field !h-9 !w-auto" min={DAILY_RANGE_MIN} max={to} value={from} onChange={(e) => setFrom(e.target.value)} /></label>
              <label className="flex items-center gap-1.5">{t('dash.to')}<input type="date" className="field !h-9 !w-auto" min={from} max={DAILY_RANGE_MAX} value={to} onChange={(e) => setTo(e.target.value)} /></label>
            </div>
          ) : null}
          <div className="flex justify-center gap-[18px] text-[12px] text-ink-2 flex-wrap">
            {series.map((s) => <span key={s.key} className="flex gap-1.5 items-center"><span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />{s.name}</span>)}
          </div>
          <div role="img" aria-label={t(`dash.chartAria.${period}`)} dir="ltr" style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 250 }}>
              <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="#e3e8f1" vertical={false} />
                <XAxis dataKey="x" ticks={ticks} tickFormatter={tickFmt} tick={{ fontSize: 11, fill: '#71809b' }} tickLine={false} axisLine={false} interval={isDay ? 0 : 'preserveStartEnd'} />
                <YAxis tick={{ fontSize: 11, fill: '#71809b' }} tickLine={false} axisLine={false} width={34} domain={isDay ? [0, 15] : [0, 'auto']} ticks={isDay ? [0, 5, 10, 15] : undefined} />
                <Tooltip formatter={(v, name) => [v === null || v === undefined ? t('table.missing', { ns: 'common' }) : `${n(v as number)} kWh`, name]} />
                {isDay ? <ReferenceLine x="14:45" stroke="#71809b" strokeDasharray="4 4" /> : null}
                {series.map((s) => <Area key={s.key} dataKey={s.key} name={s.name} type="monotone" stroke={s.color} fill={s.color} fillOpacity={s.op} strokeWidth={2.5} connectNulls={false} dot={false} isAnimationActive={false} />)}
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[12px] text-muted-design">{note}</div>
        </Card>

        <Card className="flex-[1_1_280px] flex flex-col gap-4">
          <h2 className="m-0 text-[17px] font-bold">{t('dash.cover.title')}</h2>
          <div className="flex flex-wrap gap-[18px] items-center">
            <div role="img" aria-label={t('dash.cover.aria', { solar: n(cover), steg: n(100 - cover) })} className="w-[150px] h-[150px] rounded-full flex items-center justify-center flex-none"
              style={{ background: `conic-gradient(#168760 0deg, #168760 ${cover}%, #c3454e ${cover}%, #c3454e 100%)` }}>
              <div className="w-[104px] h-[104px] rounded-full bg-white flex flex-col items-center justify-center"><span className="text-[24px] font-extrabold"><bdi>{n(cover)} %</bdi></span><span className="text-[11px] text-muted-design">{t('dash.cover.center')}</span></div>
            </div>
            <div className="flex flex-col gap-3 text-[12px] flex-1 min-w-[120px]">
              {([['#168760', 'auto', 84.6], ['#c3454e', 'steg', 54.6], ['#7f64c5', 'inj', 126.4]] satisfies [string, string, number][]).map(([c, k, v]) => (
                <span key={k} className="flex gap-2"><span className="w-2.5 h-2.5 rounded-full mt-[3px] flex-none" style={{ background: c }} /><span>{t(`dash.kpi.${k}`)}<br /><strong className="text-[13px]"><bdi>{n(v)} kWh</bdi></strong></span></span>
              ))}
            </div>
          </div>
        </Card>

        <Card className="basis-full flex flex-col gap-3.5">
          <div className="flex justify-between items-center"><h2 className="m-0 text-[17px] font-bold">{t('dash.alerts.title')}</h2><Link href="/v2/admin/tickets" className="text-[13px] font-semibold">{t('dash.alerts.seeAll')}</Link></div>
          {DASH.alerts.map((a) => (
            <Link key={a.key} href={`/v2/admin/sites/${a.siteId}`} className="flex gap-3 items-start no-underline text-ink">
              <span className="w-8 h-8 rounded-full flex items-center justify-center flex-none font-extrabold" style={{ background: a.tone[0], color: a.tone[1] }} aria-hidden="true">!</span>
              <span className="flex-1 leading-[1.35]"><span className="block font-semibold text-[13px]">{t(`dash.alerts.${a.key}`)}</span><span className="text-[12px] text-muted-design">{t(`dash.alerts.${a.key}Sub`)}</span></span>
              <span className="px-2.5 py-[3px] rounded-chip text-[11px] font-bold" style={{ background: a.tone[0], color: a.tone[2] }}>{t(`dash.alerts.${a.badge}`)}</span>
            </Link>
          ))}
        </Card>
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[1.94_1_480px] min-w-0 flex flex-col gap-3.5">
          <div className="flex justify-between items-center"><h2 className="m-0 text-[17px] font-bold">{t('dash.sites.title')}</h2><Link href="/v2/admin/sites" className="text-[13px] font-semibold">{t('dash.sites.seeAll')}</Link></div>
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
            {sites.map((s, i) => (
              <Link key={s.id} href={`/v2/admin/sites/${s.id}`} className="border border-line rounded-2xl overflow-hidden no-underline text-ink flex flex-col">
                <span className="h-[84px] relative bg-cover" style={{ backgroundImage: 'url(/img/solar-hero.jpg)', backgroundPosition: DASH.sitePos[i] }}>
                  <span className="absolute top-2 end-2 bg-white text-[11px] font-bold px-2 py-[3px] rounded-[10px]" style={{ color: SITE_TONE[s.status] }}>{t(s.status === 'fault' ? 'dash.sites.fault' : 'dash.sites.ok')}</span>
                </span>
                <span className="px-3 py-2.5 flex flex-col gap-0.5"><span className="font-bold text-[13px]">{s.name}</span><span className="text-[12px] text-muted-design"><bdi>{t('dash.sites.detail', { kwc: s.kwc, kwh: n(s.prod) })}</bdi></span></span>
              </Link>
            ))}
          </div>
        </Card>
        <Card className="flex-[1_1_260px] flex flex-col gap-2.5">
          <h2 className="m-0 text-[17px] font-bold">{t('dash.quality.title')}</h2>
          <div className="text-[36px] font-extrabold"><bdi>{n(DASH.quality)} %</bdi></div>
          <div className="text-[13px] text-ink-2">{t('dash.quality.of30')}</div>
          <span className="h-2.5 rounded-[5px] bg-line flex" role="img" aria-label={`${n(DASH.quality)} %`}><span className="bg-ok rounded-[5px]" style={{ width: `${DASH.quality}%` }} /></span>
          <div className="text-[12px] text-muted-design">{t('dash.quality.detail')}</div>
        </Card>
        <section className="basis-full relative overflow-hidden text-white rounded-card px-6 py-[22px] flex gap-3.5 items-center border border-white/[.18] shadow-[0_18px_55px_rgba(22,42,82,.11)]" style={{ background: 'linear-gradient(135deg, rgba(21,38,74,.94), rgba(63,101,174,.82))' }}>
          <img src="/img/assistant-mascot.svg" alt="" width="112" className="w-28 h-auto flex-none drop-shadow-[0_12px_18px_rgba(0,0,0,.3)]" />
          <div className="flex-1 min-w-0 flex flex-col gap-2.5">
            <h2 className="m-0 text-[19px] font-extrabold">{t('dash.assistant.title')} <span className="text-[10px] opacity-60">P2</span></h2>
            <p className="m-0 text-[13px] leading-5 text-[#dbe3f3]">{t('dash.assistant.sub')}</p>
            <Link href="/v2/admin/sites?assistant=ouvert" className="self-start h-[42px] px-[18px] rounded-field bg-white !text-navy-2 font-extrabold no-underline inline-flex items-center gap-2">{t('dash.assistant.cta')}</Link>
            <div className="text-[11px] text-[#c8d3ea]">{t('dash.assistant.footer')}</div>
          </div>
        </section>
      </div>
      <Link href="/v2/admin?assistant=ouvert" aria-label={t('dash.floatAssistantAria')}
        className="fixed bottom-6 end-6 z-30 h-[60px] px-5 rounded-pill bg-brand text-white font-extrabold no-underline inline-flex items-center gap-2 shadow-brand">
        <Icon name="sparkSm" size={18} />{t('dash.floatAssistant')}
      </Link>
    </>
  );
}
