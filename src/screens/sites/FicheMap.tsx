'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { STATUS_COLOR } from '@/mocks/sites-data';
import type { Site } from '@/types/core';
import { PlanArt, SatArt } from './mapArt';

const PIN = { x: 53.8, y: 50 }; // the site is drawn at this point of the illustrative map

/** Localisation map of the fiche site: « Plan » / « Satellite », zoom, full screen. Illustrative drawing — no tiles, no provider. */
type FicheMapProps = {
  site: Pick<Site, 'name' | 'city' | 'status'>;
  /** street name (place name, already translated) */
  street: string;
  /** sea name (already translated) */
  sea: string;
  /** distance to the sea in metres (null = not shown) */
  seaM?: number | null;
};
export default function FicheMap({ site, street, sea, seaM = null }: FicheMapProps) {
  const { t } = useTranslation('sites');
  const [kind, setKind] = useState('plan');
  const [zoom, setZoom] = useState(1);
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!full) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [full]);
  const ariaMap = kind === 'plan' ? (seaM ? t('file.map.ariaPlanSea', { name: site.name, street: street.toLocaleLowerCase(), dist: seaM }) : t('file.map.ariaPlan', { name: site.name })) : t('file.map.ariaSat', { name: site.name });
  const tab = (k: string) => cx('h-8 min-w-[44px] px-3.5 rounded-[10px] border-0 text-[13px] font-bold cursor-pointer', kind === k ? 'bg-brand text-white' : 'bg-transparent text-ink');

  return (
    <>
      {full ? <div aria-hidden="true" className="fixed inset-0 z-[79] bg-[rgba(13,24,50,.55)]" onClick={() => setFull(false)} /> : null}
      <div className={cx('min-w-0 rounded-[16px] border border-ink/10 overflow-hidden bg-[#eef1ea]', full ? 'fixed inset-4 z-[80] shadow-pop' : 'relative h-[340px] flex-[3_1_560px]')}>
        <div className="absolute inset-0" style={{ transformOrigin: `${PIN.x}% ${PIN.y}%`, transform: `scale(${zoom})`, transition: 'transform .2s' }}>
          <svg viewBox="0 0 900 340" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label={ariaMap}>
            {kind === 'plan' ? <PlanArt street={street} city={site.city} sea={sea} /> : <SatArt />}
          </svg>
        </div>
        <div className="absolute flex flex-col items-center pointer-events-none" style={{ left: `${PIN.x}%`, top: `${PIN.y}%`, transform: 'translate(-50%,-100%)' }}>
          <span className="bg-white text-ink rounded-chip px-2.5 py-1.5 text-[12px] font-bold shadow-[0_6px_18px_rgba(13,24,50,.25)] whitespace-nowrap flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: STATUS_COLOR[site.status] }} />{site.name} · {t(`status.${site.status}`)}
          </span>
          <svg aria-hidden="true" width="34" height="44" viewBox="0 0 34 44" className="mt-1" style={{ filter: 'drop-shadow(0 6px 8px rgba(13,24,50,.35))' }}>
            <path d="M17 43C17 43 32 26 32 16A15 15 0 1 0 2 16C2 26 17 43 17 43Z" fill="#3f65ae" stroke="#fff" strokeWidth="2.5" />
            <path d="M18 8 12 18h5l-1 8 6-10h-5l1-8Z" fill="#f6c344" />
          </svg>
        </div>
        <div role="group" aria-label={t('file.map.type')} className="absolute start-3 top-3 flex bg-white rounded-chip p-[3px] shadow-[0_4px_14px_rgba(13,24,50,.18)]">
          <button type="button" aria-pressed={kind === 'plan'} onClick={() => setKind('plan')} className={tab('plan')}>{t('file.map.plan')}</button>
          <button type="button" aria-pressed={kind === 'sat'} onClick={() => setKind('sat')} className={tab('sat')}>{t('file.map.satellite')}</button>
        </div>
        <div className="absolute end-3 bottom-3 flex flex-col rounded-chip overflow-hidden shadow-[0_4px_14px_rgba(13,24,50,.18)]">
          <button type="button" aria-label={t('map.zoomIn')} aria-disabled={zoom >= 3} onClick={() => setZoom((z) => Math.min(3, z + 0.5))} className="w-9 h-9 min-w-[36px] border-0 border-b border-line bg-white text-ink text-[18px] font-bold cursor-pointer aria-disabled:opacity-40">+</button>
          <button type="button" aria-label={t('map.zoomOut')} aria-disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))} className="w-9 h-9 min-w-[36px] border-0 bg-white text-ink text-[18px] font-bold cursor-pointer aria-disabled:opacity-40">−</button>
        </div>
        <button type="button" aria-label={full ? t('file.map.exitFull') : t('file.map.full')} aria-pressed={full} onClick={() => setFull((f) => !f)}
          className="absolute end-3 top-3 w-9 h-9 min-w-[36px] rounded-chip border-0 bg-white flex items-center justify-center cursor-pointer shadow-[0_4px_14px_rgba(13,24,50,.18)]">
          <Icon d={full ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} size={18} />
        </button>
        <div className="absolute start-3 bottom-2.5 text-[11px] text-ink-2 bg-white/80 px-2 py-0.5 rounded-lg">{t('map.caption')}</div>
      </div>
    </>
  );
}
