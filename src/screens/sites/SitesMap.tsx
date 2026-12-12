'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Button, StatusBadge } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { fmtNum } from '@/lib/format';
import { MAP_PINS, QUALITY_COLOR, STATUS_COLOR } from '@/mocks/sites-data';
import type { SiteStatus } from '@/types/core';
import type { RoleId } from '@/types/roles';
import { CapBonArt } from './mapArt';
import { prodOf, roleHref, siteHref } from './siteModel';
import type { SiteRow } from './siteModel';

const ZMIN = 1;
const ZMAX = 3;
export const pinPos = (id: string, i = 0): [number, number] => MAP_PINS[id] || [30 + ((i * 17) % 40), 30 + ((i * 23) % 40)];

/** « Carte » view of the sites list: illustrative Cap Bon drawing (no tiles), pins, legend, selected-site card and list. */
type SitesMapProps = { rows: SiteRow[]; role: RoleId };
export default function SitesMap({ rows, role }: SitesMapProps) {
  const { t, i18n } = useTranslation('sites');
  const lng = i18n.language?.slice(0, 2) || 'fr';
  const [selId, setSelId] = useState('maison-korba');
  const [zoom, setZoom] = useState(1);
  const sel = rows.find((r) => r.id === selId) || rows[0];
  const [cx0, cy0] = sel ? pinPos(sel.id, rows.indexOf(sel)) : [50, 50];
  const [ox, oy] = zoom > 1 ? [cx0, cy0] : [50, 50];
  // a point at (x, y) % is drawn at 50 + zoom × (x − origin) %
  const at = (x: number, y: number) => [50 + zoom * (x - ox), 50 + zoom * (y - oy)];
  const legend = (['ok', 'fault', 'offline', 'commissioning', 'disabled'] satisfies SiteStatus[]).map((k) => ({ k, n: rows.filter((r) => r.status === k).length })).filter((l) => l.n > 0 || l.k !== 'disabled');

  if (!sel) return null;
  return (
    <div className="flex flex-wrap gap-5 items-start">
      <section className="glass p-3 min-w-0 flex-[3_1_600px]">
        <div className="relative rounded-[14px] overflow-hidden bg-[#cfe6f5]" style={{ aspectRatio: '900 / 716' }}>
          <svg viewBox="0 0 900 716" width="100%" height="100%" role="img" aria-label={t('map.aria')} style={{ transformOrigin: `${ox}% ${oy}%`, transform: `translate(${50 - ox}%, ${50 - oy}%) scale(${zoom})`, transition: 'transform .2s' }}>
            <CapBonArt />
          </svg>
          {rows.map((r, i) => {
            const on = r.id === sel.id;
            const [px, py] = at(...pinPos(r.id, i));
            if (px < -5 || px > 105 || py < -5 || py > 105) return null;
            return (
              <button key={r.id} type="button" onClick={() => setSelId(r.id)} aria-label={`${r.name}, ${t(`status.${r.status}`)}`} aria-pressed={on}
                className="absolute flex flex-col items-center p-0 border-0 bg-transparent cursor-pointer" style={{ left: `${px}%`, top: `${py}%`, transform: 'translate(-50%,-100%)', zIndex: on ? 5 : 2 }}>
                <span className="bg-white text-ink rounded-[10px] px-2 py-1 text-[12px] font-bold whitespace-nowrap shadow-[0_4px_12px_rgba(13,24,50,.2)]" style={{ border: `2px solid ${on ? '#3f65ae' : 'transparent'}` }}>{r.name}</span>
                <svg aria-hidden="true" width={on ? 38 : 30} height={on ? 50 : 40} viewBox="0 0 30 40" className="mt-[3px]" style={{ filter: 'drop-shadow(0 5px 6px rgba(13,24,50,.35))' }}>
                  <path d="M15 39C15 39 28 24 28 14A13 13 0 1 0 2 14C2 24 15 39 15 39Z" fill={STATUS_COLOR[r.status]} stroke="#fff" strokeWidth="2.5" />
                  <circle cx="15" cy="14" r="5" fill="#fff" />
                </svg>
              </button>
            );
          })}
          <div className="absolute end-3 bottom-3 flex flex-col rounded-chip overflow-hidden shadow-[0_4px_14px_rgba(13,24,50,.18)]">
            <button type="button" aria-label={t('map.zoomIn')} aria-disabled={zoom >= ZMAX} onClick={() => setZoom((z) => Math.min(ZMAX, z + 0.5))} className="w-9 h-9 min-w-[36px] border-0 bg-white text-[18px] font-bold cursor-pointer border-b border-line aria-disabled:opacity-40">+</button>
            <button type="button" aria-label={t('map.zoomOut')} aria-disabled={zoom <= ZMIN} onClick={() => setZoom((z) => Math.max(ZMIN, z - 0.5))} className="w-9 h-9 min-w-[36px] border-0 bg-white text-[18px] font-bold cursor-pointer aria-disabled:opacity-40">−</button>
          </div>
          <div className="absolute start-3 top-3 flex flex-wrap gap-2.5 bg-white/[.92] rounded-chip px-3 py-2 text-[12px] shadow-[0_4px_14px_rgba(13,24,50,.12)]">
            {legend.map((l) => (
              <span key={l.k} className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_COLOR[l.k] }} />{t(`status.${l.k}`)} <strong>{l.n}</strong></span>
            ))}
          </div>
          <div className="absolute start-3 bottom-2.5 text-[11px] text-ink-2 bg-white/80 px-2 py-0.5 rounded-lg">{t('map.caption')}</div>
        </div>
      </section>

      <aside className="flex-[1_1_300px] min-w-0 flex flex-col gap-4">
        <section className="glass p-5 flex flex-col gap-3" aria-live="polite">
          <div className="flex justify-between gap-2 items-start">
            <div><h2 className="m-0 text-[19px] font-extrabold">{sel.name}</h2><div className="text-[13px] text-muted">{sel.city} · {sel.client}</div></div>
            <StatusBadge status={sel.status} className="!font-bold">{t(`status.${sel.status}`)}</StatusBadge>
          </div>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2 text-[13px]">
            <dt className="text-muted">{t('map.power')}</dt><dd className="m-0 font-semibold"><bdi>{fmtNum(sel.kwc, 0, lng)} kWc</bdi> · {t(`phase.${sel.phase === 'Triphasé' ? 'three' : 'single'}`)}</dd>
            <dt className="text-muted">{t('map.prodToday')}</dt><dd className="m-0 font-semibold"><bdi>{prodOf(sel) === null ? '—' : `${fmtNum(prodOf(sel), 1, lng)} kWh`}</bdi></dd>
            <dt className="text-muted">{t('list.cols.last')}</dt><dd className="m-0 font-semibold"><bdi>{sel.last}</bdi></dd>
            <dt className="text-muted">{t('list.cols.quality')}</dt><dd className="m-0 font-bold" style={{ color: QUALITY_COLOR[sel.quality] }}>{t(`quality.${sel.quality}`)}</dd>
          </dl>
          <div className="flex gap-2 flex-wrap">
            <Button href={siteHref(role, sel.id)} className="!h-[42px]">{t('map.open')}</Button>
            <Link href={roleHref(role, 'energie', `?site=${sel.id}`)} className="h-[42px] px-4 rounded-field border border-[#d8dfeb] text-ink font-semibold no-underline inline-flex items-center hover:bg-[#f6f8fc]">{t('map.energy')}</Link>
          </div>
        </section>
        <section className="glass p-2" aria-label={t('map.listLabel')}>
          {rows.map((r) => (
            <button key={r.id} type="button" onClick={() => setSelId(r.id)} aria-pressed={r.id === sel.id}
              className={cx('w-full flex items-center gap-2.5 px-3 py-2.5 border-0 rounded-chip text-[13px] text-start cursor-pointer text-ink min-h-[44px]', r.id === sel.id ? 'bg-brand-soft' : 'bg-transparent hover:bg-white/60')}>
              <span className="w-2.5 h-2.5 rounded-full flex-none" style={{ background: STATUS_COLOR[r.status] }} />
              <span className="flex-1 font-semibold">{r.name}</span>
              <span className="text-muted">{r.city}</span>
            </button>
          ))}
        </section>
      </aside>
    </div>
  );
}
