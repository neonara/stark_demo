'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { MaintenanceVisit } from '@/types/client';
import { useTranslation } from 'react-i18next';
import { Modal, notify } from '@/components/ui';
import { NOW_ISO } from '@/lib/clock';
import { fmtDayDate, dateTile, dmy } from '../_shared/phoneFormat';
import { downloadText } from '../_shared/phone/download';
import { AssistantFab, DarkButton, DarkField, PageHead, useClient } from './ui';

const glass = 'bg-white/10 border border-white/[.18]';
const ics = (iso: string, title: string, desc: string) => {
  const d = iso.replace(/-/g, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//STARK//Client//FR', 'BEGIN:VEVENT', `UID:stark-${d}@exemple.tn`, `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${title}`, `DESCRIPTION:${desc}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
};

/** Client — Maintenances (P2): next maintenance (add to agenda / change the date) + history with reports. */
export default function MaintenancesPage() {
  const { t } = useTranslation('client');
  const { t: tc } = useTranslation('common');
  const { setC, active, lng } = useClient();
  const { next, history } = active.maintenance;
  const [dateOpen, setDateOpen] = useState(false);
  const [report, setReport] = useState<MaintenanceVisit | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { date: next.date } });
  const tomorrow = new Date(new Date(NOW_ISO).getTime() + 86400000).toISOString().slice(0, 10);

  const addToAgenda = () => {
    downloadText('entretien-stark.ics', ics(next.date, t(next.titleKey), t(next.descKey)), 'text/calendar;charset=utf-8');
    notify.success(t('maint.agendaToast'));
  };
  const saveDate = ({ date }: { date: string }) => {
    setC((s) => ({ ...s, installations: s.installations.map((i) => (i.id === active.id ? { ...i, maintenance: { ...i.maintenance, next: { ...i.maintenance.next, date } } } : i)) }));
    setDateOpen(false);
    notify.success(t('maint.dateToast', { date: fmtDayDate(date, lng) }));
  };
  const open = () => { reset({ date: next.date }); setDateOpen(true); };

  return (
    <>
      <PageHead sub={t('maint.sub', { name: active.name })} title={t('maint.title')} />

      <section className="bg-white/10 border border-sun/[.45] rounded-[24px] p-5 flex flex-col gap-2.5 backdrop-blur-[18px]">
        <span className="text-[12px] text-white/75">{t('maint.next')}</span>
        <div className="text-[26px] font-extrabold"><bdi>{fmtDayDate(next.date, lng, { style: 'short' })}</bdi></div>
        <div className="text-[13px] text-white/85 leading-5">{t(next.descKey, { duration: next.durationMin >= 60 ? `${Math.floor(next.durationMin / 60)} h ${String(next.durationMin % 60).padStart(2, '0')}` : `${next.durationMin} min` })}</div>
        <div className="flex gap-2">
          <DarkButton variant="sun" className="flex-1" onClick={addToAgenda}>{t('maint.addAgenda')}</DarkButton>
          <DarkButton variant="outline" className="flex-1" write onClick={open}>{t('maint.changeDate')}</DarkButton>
        </div>
      </section>

      <h2 className="mt-1.5 mx-1 mb-0 text-[15px] font-bold text-white/85">{t('maint.history')}</h2>
      {history.map((h) => {
        const d = dateTile(h.date, lng);
        return (
          <article key={h.id} className={`rounded-[20px] px-4 py-3.5 flex gap-3 items-center backdrop-blur-[18px] ${glass}`}>
            <span className="w-11 h-11 rounded-[14px] bg-white/[.12] flex flex-col items-center justify-center flex-none leading-none">
              <span className="text-[15px] font-extrabold"><bdi>{d.day}</bdi></span>
              <span className="text-[10px] opacity-75"><bdi>{d.month} {d.year}</bdi></span>
            </span>
            <span className="flex-1 leading-[1.35]">
              <span id={`mh-${h.id}`} className="block font-bold">{t(h.titleKey)}</span>
              <span className="text-[12px] text-white/[.72]">{h.tech ? <>{h.tech} · </> : null}{t(h.noteKey)}</span>
            </span>
            <button type="button" onClick={() => setReport(h)} aria-describedby={`mh-${h.id}`}
              className="min-h-[44px] px-1 text-[12px] font-bold text-sun">{t('maint.report')}</button>
          </article>
        );
      })}

      <AssistantFab />

      <Modal open={dateOpen} onClose={() => setDateOpen(false)} tone="dark" size="sm" title={t('maint.changeDate')}
        footer={<>
          <DarkButton variant="outline" onClick={() => setDateOpen(false)}>{tc('actions.cancel')}</DarkButton>
          <DarkButton variant="sun" write onClick={handleSubmit(saveDate)}>{tc('actions.save')}</DarkButton>
        </>}>
        <form noValidate onSubmit={handleSubmit(saveDate)} className="flex flex-col gap-3">
          <p className="m-0 text-[13px] text-white/80">{t('maint.dateHelp')}</p>
          <DarkField label={t('maint.newDate')} error={errors.date?.message}>
            {(p) => <input type="date" min={tomorrow} className="field" {...p}
              {...register('date', { required: tc('form.required'), validate: (v) => v >= tomorrow || t('maint.dateFuture') })} />}
          </DarkField>
        </form>
      </Modal>

      <Modal open={!!report} onClose={() => setReport(null)} tone="dark" size="sm" title={report ? t('maint.reportTitle', { title: t(report.titleKey) }) : ''}
        footer={<>
          <DarkButton variant="outline" onClick={() => setReport(null)}>{tc('actions.close')}</DarkButton>
          <DarkButton variant="sun" onClick={() => {
            const items = t(`${report!.reportKey}.items`, { returnObjects: true });
            downloadText(`rapport-${report!.date}.txt`, [t('maint.reportTitle', { title: t(report!.titleKey) }), [active.name, dmy(report!.date), report!.tech].filter(Boolean).join(' · '), '', t(`${report!.reportKey}.summary`), '', ...(Array.isArray(items) ? items.map((x) => `- ${x}`) : [])].join('\n'));
            notify.success(t('maint.reportToast'));
          }}>{t('maint.download')}</DarkButton>
        </>}>
        {report ? (
          <div className="flex flex-col gap-3 text-[14px]">
            <div className="text-[12px] text-white/70">{active.name} · <bdi>{dmy(report.date)}</bdi>{report.tech ? <> · {report.tech}</> : null}</div>
            <p className="m-0 leading-[1.45]">{t(`${report.reportKey}.summary`)}</p>
            <ul className="m-0 ps-5 flex flex-col gap-1 text-[13px] text-white/85">
              {([] as string[]).concat(t(`${report.reportKey}.items`, { returnObjects: true }) as string | string[]).map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
