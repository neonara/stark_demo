'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, EmptyState, Modal, StatusBadge, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useRoleCtx } from '@/lib/session';
import { fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { MAP_ME, MAP_PINS, QUALITY_COLOR, STATUS_COLOR } from '@/mocks/sites-data';
import '@/mocks/sites';
import TechHeader from '../technicien/TechHeader';
import { CapBonArt } from './mapArt';
import { phaseKey, prodOf, rowsOf } from './siteModel';
import type { SiteRow } from './siteModel';

const BADGE: Record<string, string[]> = { danger: ['#fff0f1', '#c3454e'], warn: ['#fff5e6', '#a8661a'], info: ['#edf3ff', '#3f65ae'] };
const px = (p: number[]) => [(p[0] / 100) * 900, (p[1] / 100) * 716];

/**
 * « Mes sites » of the technician app (390 px, light glass): the sites of the chosen organisation I am assigned to,
 * most urgent first (today's intervention, then distance). « Fiche du site » opens a summary sheet (the technician
 * has no full fiche route); « Itinéraire » is a toast — no provider, no external link.
 */
export default function TechSitesPage() {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const [all] = useSlice('sites');
  const [q, setQ] = useState('');
  const [sheet, setSheet] = useState<SiteRow | null>(null);
  const orgId = ctx.org?.id;
  const orgSites = useMemo(() => all.filter((s) => s.orgId === orgId), [all, orgId]);
  const mine = useMemo(() => rowsOf(ctx.perimeter).sort((a, b) => {
    const ia = a.ext.tech.intervention?.time || '99:99';
    const ib = b.ext.tech.intervention?.time || '99:99';
    return ia === ib ? (a.ext.tech.km ?? 1e9) - (b.ext.tech.km ?? 1e9) : ia.localeCompare(ib);
  }), [ctx.perimeter]);
  const shown = mine.filter((r) => !q.trim() || `${r.name} ${r.city}`.toLowerCase().includes(q.trim().toLowerCase()));
  const next = mine.find((r) => r.ext.tech.intervention);
  const route = (r: SiteRow) => notify.info(t('tech.routeToast', { name: r.name }));
  const timeOf = (r: SiteRow) => String(r.last).slice(-5);

  return (
    <>
      <TechHeader kicker={t('tech.kicker', { org: ctx.org?.name, count: orgSites.length })} title={t('tech.title')} />
      <div className="px-4 pt-4 pb-[14px] flex flex-col gap-3.5">
        <section className="glass !rounded-[18px] p-1.5">
          <div className="rounded-[14px] overflow-hidden bg-[#cfe6f5]">
            <svg viewBox="0 0 900 716" width="100%" role="img" aria-label={t('tech.mapAria')} className="block">
              <CapBonArt />
              {orgSites.map((s) => {
                const [x, y] = px(MAP_PINS[s.id] || [50, 50]);
                const big = next?.id === s.id;
                return <circle key={s.id} cx={x} cy={y} r={big ? 22 : 16} fill={STATUS_COLOR[s.status]} stroke="#fff" strokeWidth="6" />;
              })}
              <circle cx={px(MAP_ME)[0]} cy={px(MAP_ME)[1]} r="14" fill="#3f65ae" stroke="#fff" strokeWidth="6" />
              <circle cx={px(MAP_ME)[0]} cy={px(MAP_ME)[1]} r="34" fill="#3f65ae" opacity=".18" />
            </svg>
          </div>
          <ul className="m-0 list-none flex flex-wrap gap-2.5 text-[11px] px-2 pt-2 pb-1" style={{ padding: '8px 8px 4px' }}>
            {[['#3f65ae', t('tech.you')], [STATUS_COLOR.fault, t('status.fault')], [STATUS_COLOR.offline, t('status.offline')], [STATUS_COLOR.ok, t('status.ok')]].map(([c, l]) => (
              <li key={l} className="inline-flex items-center gap-1.5"><span className="w-[9px] h-[9px] rounded-full" style={{ background: c }} />{l}</li>
            ))}
          </ul>
        </section>

        <label className="block">
          <span className="sr-only-abs">{t('tech.searchLabel')}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('tech.searchPlaceholder')}
            className="w-full h-[46px] px-3.5 rounded-field border border-ink/10 bg-white/80 text-[14px] box-border" />
        </label>

        {!mine.length ? <div className="glass"><EmptyState icon="pin" title={t('tech.emptyTitle')}>{t('tech.emptyHint', { org: ctx.org?.name })}</EmptyState></div> : null}
        {mine.length && !shown.length ? <div className="glass"><EmptyState icon="search" title={tc('table.empty')}>{tc('table.emptyHint')}</EmptyState></div> : null}
        {shown.map((r) => {
          const iv = r.ext.tech.intervention;
          const badge = iv ? [BADGE[iv.tone], t('tech.intervention', { time: iv.time })] : r.ext.tech.mes ? [BADGE.info, t('tech.mes', { date: r.ext.tech.mes })] : null;
          return (
            <article key={r.id} className="glass !rounded-[18px] !p-3.5 flex flex-col gap-2" aria-label={r.name}>
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full flex-none" style={{ background: STATUS_COLOR[r.status] }} aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-[15px] font-bold">{r.name}</h2>
                  <div className="text-[12px] text-muted">{r.city}{r.ext.tech.km != null ? <> · {t('tech.km', { km: r.ext.tech.km })}</> : null}</div>
                </div>
                {badge ? <span className="text-[11px] font-bold rounded-[10px] px-2 py-[3px] whitespace-nowrap" style={{ background: badge[0][0], color: badge[0][1] }}>{badge[1]}</span> : null}
              </div>
              <div className="text-[13px] text-ink-2">{t('tech.statusLine', { status: t(`status.${r.status}`), time: timeOf(r) })}</div>
              <div className="flex gap-2">
                <Button onClick={() => route(r)} className="flex-1 !rounded-chip !font-bold">{t('tech.route')}</Button>
                <Button variant="secondary" onClick={() => setSheet(r)} className="flex-1 !rounded-chip !font-semibold !text-[14px]">{t('tech.file')}</Button>
              </div>
            </article>
          );
        })}
        {mine.length ? <div className="text-center text-[12px] text-muted">{t('tech.others', { org: ctx.org?.name, count: Math.max(0, orgSites.length - mine.length) })}</div> : null}
      </div>

      {sheet ? (
        <Modal open onClose={() => setSheet(null)} size="sm" title={sheet.name} subtitle={`${sheet.city} · ${sheet.client}`}
          footer={<><Button variant="secondary" onClick={() => setSheet(null)}>{t('file.close')}</Button><Button onClick={() => route(sheet)}>{t('tech.route')}</Button></>}>
          <div className="flex flex-col gap-3">
            <div><StatusBadge status={sheet.status}>{t(`status.${sheet.status}`)}</StatusBadge></div>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-[13px]">
              <dt className="text-muted">{t('map.power')}</dt><dd className="m-0 font-semibold"><bdi>{fmtNum(sheet.kwc, 0, lng)} kWc</bdi> · {t(`phase.${phaseKey(sheet.phase)}`)}</dd>
              <dt className="text-muted">{t('map.prodToday')}</dt><dd className="m-0 font-semibold"><bdi>{prodOf(sheet) === null ? '—' : `${fmtNum(prodOf(sheet), 1, lng)} kWh`}</bdi></dd>
              <dt className="text-muted">{t('list.cols.last')}</dt><dd className="m-0 font-semibold"><bdi>{sheet.last}</bdi></dd>
              <dt className="text-muted">{t('list.cols.quality')}</dt><dd className="m-0 font-bold" style={{ color: QUALITY_COLOR[sheet.quality] }}>{t(`quality.${sheet.quality}`)}</dd>
              <dt className="text-muted">{t('file.access')}</dt><dd className="m-0 font-semibold">{sheet.ext.access ? t(`data.access.${sheet.ext.access}`) : '—'}</dd>
            </dl>
          </div>
        </Modal>
      ) : null}
    </>
  );
}
