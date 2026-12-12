'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, EmptyState, Field, Modal, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { update, useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import TechHead from '../tickets/TechHead';
import { L, TODAY, dd, ddmm, dow, weekDays, weekRange, useDur, useLng } from './common';

const TYPE = {
  critical: { bg: '#fff0f1', fg: '#c3454e', border: '#c3454e' },
  major: { bg: '#fff5e6', fg: '#a8661a', border: '#a8661a' },
  maintenance: { bg: '#e9f8f2', fg: '#168760', border: '#168760' },
  mes: { bg: '#edf3ff', fg: '#3f65ae', border: '#3f65ae' },
  unavail: { bg: '#eef1f6', fg: '#5b6880', border: '#71809b' },
};

/** Technician — « Mon planning » (phone, light glass) */
export default function TechPlanningPage() {
  const { t } = useTranslation('planning');
  const lng = useLng();
  const dur = useDur();
  const ctx = useRoleCtx();
  const me = ctx.user?.id;
  const [agenda] = useSlice('techAgenda');
  const [sites] = useSlice('sites');
  const [selected, setSelected] = useState(TODAY);
  const [filterDay, setFilterDay] = useState<string | null>(null);
  const [unavail, setUnavail] = useState(false);

  const days = weekDays(TODAY, 0);
  const range = weekRange(days, lng, false);
  const dayShort = t('days.short', { returnObjects: true }) as string[];
  const dayLong = t('days.long', { returnObjects: true }) as string[];
  const mine = useMemo(() => agenda.filter((a) => a.techId === me).sort((a, b) => (a.date + a.time < b.date + b.time ? -1 : 1)), [agenda, me]);
  const shownDays = days.filter((d) => (filterDay ? d === filterDay : mine.some((a) => a.date === d)));
  const siteOf = (id: string | null) => sites.find((s) => s.id === id);
  const pick = (d: string) => { setSelected(d); setFilterDay((cur) => (cur === d ? null : d)); };

  return (
    <>
      <TechHead>
        <div><div className="text-[13px] text-[#c8d3ea]">{t('tech.weekOf', range)}</div><h1 className="m-0 mt-0.5 text-[26px] font-extrabold">{t('tech.title')}</h1></div>
        <div className="flex gap-1.5" role="group" aria-label={t('tech.days')}>
          {days.map((d) => {
            const n = mine.filter((a) => a.date === d).length;
            const on = d === selected;
            return (
              <button key={d} type="button" aria-pressed={on} onClick={() => pick(d)} aria-label={`${dayLong[dow(d)]} ${dd(d)} — ${t('tech.count', { count: n })}`}
                className={cx('flex-1 text-center rounded-field py-2 min-h-touch', on ? 'bg-white text-navy-2' : 'bg-white/10 text-white')}>
                <span className="block text-[11px] opacity-80">{dayShort[dow(d)]}</span>
                <span className="block text-[17px] font-extrabold">{dd(d)}</span>
                <span className="h-1.5 flex justify-center gap-0.5 mt-[3px]" aria-hidden="true">{Array.from({ length: Math.min(n, 3) }, (_, i) => <span key={i} className="w-[5px] h-[5px] rounded-full bg-sun" />)}</span>
              </button>
            );
          })}
        </div>
      </TechHead>

      <div className="p-4 flex flex-col gap-3.5">
        {shownDays.length ? shownDays.map((d) => (
          <div key={d} className="flex flex-col gap-3.5">
            <h2 className="m-0 mt-1.5 text-[15px] font-extrabold text-ink-2">
              {d === TODAY ? t('tech.today', { day: dayLong[dow(d)].toLowerCase(), date: ddmm(d) }) : `${dayLong[dow(d)]} ${ddmm(d)}`}
            </h2>
            {mine.filter((a) => a.date === d).map((a) => {
              const st = TYPE[a.type];
              const site = siteOf(a.siteId);
              return (
                <div key={a.id} className="bg-white/[.62] backdrop-blur-[18px] saturate-[1.6] border border-white/75 rounded-[18px] shadow-[0_8px_24px_rgba(22,42,82,.07)] p-3.5 flex gap-3">
                  <div className="w-[52px] flex-none"><div className="text-[16px] font-extrabold"><bdi>{a.time}</bdi></div><div className="text-[11px] text-muted">{dur(a.durMin)}</div></div>
                  <div className="flex-1 min-w-0 flex flex-col gap-1 border-s-[3px] ps-2.5" style={{ borderColor: st.border }}>
                    <span className="self-start text-[11px] font-bold px-2 py-[3px] rounded-[10px]" style={{ background: st.bg, color: st.fg }}>{t(`tech.type.${a.type}`)}</span>
                    <strong className="text-[15px]">{a.who ? t(a.title.slice(1), { who: a.who }) : L(t, a.title)}</strong>
                    {site ? <span className="text-[13px] text-ink-2">{site.name} · <bdi>{site.kwc} kWc</bdi></span> : null}
                    {site ? <span className="text-[12px] text-muted">{t(`addr.${site.id}`)}</span> : null}
                    {a.jobId ? <Link href={`/v2/technicien/interventions/${a.jobId}`} className="text-[13px] font-bold mt-1 min-h-touch flex items-center">{t('tech.openJob')} <span className="rtl-flip ms-1" aria-hidden="true">›</span></Link> : null}
                  </div>
                </div>
              );
            })}
          </div>
        )) : <EmptyState icon="cal" title={t('tech.empty')}>{t('tech.emptyHint')}</EmptyState>}
        <Button write variant="secondary" onClick={() => setUnavail(true)} className="!h-12 !rounded-field !border-dashed !border-[#b9c4d9] bg-white/50 !text-[#315493] !font-bold">{t('tech.unavail')}</Button>
      </div>
      <UnavailModal open={unavail} onClose={() => setUnavail(false)} me={me} onAdded={(d) => { setSelected(d); setFilterDay(null); }} />
    </>
  );
}

type UnavailValues = { date: string; from: string; to: string; reason: string };
type UnavailModalProps = { open: boolean; onClose: () => void; me: string; onAdded: (date: string) => void };
function UnavailModal({ open, onClose, me, onAdded }: UnavailModalProps) {
  const { t } = useTranslation('planning');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm<UnavailValues>({ defaultValues: { date: TODAY, from: '12:00', to: '14:00', reason: '' } });
  const submit = (v: UnavailValues) => {
    const [fh, fm] = v.from.split(':').map(Number); const [th, tm] = v.to.split(':').map(Number);
    update('techAgenda', (list) => [...list, { id: `ag-${list.length + 1}`, techId: me, date: v.date, time: v.from, durMin: (th * 60 + tm) - (fh * 60 + fm), type: 'unavail', title: v.reason.trim(), siteId: null, jobId: null }]);
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'Indisponibilité déclarée', target: v.date, detail: `${v.from}–${v.to}` });
    notify.success(t('tech.unavailDone'));
    onAdded(v.date);
    reset();
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={t('tech.unavail')} subtitle={t('tech.unavailSub')} size="sm"
      footer={<><Button variant="secondary" onClick={onClose} className="min-h-touch">{tc('actions.cancel')}</Button><Button write type="submit" form="unavail-form" className="min-h-touch">{t('tech.unavailSubmit')}</Button></>}>
      <form id="unavail-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <Field label={t('plan.date')} required error={errors.date?.message}>
          <input type="date" className="field" min={TODAY} {...register('date', { required: t('plan.errors.date'), validate: (v) => v >= TODAY || t('mes.errors.past') })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('tech.from')} required error={errors.from?.message}><input type="time" className="field" {...register('from', { required: t('plan.errors.time') })} /></Field>
          <Field label={t('tech.to')} required error={errors.to?.message}><input type="time" className="field" {...register('to', { required: t('plan.errors.time'), validate: (v) => v > getValues('from') || t('tech.errors.order') })} /></Field>
        </div>
        <Field label={t('tech.reason')} required error={errors.reason?.message}>
          <input className="field" {...register('reason', { required: tc('form.reason') })} />
        </Field>
      </form>
    </Modal>
  );
}
