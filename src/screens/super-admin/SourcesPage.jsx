'use client';
import Link from 'next/link';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { Button, Card, EmptyState, ExportMenu, FilterSelect, SearchInput, cx, notify } from '@/components/ui';
import { fmtNum } from '@/lib/format';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import { SOURCE_SITES, SOURCE_SUMMARY, SOURCE_STATES } from '@/mocks/saSources';
import { SITES } from '@/mocks/data';
import { PageSize, SaHeader } from './shared';

const STATE_STYLE = {
  connected: ['#e9f8f2', '#168760'], late: ['#fff7dc', '#6e5200'], offline: ['#eef1f6', '#4f5b72'], unattached: ['#fff0f1', '#b23a43'],
};
const NOW_MIN = 14 * 60 + 47;
const minutesSince = (last) => { const m = /(\d{2}):(\d{2})$/.exec(last.split(' · ')[0]); return m ? Math.max(0, NOW_MIN - (Number(m[1]) * 60 + Number(m[2]))) : 0; };

function StatePill({ state, label }) {
  const [bg, fg] = STATE_STYLE[state];
  return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-[12px] font-bold whitespace-nowrap" style={{ background: bg, color: fg }}><span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />{label}</span>;
}
function Cov({ ok, label }) {
  return <span className="text-[11px] font-bold px-2 py-0.5 rounded-[10px]" style={ok ? { background: '#e9f8f2', color: '#11684a' } : { background: '#fff0f1', color: '#b23a43' }}>{ok ? '✓' : '✕'} {label}</span>;
}

/** the result of « Vérifier » for a source in a given state (mock diagnostics) */
function diagnose(state, last) {
  const m = minutesSince(last);
  const since = m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`;
  if (state === 'offline') return { conn: true, read: false, key: 'offline', since, ok: false };
  if (state === 'late') return { conn: true, read: false, key: 'late', since, ok: false };
  if (state === 'unattached') return { conn: false, read: false, key: 'unattached', since, ok: false };
  return { conn: true, read: true, key: 'ok', at: last.split(' · ')[0].split(' ')[1], ok: true };
}

export default function SourcesPage() {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [sites] = useSlice('saSources');
  const [orgs] = useSlice('saOrgs');
  const [filtre] = useQueryParam('filtre');
  const [q, setQ] = useState('');
  const [org, setOrg] = useState('all');
  const [type, setType] = useState('all');
  const [measure, setMeasure] = useState('all');
  const [state, setState] = useState(SOURCE_STATES.includes(filtre) ? filtre : 'all');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [target, setTarget] = useState({ siteId: 'villa-hammamet', eqId: 'PZ-0194' });
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (filtre === 'offline') setState('offline'); }, [filtre]);

  const orgName = (id) => orgs.find((o) => o.id === id)?.name || id;
  const filtered = useMemo(() => sites.filter((s) => {
    if (org !== 'all' && s.orgId !== org) return false;
    if (state !== 'all' && s.state !== state && !s.equipments.some((e) => e.state === state)) return false;
    if (type !== 'all' && !s.equipments.some((e) => e.kind === type)) return false;
    if (measure !== 'all' && !s.equipments.some((e) => e.measure === measure)) return false;
    const x = q.trim().toLowerCase();
    return !x || s.name.toLowerCase().includes(x) || orgName(s.orgId).toLowerCase().includes(x) || s.equipments.some((e) => e.serial.toLowerCase().includes(x));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [sites, org, state, type, measure, q, orgs]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages - 1);
  const slice = filtered.slice(cur * pageSize, (cur + 1) * pageSize);
  const from = filtered.length ? cur * pageSize + 1 : 0;
  const to = Math.min(filtered.length, (cur + 1) * pageSize);
  const reset = (fn) => (v) => { fn(v); setPage(0); };

  const site = sites.find((s) => s.id === target.siteId) || sites[0];
  const eq = site.equipments.find((e) => e.id === target.eqId) || null;
  const [verif, setVerif] = useState(() => diagnose('offline', '07/12 11:35'));
  const verify = (s, e) => {
    setTarget({ siteId: s.id, eqId: e ? e.id : null });
    setBusy(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const d = diagnose(e ? e.state : s.state, e ? e.last : s.last);
      setVerif(d); setBusy(false);
      (d.ok ? notify.success : notify.error)(t(`sources.verify.toast.${d.key}`, { name: e ? `${s.name} · ${e.serial}` : s.name }));
    }, 700);
  };
  // initial panel = the design's one (Villa Hammamet · PZ-0194): derived from the selected equipment
  const panelBad = !verif.ok;

  const stateLabel = (s) => t(`sources.state.${s}`);
  const opts = (all, list, tr) => [{ value: 'all', label: all }, ...list.map((v) => ({ value: v, label: tr(v) }))];
  const orgsWithSites = [...new Set(sites.map((s) => s.orgId))];
  const siteHref = SITES.some((s) => s.id === site.id) ? `/v2/admin/sites/${site.id}` : '/v2/admin/sites';
  const pct = (n) => `${fmtNum(n, Number.isInteger(n) ? 0 : 1, lng)} %`;
  const kw = (v) => (v == null ? '' : ` · ${fmtNum(v, 2, lng)} kW`);

  const csv = () => ({
    columns: [
      { label: t('sources.cols.site'), key: 'name' }, { label: t('sources.org'), value: (s) => orgName(s.orgId) },
      { label: t('sources.cols.coverage'), value: (s) => Object.entries(s.coverage).map(([k, v]) => `${v ? '✓' : '✕'} ${k}`).join(' ') },
      { label: t('sources.cols.completeness'), value: (s) => String(s.completeness).replace('.', ',') }, { label: t('sources.cols.state'), value: (s) => stateLabel(s.state) }, { label: t('sources.cols.last'), key: 'last' },
    ],
    rows: filtered,
  });

  const covBadges = (s) => (s.phase === 'tri'
    ? [['prod', 'Prod.'], ['p1', 'P1'], ['p2', 'P2'], ['p3', 'P3']]
    : [['prod', 'Prod.'], ['p1', t('sources.cov.conso')]]).map(([k, l]) => <Cov key={k} ok={s.coverage[k]} label={l} />);

  const summary = SOURCE_SUMMARY;
  const tiles = [
    { color: '#168760', label: t('sources.kpi.connected'), value: `${summary.connected} / ${summary.total}`, sub: `${fmtNum((summary.connected / summary.total) * 100, 1, lng)} %` },
    { color: '#f6c344', label: t('sources.kpi.late'), value: summary.late, sub: t('sources.kpi.lateSub', { n: summary.lateAt.n, place: summary.lateAt.name }) },
    { color: '#71809b', label: t('sources.kpi.offline'), value: summary.offline24, sub: t('sources.kpi.offlineSub', { n: summary.offline3d }) },
    { color: '#c3454e', label: t('sources.kpi.incomplete'), value: summary.incomplete, sub: t('sources.kpi.incompleteSub') },
  ];

  const targetName = eq ? `${site.name} · ${eq.serial}` : site.name;
  const orgCrumb = (id) => orgName(id);

  return (
    <>
      <SaHeader size="md" title={t('sources.title')} tag="P1" sub={t('sources.sub')} actions={<ExportMenu filename="sources-de-mesure" entity="Sources de mesure" getCsv={csv} />} />

      <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
        {tiles.map((k) => (
          <div key={k.label} className="glass p-[18px] !border-t-4" style={{ borderTopColor: k.color }}>
            <div className="text-[13px] font-semibold text-ink-2">{k.label}</div>
            <div className="text-[26px] font-extrabold mt-1"><bdi>{k.value}</bdi></div>
            <div className="text-[12px] text-muted">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={reset(setQ)} label={t('sources.searchPh')} placeholder={t('sources.searchPh')} className="!flex-[1_1_260px]" />
        <FilterSelect label={t('sources.org')} value={org} onChange={reset(setOrg)} showValue options={opts(t('sources.allFem'), orgsWithSites, orgCrumb)} />
        <FilterSelect label={t('sources.type')} value={type} onChange={reset(setType)} options={opts(t('sources.all'), ['inverter', 'pzem'], (v) => t(`sources.types.${v}`))} />
        <FilterSelect label={t('sources.measure')} value={measure} onChange={reset(setMeasure)} options={opts(t('sources.all'), ['production', 'consumption'], (v) => t(`sources.measures.${v}`))} />
        <FilterSelect label={t('sources.stateFilter')} value={state} onChange={reset(setState)} options={opts(t('sources.all'), SOURCE_STATES, stateLabel)} />
      </div>

      <section aria-live="polite" className="glass p-[18px]" style={{ borderColor: panelBad ? 'rgba(195,69,78,.35)' : 'rgba(22,135,96,.35)' }}>
        <div className="flex flex-wrap gap-3.5 items-center">
          <span className="w-11 h-11 rounded-full flex items-center justify-center font-extrabold flex-none" style={panelBad ? { background: '#fff0f1', color: '#c3454e' } : { background: '#e9f8f2', color: '#168760' }}>{panelBad ? '!' : '✓'}</span>
          <div className="flex-[1_1_320px]">
            <strong>{t('sources.verify.title', { name: targetName })}</strong>
            <div className="text-[13px] text-ink-2 mt-0.5">
              {busy ? t('sources.verify.running') : (
                <>{t('sources.verify.connection')} {verif.conn ? '✓' : '✕'} · {t('sources.verify.reading')} {verif.read ? '✓' : '✕'} · {t(`sources.verify.msg.${verif.key}`, { since: verif.since, at: verif.at })}</>
              )}
            </div>
          </div>
          <Link href={siteHref} className="inline-flex items-center h-10 px-3.5 rounded-field border border-line bg-white text-[13px] font-semibold text-ink no-underline hover:text-ink">{t('sources.openSite')}</Link>
          <Link href="/v2/admin/explorateur" className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-field bg-white text-[13px] font-semibold no-underline border border-[rgba(127,100,197,.4)] text-violet hover:text-violet">
            {t('sources.openExplorer')} <span className="text-[10px]">{t('sources.expert')}</span>
          </Link>
        </div>
      </section>

      <Card padded={false} className="!p-2">
        <div className="overflow-x-auto">
          <table className="tbl">
            <caption className="sr-only-abs">{t('sources.title')}</caption>
            <thead><tr>
              <th scope="col">{t('sources.cols.site')}</th><th scope="col">{t('sources.cols.coverage')}</th><th scope="col">{t('sources.cols.completeness')}</th>
              <th scope="col">{t('sources.cols.state')}</th><th scope="col">{t('sources.cols.last')}</th><th scope="col"><span className="sr-only-abs">{t('sources.verify.button')}</span></th>
            </tr></thead>
            <tbody>
              {slice.map((s) => (
                <Fragment key={s.id}>
                  <tr>
                    <td><strong>{s.name}</strong><br /><span className="text-muted text-[12px]">{orgName(s.orgId)} · {t(`sources.phase.${s.phase}`)}</span></td>
                    <td><span className="inline-flex flex-wrap gap-1">{covBadges(s)}</span></td>
                    <td><bdi>{pct(s.completeness)}</bdi></td>
                    <td><StatePill state={s.state} label={stateLabel(s.state)} /></td>
                    <td><bdi>{s.last}</bdi></td>
                    <td><button type="button" onClick={() => verify(s, null)} aria-label={`${t('sources.verify.button')} ${s.name}`} className="inline-flex items-center h-8 px-3.5 rounded-field border border-brand bg-white text-[13px] font-semibold text-brand-dark cursor-pointer hover:bg-brand-soft">{t('sources.verify.button')}</button></td>
                  </tr>
                  {s.id === target.siteId ? s.equipments.map((e) => (
                    <tr key={e.id} className={cx(e.id === target.eqId && 'bg-[rgba(237,243,255,.7)]')}>
                      <td><span className="ps-[18px] text-ink-2">↳ {e.label} · <bdi>{e.serial}</bdi></span></td>
                      <td>{t(`sources.measures.${e.measure}`)}{e.phase ? ` · ${t('sources.phaseN', { n: e.phase })}` : ''}</td>
                      <td><bdi>{pct(e.completeness)}</bdi></td>
                      <td><StatePill state={e.state} label={stateLabel(e.state)} /></td>
                      <td><bdi>{e.last}{kw(e.kw)}</bdi></td>
                      <td><button type="button" onClick={() => verify(s, e)} aria-label={`${t('sources.verify.button')} ${e.serial}`} className="inline-flex items-center h-8 px-3.5 rounded-field border border-brand bg-white text-[13px] font-semibold text-brand-dark cursor-pointer hover:bg-brand-soft">{t('sources.verify.button')}</button></td>
                    </tr>
                  )) : null}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        {!filtered.length ? <EmptyState icon="search" title={t('sources.empty')}><Button variant="secondary" onClick={() => { setQ(''); setOrg('all'); setType('all'); setMeasure('all'); setState('all'); }}>{t('sources.resetFilters')}</Button></EmptyState> : null}
        <div className="px-3.5 py-3 text-[13px] text-muted flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5"><bdi>{t('sources.rows', { from, to, total: filtered.length })}</bdi><PageSize value={pageSize} onChange={(n) => { setPageSize(n); setPage(0); }} /></span>
          {pages > 1 ? (
            <nav aria-label="Pagination" className="flex items-center gap-1.5">
              <button type="button" className="btn btn-secondary btn-sm" disabled={cur === 0} onClick={() => setPage(cur - 1)} aria-label={t('common.prev')}><span aria-hidden="true" className="rtl-flip">‹</span></button>
              <span aria-live="polite">{t('common.page', { n: cur + 1 })} / {pages}</span>
              <button type="button" className="btn btn-secondary btn-sm" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)} aria-label={t('common.next')}><span aria-hidden="true" className="rtl-flip">›</span></button>
            </nav>
          ) : null}
        </div>
      </Card>
    </>
  );
}
