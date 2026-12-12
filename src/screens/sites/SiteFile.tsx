'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, CardHeader, EmptyState, StatusBadge, Tabs, TimeChart, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useQueryParam } from '@/lib/query';
import { useRoleCtx } from '@/lib/session';
import { fmtNum } from '@/lib/format';
import { SERIES } from '@/lib/energy';
import { exploitantName, missingBand, todaySeries } from '@/mocks/sites-data';
import { useSlice } from '@/mocks/store';
import '@/mocks/sites';
import { EditSiteModal } from './SiteModals';
import FicheMap from './FicheMap';
import VerifyDrawer from './VerifyDrawer';
import { DocsPanel, EquipmentPanel, MesPanel, SourcesTable } from './SiteFileTabs';
import { phaseKey, rowOf, roleHref } from './siteModel';
import type { SiteRow } from './siteModel';
import type { CheckTarget } from './VerifyDrawer';
import type { RoleId } from '@/types/roles';

const TABS = ['apercu', 'equipements', 'sources', 'documents', 'mes'];

/** « Fiche site » — ONE page for admin, exploitant and installateur (?onglet=…, ?verification=ouvert opens the check drawer). */
type SiteFileProps = { role: RoleId; params?: Record<string, string> };
export default function SiteFile({ role, params }: SiteFileProps) {
  const { t } = useTranslation('sites');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const [all] = useSlice('sites');
  const [tab, setTab] = useQueryParam('onglet', 'apercu');
  const [verif, setVerif] = useQueryParam('verification');
  const [chk, setChk] = useState<CheckTarget | null>(null); // { kind:'all' } | { kind:'source', i }
  const [run, setRun] = useState(0);
  const [edit, setEdit] = useState(false);
  const core = ctx.perimeter.find((s) => s.id === params?.siteId);
  const exists = all.some((s) => s.id === params?.siteId);
  const site = useMemo(() => (core ? rowOf(core) : null), [core]);
  const target = chk || (verif === 'ouvert' && site ? { kind: 'all' } : null);

  if (!site) {
    return (
      <Card><EmptyState icon="panel" title={t(exists ? 'file.outOfScopeTitle' : 'file.notFoundTitle')} action={<Button href={roleHref(role, 'sites')} variant="secondary">{t('file.backToList')}</Button>}>
        {t(exists ? 'file.outOfScopeHint' : 'file.notFoundHint')}
      </EmptyState></Card>
    );
  }
  const ext = site.ext;
  const active = TABS.includes(tab) ? tab : 'apercu';
  const closeCheck = () => { setChk(null); setRun(0); if (verif) setVerif(''); };
  const phase = t(`phase.${phaseKey(site.phase)}`);
  const street = ext.street ? t(`data.street.${ext.street}`) : site.city;
  const cityLine = ext.street ? street : site.city;
  const sinceLine = ext.since ? ` ${t('file.since', { since: ext.since })}` : '';

  return (
    <>
      <Card className="flex flex-wrap items-center justify-between gap-6 !p-7 !rounded-[26px]">
        <div className="flex flex-col gap-2 flex-[2_1_360px] min-w-0">
          <div className="flex items-center flex-wrap gap-2.5">
            <h1 className="m-0 text-[28px] leading-9 font-bold">{site.name}</h1>
            <StatusBadge status={site.status} className="!text-[13px] !px-3">{`${t(`status.${site.status}`)}${site.status === 'offline' || site.status === 'fault' ? sinceLine : ''}`}</StatusBadge>
          </div>
          <div className="text-[13px] text-muted">
            <bdi>{fmtNum(site.kwc, 0, lng)} kWc</bdi> · {phase} · {cityLine} · {t('file.client')} : {site.client} · {t('file.exploitant')} : {exploitantName(site.exploitantId)}
          </div>
        </div>
        <div className="flex gap-2.5 flex-wrap">
          <Button variant="secondary" write onClick={() => setEdit(true)} className="!text-[14px] !font-semibold">{t('file.edit')}</Button>
          <Button onClick={() => { setChk({ kind: 'all' }); setRun(0); }}>{t('file.checkAll')}</Button>
        </div>
      </Card>

      <Tabs label={t('file.tabs.label')} value={active} onChange={(v) => setTab(v === 'apercu' ? '' : v)}
        tabs={[
          { value: 'apercu', label: t('file.tabs.overview') },
          { value: 'equipements', label: `${t('file.tabs.equipment')} (${ext.devices.length})` },
          { value: 'sources', label: `${t('file.tabs.sources')} (${ext.devices.length})` },
          { value: 'documents', label: `${t('file.tabs.docs')} (${ext.docs.length})` },
          { value: 'mes', label: t('file.tabs.mes') },
        ]}>
        <div className="flex flex-col gap-5">
          {active === 'apercu' ? <Overview site={site} role={role} street={cityLine} lng={lng} onCheck={(i) => { setChk({ kind: 'source', i }); setRun(0); }} /> : null}
          {active === 'equipements' ? <EquipmentPanel site={site} /> : null}
          {active === 'sources' ? <SourcesTable site={site} withExport onCheck={(i) => { setChk({ kind: 'source', i }); setRun(0); }} /> : null}
          {active === 'documents' ? <DocsPanel site={site} /> : null}
          {active === 'mes' ? <MesPanel site={site} /> : null}
        </div>
      </Tabs>

      {target ? <VerifyDrawer site={site} role={role} target={target} run={run} onRerun={() => setRun((n) => n + 1)} onClose={closeCheck} /> : null}
      {edit ? <EditSiteModal site={core!} onClose={() => setEdit(false)} /> : null}
    </>
  );
}

type TileProps = { label: string; color: string; value: number | null; lng: string };
function Tile({ label, color, value, lng }: TileProps) {
  return (
    <div className="rounded-field p-3 bg-white/60 border border-white/70" style={{ borderTop: `3px solid ${color}` }}>
      <div className="text-[12px] text-muted">{label}</div>
      <div className="text-[18px] font-semibold"><bdi>{value === null ? '—' : `${fmtNum(value, 1, lng)} kWh`}</bdi></div>
    </div>
  );
}

type OverviewProps = { site: SiteRow; role: RoleId; street: string; lng: string; onCheck: (sourceIndex: number) => void };
function Overview({ site, role, street, lng, onCheck }: OverviewProps) {
  const { t } = useTranslation('sites');
  const ext = site.ext;
  const data = useMemo(() => todaySeries(site.id), [site.id]);
  const band = missingBand(site.id);
  const { prod, auto, inj, steg } = ext.today.totals;
  const noData = !ext.today.cut;
  const gapCount = data.filter((d) => d.production === null && d.x <= '14:30').length;
  const dist = ext.km ? t('file.distanceValue', { km: ext.km, min: ext.min }) : '—';
  const coords = `${fmtNum(ext.coords[0], 4, lng)} · ${fmtNum(ext.coords[1], 4, lng)}`;
  const gov = ext.gov ? t('file.gov', { name: ext.gov }) : '';
  const copy = () => {
    const txt = `${ext.coords[0]}, ${ext.coords[1]}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
    notify.success(t('file.copied', { coords: txt }));
  };
  return (
    <>
      <div className="flex flex-wrap gap-5">
        <Card className="flex flex-col gap-3 min-w-0 flex-[2_1_520px] !p-6">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="m-0 text-[16px] font-semibold">{t('file.today')}</h2>
            {band ? <Badge tone="yellow">{t('file.gapSince', { time: ext.today.cut })}</Badge> : noData ? <Badge tone="yellow">{t('file.noMeasure')}</Badge> : null}
          </div>
          {noData ? (
            <EmptyState icon="data" title={t('file.noMeasureTitle')}>{t('file.noMeasureHint')}</EmptyState>
          ) : (
            <TimeChart data={data} xKey="x" unit="kW" height={220} ariaLabel={band ? t('file.chartAriaGap', { time: lng === 'fr' ? ext.today.cut!.replace(':', ' h ') : ext.today.cut }) : t('file.chartAria')} bands={band ? [{ ...band, label: t('file.missing') }] : []}
              series={[
                { key: 'production', name: t('file.prod'), color: SERIES.production.color, type: 'area' },
                { key: 'consumption', name: t('file.cons'), color: SERIES.consommation.color, type: 'line' },
              ]} />
          )}
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(130px,1fr))]">
            <Tile label={t('file.prod')} color={SERIES.production.color} value={prod} lng={lng} />
            <Tile label={t('file.auto')} color={SERIES.autoconsommation.color} value={auto} lng={lng} />
            <Tile label={t('file.inj')} color={SERIES.injection.color} value={inj} lng={lng} />
            <Tile label={t('file.steg')} color={SERIES.complementSteg.color} value={steg} lng={lng} />
          </div>
          <p className="m-0 text-[12px] text-muted">
            {noData ? t('file.totalsNone') : band ? t('file.totalsGap', { time: ext.today.cut, count: gapCount }) : t('file.totalsOk', { time: '14:47' })}
          </p>
        </Card>
        <Card className="flex-[1_1_280px] !p-6">
          <h2 className="m-0 mb-3 text-[16px] font-semibold">{t('file.info')}</h2>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-[13px]">
            <dt className="text-muted">{t('file.linkedClient')}</dt>
            <dd className="m-0">{role === 'installateur' || role === 'admin' ? <Link href={roleHref(role, role === 'admin' ? 'utilisateurs' : 'clients')} className="font-semibold">{site.client}</Link> : <strong>{site.client}</strong>}{ext.clientAccess ? <> · {t('file.clientAccess')}</> : null}</dd>
            <dt className="text-muted">{t('file.commissioning')}</dt>
            <dd className="m-0">{ext.commissioning ? <bdi>{ext.commissioning.date} · {t('file.validatedBy', { name: ext.commissioning.by })}</bdi> : <bdi>{t('file.scheduled', { date: ext.mes.find((m) => m[0] === 'scheduled')?.[1] || '—' })}</bdi>}</dd>
            <dt className="text-muted">{t('file.installer')}</dt>
            <dd className="m-0">Anis Bouzid</dd>
            <dt className="text-muted">{t('file.coords')}</dt>
            <dd className="m-0"><bdi>{coords}</bdi></dd>
            <dt className="text-muted">{t('file.nextMaintenance')}</dt>
            <dd className="m-0">{ext.nextMaintenance ? <><bdi>{ext.nextMaintenance}</bdi> <span className="text-[11px] text-muted">P2</span></> : '—'}</dd>
          </dl>
        </Card>
      </div>

      <Card className="flex flex-wrap gap-5 !p-5" aria-labelledby="loc-title">
        <FicheMap site={site} street={ext.street ? t(`data.street.${ext.street}`).split(',')[0] : t('file.street')} sea={t(`map.sea.${ext.sea}`)} seaM={ext.seaM ?? null} />
        <div className="flex flex-col gap-3.5 flex-[1_1_260px] min-w-0">
          <h2 id="loc-title" className="m-0 text-[16px] font-semibold">{t('file.location')}</h2>
          <div className="text-[14px]">{street}<br />{gov}</div>
          <div className="text-[13px] flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1.5 rounded-[10px] border border-line"><bdi>{coords}</bdi></span>
            <button type="button" onClick={copy} className="h-8 px-3 rounded-[10px] border border-[#d8dfeb] bg-white text-[13px] font-semibold cursor-pointer hover:bg-[#f6f8fc]">{t('file.copy')}</button>
          </div>
          <dl className="m-0 text-[13px] flex flex-col gap-2">
            <div><dt className="text-[12px] text-muted">{t('file.orientation')}</dt><dd className="m-0 font-semibold">{ext.orient ? t('file.orientValue', { dir: t(`file.dirs.${ext.orient[0]}`), tilt: ext.orient[1] }) : '—'}</dd></div>
            <div><dt className="text-[12px] text-muted">{t('file.access')}</dt><dd className="m-0 font-semibold">{ext.access ? t(`data.access.${ext.access}`) : '—'}</dd></div>
            <div><dt className="text-[12px] text-muted">{t('file.distance')}</dt><dd className="m-0 font-semibold"><bdi>{dist}</bdi></dd></div>
          </dl>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => notify.info(t('file.routeToast', { name: site.name, min: ext.min || '—' }))} className="!font-bold">{t('file.route')}</Button>
            <Button href={roleHref(role, 'sites')} variant="secondary" className="!font-semibold !text-[14px]">{t('file.allSites')}</Button>
          </div>
        </div>
      </Card>

      <SourcesTable site={site} onCheck={onCheck} />
    </>
  );
}
