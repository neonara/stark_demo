'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { DropMenu, Icon, Num, notify } from '@/components/ui';
import NotificationBell from '@/components/shell/NotificationBell';
import { cx } from '@/components/ui/cx';
import type { ClientLive } from '@/types/client';
import { fmtTime } from '@/lib/format';
import { NOW } from '@/lib/clock';
import { fmtDayDate, fmtMoney, fmtDec } from '../_shared/phoneFormat';
import { AssistantFab, Chev, HOME, useClient } from './ui';

const TILES: { key: keyof ClientLive; color: string; d: string }[] = [
  { key: 'produced', color: '#3f65ae', d: 'M12 3v2M5 6l1.5 1.5M19 6l-1.5 1.5M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8' },
  { key: 'direct', color: '#168760', d: 'M3 11l9-8 9 8v10H3z' },
  { key: 'injected', color: '#7f64c5', d: 'M12 20V5M6 11l6-6 6 6' },
  { key: 'bought', color: '#c3454e', d: 'M12 4v15M6 13l6 6 6-6' },
];
const glass = 'bg-white/10 border border-white/[.18] backdrop-blur-[18px]';

/** Client — Accueil (+ ?lang=ar → RTL). Live figures, solar share, estimated bill, next maintenance. */
export default function HomePage() {
  const { t } = useTranslation('client');
  const { c, setC, active, name, firstName, lng } = useClient();
  const L = active.live;
  const consumption = L.direct + L.bought;
  const pct = consumption > 0 ? Math.round((L.direct / consumption) * 100) : null; // missing ≠ 0
  const count = c.installations.length;
  const switcher = c.installations.map((i) => ({
    label: name(i),
    icon: <span aria-hidden="true" className="w-4 text-brand font-bold">{i.id === active.id ? '✓' : ''}</span>,
    onClick: () => { setC((s) => ({ ...s, activeId: i.id })); notify.success(t('home.switched', { name: name(i) })); },
  }));
  const next = active.maintenance.next;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <DropMenu items={[{ heading: t('home.myInstallations') }, ...switcher]} anchor="bottom start"
          triggerClassName={cx('flex items-center gap-2 text-white font-semibold text-[13px] px-3.5 py-2 min-h-[44px] rounded-2xl', glass)}
          trigger={<>{active.name} <span className="opacity-70">{t('home.switcherSuffix', { count })}</span></>} />
        <NotificationBell role="client" tone="dark" ariaLabel={t('home.bellAria', { count: 1 })} />
      </div>

      <div className="pt-[26px] px-1 pb-1.5">
        <div className="text-[15px] text-white/85">{t('home.greeting', { name: firstName })}</div>
        <h1 className="mt-1 mb-0 text-[28px] leading-[34px] font-extrabold" style={{ textShadow: '0 2px 12px rgba(0,0,0,.35)' }}>
          {t('home.title1')}<br />{t('home.title2')}
        </h1>
      </div>

      <span className="self-start inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-bold bg-ok/[.85] rounded-[14px]">
        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,.25)]" />
        {t('home.inService')} <Num value={fmtDec(L.kw, lng)} unit="kW" /> {t('home.now')}
      </span>

      <section className={cx('rounded-[24px] p-[18px] flex gap-4 items-center', glass)}>
        <div role="img" aria-label={t('home.solarAria', { pct })} className="w-[112px] h-[112px] rounded-full flex items-center justify-center flex-none"
          style={{ background: `conic-gradient(#f6c344 0deg, #f6c344 ${pct ?? 0}%, rgba(255,255,255,.15) ${pct ?? 0}%, rgba(255,255,255,.15) 100%)` }}>
          <div className="w-[88px] h-[88px] rounded-full bg-[#13244a] flex flex-col items-center justify-center">
            <span className="text-[24px] font-extrabold"><bdi>{pct == null ? '—' : `${pct} %`}</bdi></span>
            <span className="text-[10px] text-white/70">{t('home.solar')}</span>
          </div>
        </div>
        <div className="leading-[1.4]">
          <div className="font-bold text-[15px]">{t('home.share', { pct: pct ?? '—' })}</div>
          <div className="text-[12px] text-white/70 mt-1">{t('home.asOf', { time: fmtTime(NOW) })}</div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2.5">
        {TILES.map((x) => (
          <div key={x.key} className={cx('rounded-[20px] p-3.5 flex flex-col gap-1.5', glass)}>
            <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: x.color }}><Icon d={x.d} size={16} stroke={2.4} className="text-white" /></span>
            <span className="text-[12px] text-white/80">{t(`home.tiles.${x.key}`)}</span>
            <span className="text-[22px] font-extrabold"><bdi>{fmtDec(L[x.key], lng)}</bdi> <bdi className="text-[12px] font-semibold opacity-70">kWh</bdi></span>
          </div>
        ))}
      </div>

      <Link href={`${HOME}/facture`} className={cx('rounded-[24px] p-4 flex items-center gap-3.5 no-underline !text-white', glass)}>
        <span className="w-11 h-11 rounded-[14px] bg-sun/20 text-sun flex items-center justify-center flex-none"><Icon name="receipt" size={22} /></span>
        <span className="flex-1 leading-[1.35]">
          <span className="block text-[12px] text-white/75">{t('home.bill')}</span>
          <span className="text-[20px] font-extrabold"><bdi dir="ltr">{fmtMoney(active.bill.net, lng)}</bdi></span>{' '}
          <span className="text-[12px] font-semibold text-[#9fe3c4]"><bdi dir="ltr">−{fmtMoney(active.bill.saving, lng)}</bdi> {t('home.saving')}</span>
        </span>
        <Chev />
      </Link>

      <Link href={`${HOME}/maintenances`} className={cx('rounded-[24px] p-4 flex items-center gap-3.5 no-underline !text-white', glass)}>
        <span className="w-11 h-11 rounded-[14px] bg-white/[.14] flex items-center justify-center flex-none"><Icon name="wrench" size={22} className="text-white" /></span>
        <span className="leading-[1.35]">
          <span className="block text-[12px] text-white/75">{t('home.nextMaintenance')}</span>
          <span className="font-bold"><bdi>{fmtDayDate(next.date, lng)}</bdi></span>
        </span>
      </Link>

      <AssistantFab />
    </>
  );
}
