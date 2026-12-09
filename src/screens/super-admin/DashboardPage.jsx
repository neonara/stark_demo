'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { Button, Card, DropMenu, Icon, Segmented } from '@/components/ui';
import { fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { DASH_ACTIVITY, DASH_COLLECT, PERIODS, orgInitials, seriesFor, trialLeft } from '@/mocks/sa';
import { Avatar, BASE, Dot, OrgStatus, SaHeader, STATUS_DOT, nowLabel, triggerBtn, useTrialLabel } from './shared';
import { useOrgFlow } from './OrgFlow';
import PlatformChart from './PlatformChart';

const ICON = {
  check: 'M5 12l5 5 9-10',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3 2',
  user: 'M12 11a4 4 0 1 0 0-8a4 4 0 1 0 0 8M4 21a8 8 0 0 1 16 0',
  src: 'M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M6 6a9 9 0 0 0 0 12M18 6a9 9 0 0 1 0 12',
};
const ACT_STYLE = {
  created: ['#e9f8f2', '#168760', 'check'], extended: ['#edf3ff', '#3f65ae', 'clock'], invited: ['#f1edfb', '#7f64c5', 'user'],
  offline: ['#fff0f1', '#c3454e', 'src'], activated: ['#e9f8f2', '#168760', 'check'], statusChanged: ['#edf3ff', '#3f65ae', 'clock'],
};
const DASH_ORGS = ['cap-bon-energie', 'djerba-sun-install', 'sfax-energie-solaire', 'kairouan-pv-services', 'gabes-energie-verte'];

function Spark({ values, color }) {
  const max = Math.max(...values); const min = Math.min(...values);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${32 - 4 - ((v - min) / (max - min || 1)) * 24}`);
  return (
    <svg aria-hidden="true" width="90" height="32" viewBox="0 0 100 32" preserveAspectRatio="none" className="flex-none">
      <polygon points={`0,32 ${pts.join(' ')} 100,32`} fill={color} opacity=".14" />
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

function StatCard({ icon, d, bg, fg, label, value, delta, deltaColor = '#168760', sub, spark, sparkColor }) {
  return (
    <div className="glass p-5 flex gap-3.5 items-start">
      <span className="w-12 h-12 rounded-full flex items-center justify-center flex-none" style={{ background: bg, color: fg }}><Icon name={icon} d={d} size={22} /></span>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold text-ink-2">{label}</div>
        <div className="flex flex-wrap items-baseline gap-2 mt-1">
          <span className="text-[26px] font-bold tabular-nums"><bdi>{value}</bdi></span>
          {delta ? <span className="text-[12px] font-semibold" style={{ color: deltaColor }}><bdi>{delta}</bdi></span> : null}
        </div>
        <div className="flex justify-between items-end gap-2">
          <span className="text-[12px] text-muted">{sub}</span>
          <Spark values={spark} color={sparkColor} />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [orgs] = useSlice('saOrgs');
  const [logs] = useSlice('orgStatusLog');
  const flow = useOrgFlow();
  const trialLabel = useTrialLabel();
  const [days, setDays] = useState(30);
  const [period, setPeriod] = useState('jour');

  const count = (s) => orgs.filter((o) => o.status === s).length;
  const counts = { trial: count('trial'), active: count('active'), 'read-only': count('read-only'), suspended: count('suspended') };
  const total = orgs.length;
  const sitesTotal = orgs.reduce((n, o) => n + o.sites, 0);
  const sitesOffline = orgs.reduce((n, o) => n + (o.offline || 0), 0);
  const soon = orgs.filter((o) => o.status === 'trial' && trialLeft(o) <= 5);
  const tomorrow = soon.filter((o) => trialLeft(o) === 1);
  const pr = PERIODS[days];
  const series = seriesFor(period);

  // donut: conic-gradient, same colours as the design
  let acc = 0;
  const stops = Object.keys(counts).map((k) => { const from = acc; acc += (counts[k] / total) * 100; return `${STATUS_DOT[k]} ${from}% ${acc}%`; }).join(', ');

  const periodItems = [7, 30, 90].map((d) => ({ label: t('dash.lastDays', { count: d }), onClick: () => setDays(d) }));

  const activity = [
    ...logs.slice(0, 3).map((l) => ({ id: l.id, kind: 'statusChanged', title: 'statusChanged', who: `${l.orgName} · ${t(`status.${l.from}`)} → ${t(`status.${l.to}`)}`, when: { key: 'justNow' } })),
    ...DASH_ACTIVITY,
  ].slice(0, 5);
  const whenText = (w) => (w.key === 'hoursAgo' ? t('dash.hoursAgo', { n: w.n }) : w.key === 'hoursMinAgo' ? t('dash.hoursMinAgo', { h: w.h, m: w.m }) : w.key === 'yesterday' ? t('dash.yesterdayAt', { at: w.at }) : t('dash.justNow'));

  return (
    <>
      <SaHeader size="lg" title={t('dash.title')} sub={t('dash.sub', { date: nowLabel(lng, true) })}
        actions={(
          <>
            <DropMenu label={t('dash.period')} items={periodItems} trigger={<>{t('dash.lastDays', { count: days })} ▾</>} triggerClassName="h-11 px-4 border border-line rounded-field bg-white font-medium cursor-pointer hover:bg-[#f6f8fc]" />
            <Button href={`${BASE}/organisations/nouvelle`} className="px-[18px]">{t('dash.create')}</Button>
          </>
        )} />

      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        <StatCard icon="org" bg="#edf3ff" fg="#3f65ae" label={t('dash.kpi.active')} value={counts.active} delta="▲ +2" sub={t('dash.kpi.activeSub', { total })} spark={[4, 8, 8, 12, 16, 16, 20, 28]} sparkColor="#3f65ae" />
        <StatCard icon="panel" bg="#e9f8f2" fg="#168760" label={t('dash.kpi.sites')} value={fmtNum(sitesTotal, 0, lng)} delta="▲ +6 %" sub={t('dash.kpi.sitesSub', { online: sitesTotal - sitesOffline, offline: sitesOffline })} spark={[4, 8, 11, 14, 17, 20, 24, 28]} sparkColor="#168760" />
        <StatCard icon="zap" bg="#edf3ff" fg="#3f65ae" label={t('dash.kpi.production', { count: days })} value={`${fmtNum(pr.prod, 0, lng)} kWh`} delta={`▲ +${fmtNum(pr.delta, 1, lng)} %`} sub={t('dash.kpi.productionSub')} spark={[6, 10, 7, 14, 11, 18, 16, 20]} sparkColor="#3f65ae" />
        <StatCard icon="clock" d={ICON.clock} bg="#fff5e6" fg="#d78a24" label={t('dash.kpi.trials')} value={soon.length} delta={tomorrow.length ? t('dash.kpi.trialsTomorrow', { count: tomorrow.length }) : null} deltaColor="#a8661a" sub={t('dash.kpi.trialsSub')} spark={[3, 4, 4, 6, 5, 8, 7, 10]} sparkColor="#d78a24" />
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[3_1_560px] min-w-0 flex flex-col gap-3">
          <div className="flex flex-wrap justify-between gap-3 items-center">
            <h2 className="m-0 text-[17px] font-bold">{t('dash.chart.title')}</h2>
            <Segmented label={t('dash.chart.period')} value={period} onChange={setPeriod}
              options={['jour', 'semaine', 'mois', 'annee'].map((p) => ({ value: p, label: t(`dash.chart.${p}`) }))} />
          </div>
          <div className="flex justify-center gap-[18px] text-[12px] text-ink-2 flex-wrap">
            {[['#3f65ae', 'series.production'], ['#f6c344', 'series.consumption'], ['#168760', 'series.selfConsumption']].map(([c, k]) => (
              <span key={k} className="flex gap-1.5 items-center"><span className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />{t(k)}</span>
            ))}
          </div>
          <PlatformChart rows={series.rows} kind={series.kind} ariaLabel={t(`dash.chart.aria.${series.kind}`)} />
          <div className="flex flex-wrap justify-between gap-2 text-[12px] text-muted">
            <span>{t(`dash.chart.caption.${series.kind}`)}</span>
            <Link href={`${BASE}/energie`} className="font-semibold">{t('dash.chart.analyse')}</Link>
          </div>
        </Card>

        <Card className="flex-[1_1_280px] flex flex-col gap-4">
          <h2 className="m-0 text-[17px] font-bold">{t('dash.byStatus')}</h2>
          <div className="flex flex-wrap items-center gap-5">
            <div role="img" aria-label={t('dash.donutAria', { total, trial: counts.trial, active: counts.active, ro: counts['read-only'], susp: counts.suspended })}
              className="w-[150px] h-[150px] rounded-full flex items-center justify-center flex-none" style={{ background: `conic-gradient(${stops})` }}>
              <div className="w-[100px] h-[100px] rounded-full bg-white flex flex-col items-center justify-center"><span className="text-[28px] font-extrabold">{total}</span><span className="text-[11px] text-muted">{t('dash.orgsWord')}</span></div>
            </div>
            <div className="flex flex-col gap-2.5 flex-1 min-w-[120px]">
              {['trial', 'active', 'read-only', 'suspended'].map((k) => (
                <Link key={k} href={`${BASE}/organisations?statut=${k}`} className="flex items-center gap-2 no-underline text-ink text-[13px] hover:text-ink">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_DOT[k] }} aria-hidden="true" /><span className="flex-1">{t(`status.${k}`)}</span><span className="font-bold">{counts[k]}</span>
                </Link>
              ))}
            </div>
          </div>
        </Card>

        <Card className="flex-[1_1_280px] flex flex-col gap-3.5">
          <div className="flex justify-between items-center"><h2 className="m-0 text-[17px] font-bold">{t('dash.activity')}</h2><Link href={`${BASE}/audit`} className="text-[13px] font-semibold">{t('dash.seeAll')}</Link></div>
          {activity.map((a) => {
            const [bg, fg, ic] = ACT_STYLE[a.kind];
            return (
              <div key={a.id} className="flex gap-3">
                <span className="w-[34px] h-[34px] rounded-full flex items-center justify-center flex-none" style={{ background: bg, color: fg }}><Icon d={ICON[ic]} size={16} stroke={2.4} /></span>
                <div className="leading-[1.35]">
                  <div className="font-semibold text-[13px]">{t(`dash.act.${a.title}`)}</div>
                  <div className="text-[12px] text-ink-2">{a.extra?.days ? t(`dash.act.${a.title}Detail`, { who: a.who, count: a.extra.days }) : a.who}</div>
                  <div className="text-[11px] text-muted">{whenText(a.when)}</div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[3_1_560px] min-w-0">
          <div className="flex justify-between items-center mb-3 gap-3 flex-wrap">
            <h2 className="m-0 text-[17px] font-bold">{t('dash.orgs')}</h2>
            <Link href={`${BASE}/organisations`} className="text-[12px] font-semibold bg-brand-soft px-3 py-1.5 rounded-chip no-underline">{t('dash.allOrgs')}</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead><tr>
                <th scope="col">{t('orgs.cols.org')}</th><th scope="col">{t('orgs.cols.status')}</th><th scope="col">{t('orgs.cols.trial')}</th><th scope="col">{t('orgs.cols.sites')}</th><th scope="col">{t('orgs.cols.users')}</th><th scope="col">{t('dash.actions')}</th>
              </tr></thead>
              <tbody>
                {DASH_ORGS.map((id) => orgs.find((o) => o.id === id)).filter(Boolean).map((o) => (
                  <tr key={o.id}>
                    <td><span className="inline-flex items-center gap-2.5"><Avatar initials={orgInitials(o.name)} /><span className="font-semibold">{o.name}</span></span></td>
                    <td><OrgStatus status={o.status} /></td>
                    <td>{trialLabel(o, true) || '—'}</td>
                    <td>{o.sites}</td>
                    <td>{o.users}</td>
                    <td>
                      <DropMenu label={t('orgs.actionsFor', { name: o.name })} items={flow.items(o)} trigger={<>{t('dash.manage')} ▾</>}
                        triggerClassName="inline-flex h-8 items-center px-3 rounded-chip bg-brand-soft font-semibold text-[13px] cursor-pointer" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="flex-[1_1_280px] flex flex-col gap-3">
          <h2 className="m-0 text-[17px] font-bold">{t('dash.collect.title')}</h2>
          {[
            ['growatt', t('dash.collect.growatt'), t('dash.collect.operational'), '#168760'],
            ['pzem', t('dash.collect.pzem'), t('dash.collect.connected', { n: DASH_COLLECT.pzemConnected, total: DASH_COLLECT.pzemTotal }), '#a8661a'],
            ['calc', t('dash.collect.calc'), t('dash.collect.operationalPl'), '#168760'],
            ['last', t('dash.collect.last'), DASH_COLLECT.last, '#3a4660'],
          ].map(([k, label, val, color]) => (
            <div key={k} className="flex justify-between gap-2.5 text-[13px]"><span>{label}</span><span className="flex items-center gap-1.5 font-semibold" style={{ color }}><Dot color={color} /><bdi>{val}</bdi></span></div>
          ))}
          <Link href={`${BASE}/sources?filtre=offline`} className="mt-auto flex gap-3 items-center bg-warn-soft text-warn-ink rounded-field px-3.5 py-3 no-underline text-[13px] leading-[18px] hover:text-warn-ink">
            <span className="font-extrabold text-[22px] text-warn">{sitesOffline}</span>
            <span><strong>{t('dash.collect.offlineTitle')}</strong><br />{t('dash.collect.offlineSub', { count: DASH_COLLECT.offline24 })}</span>
          </Link>
        </Card>

        <section className="flex-[1_1_280px] rounded-card overflow-hidden shadow-[0_18px_55px_rgba(22,42,82,.11)] text-white flex flex-col justify-end gap-2.5 px-6 py-[22px] min-h-[250px]"
          style={{ background: 'linear-gradient(180deg,rgba(13,24,50,.15),rgba(13,24,50,.92) 60%),url(/img/solar-hero.jpg) 70% 20%/cover' }}>
          <span className="self-start bg-sun text-navy-2 font-extrabold text-[22px] w-12 h-12 rounded-full flex items-center justify-center">{soon.length}</span>
          <h2 className="m-0 text-[19px] font-bold">{t('dash.followTitle')}</h2>
          <p className="m-0 text-[13px] leading-5 text-[#dbe3f3]">
            {tomorrow.length ? t('dash.followText', { count: soon.length, name: tomorrow[0].name }) : t('dash.followTextNoTomorrow', { count: soon.length })}
          </p>
          <Link href={`${BASE}/organisations?statut=trial`} className="self-start h-[42px] px-[18px] rounded-field bg-sun text-navy-2 font-bold no-underline flex items-center hover:text-navy-2">{t('dash.seeTrials')}</Link>
        </section>
      </div>
      {flow.modal}
    </>
  );
}
