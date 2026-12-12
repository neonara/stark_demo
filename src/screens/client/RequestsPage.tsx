'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { ClientRequest } from '@/types/client';
import { EmptyState, Modal, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { NOW_ISO } from '@/lib/clock';
import { REQUEST_STEPS, createRequest } from '@/mocks/client';
import { dmy } from '../_shared/phoneFormat';
import { ReportProblemModal } from './ReportProblem';
import { AssistantFab, DarkButton, DarkField, HOME, PageHead, Pill, txt, useClient } from './ui';

const glass = 'bg-white/10 border border-white/[.18] backdrop-blur-[18px]';
const CATEGORIES = ['production', 'inverter', 'bill', 'other'];
const isClosed = (r: ClientRequest) => r.status === 'resolved' || r.status === 'closed';

/** vertical timeline of a request (Nouvelle → Guide envoyé → Affectée → En cours → Résolue → Clôturée) */
function Timeline({ req }: { req: ClientRequest }) {
  const { t } = useTranslation('client');
  return (
    <ol className="list-none m-0 p-0 flex flex-col">
      {REQUEST_STEPS.map((key, i) => {
        const finished = isClosed(req) ? i <= req.current : false;
        const done = i < req.current || finished;
        const current = i === req.current && !finished;
        const s = req.steps[key];
        return (
          <li key={key} className="flex gap-3" aria-current={current ? 'step' : undefined}>
            <span className="flex flex-col items-center flex-none">
              <span className={cx('w-3.5 h-3.5 rounded-full border-2 mt-[3px]', done ? 'bg-[#2fb985] border-[#2fb985]' : current ? 'bg-sun border-sun' : 'border-white/35')} />
              {i < REQUEST_STEPS.length - 1 ? <span className={cx('w-0.5 flex-1 min-h-[22px]', done ? 'bg-[#2fb985]' : 'bg-white/20')} /> : null}
            </span>
            <span className="pb-3 leading-[1.35]">
              <span className={cx('block font-bold text-[14px]', done || current ? 'text-white' : 'text-white/55')}>{t(`requests.steps.${key}`)}</span>
              <span className="text-[12px] text-white/70">{s && (done || current) ? <><bdi>{s.time}</bdi> · {t(s.noteKey, { tech: s.tech })}</> : '—'}</span>
            </span>
            <span className="sr-only">{done ? t('requests.stepDone') : current ? t('requests.stepCurrent') : t('requests.stepTodo')}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Client — Mes demandes (P2): open requests with timeline, previous requests, « + Nouvelle demande » (works). */
export default function RequestsPage() {
  const { t } = useTranslation('client');
  const { t: tc } = useTranslation('common');
  const { c, active } = useClient();
  const [creating, setCreating] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [detail, setDetail] = useState<ClientRequest | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { category: 'production', description: '' } });
  const mine = c.requests.filter((r) => r.installationId === active.id);
  const open = mine.filter((r) => !isClosed(r));
  const previous = mine.filter(isClosed);
  const when = (r: ClientRequest) => (r.openedOn === NOW_ISO.slice(0, 10) ? t('requests.today') : dmy(r.openedOn));

  const submit = ({ category, description }: { category: string; description: string }) => {
    const id = createRequest({ installationId: active.id, category, title: t(`requests.categories.${category}`), description: description.trim() });
    setCreating(false);
    reset({ category: 'production', description: '' });
    notify.success(t('requests.created', { id }));
  };

  return (
    <>
      <PageHead sub={t('requests.head', { name: active.name })} title={t('requests.title')} />
      <DarkButton variant="sun" write onClick={() => setCreating(true)} className="!min-h-[50px] !rounded-[16px] !text-[15px]">{t('requests.new')}</DarkButton>

      <DarkButton variant="glass" write onClick={() => setReporting(true)} className="!min-h-[50px] !rounded-[16px] !text-[15px]">{t('report.button')}</DarkButton>

      {mine.length === 0 ? <EmptyState tone="dark" icon="ticket" title={t('requests.emptyTitle')}>{t('requests.emptyText')}</EmptyState> : null}

      {open.map((r) => (
        <section key={r.id} aria-label={r.id} className={cx('rounded-[24px] p-[18px] flex flex-col gap-3', glass)}>
          <div className="flex justify-between items-center gap-2">
            <span className="text-[12px] text-white/70"><bdi>{r.id}</bdi> · {when(r)}</span>
            <Pill tone="sun">{t(`requests.status.${r.status}`)}</Pill>
          </div>
          <h2 className="m-0 text-[18px] font-extrabold">{txt(t, r.titleKey, r.title)}</h2>
          {r.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.photo} alt={t('report.attached')} className="w-full max-h-[180px] object-cover rounded-[14px] border border-white/20" />
          ) : null}
          <Timeline req={r} />
          {r.techRequested ? <div role="status" className="text-[12px] font-semibold text-[#9fe3c4]">{t('requests.techRequested')}</div> : null}
          {r.hasGuide ? <Link href={`${HOME}/alerte`} className="font-bold text-[14px] inline-flex items-center gap-1">{t('requests.guide')} <span aria-hidden="true" className="rtl-flip">›</span></Link> : null}
        </section>
      ))}

      {previous.length ? <h2 className="mt-1.5 mx-1 mb-0 text-[15px] font-bold text-white/85">{t('requests.previous')}</h2> : null}
      {previous.map((r) => (
        <button key={r.id} type="button" onClick={() => setDetail(r)} className={cx('rounded-[20px] px-4 py-3.5 flex gap-3 items-center text-start text-white w-full min-h-[44px]', glass)}>
          <span className="flex-1 leading-[1.35]">
            <span className="block font-bold">{txt(t, r.titleKey, r.title)}</span>
            <span className="text-[12px] text-white/[.72]"><bdi>{dmy(r.openedOn)}</bdi>{r.subKey ? <> · {t(r.subKey, { org: r.subOrg })}</> : null}</span>
          </span>
          <Pill tone="green">{t(`requests.status.${r.status}`)}</Pill>
        </button>
      ))}

      <AssistantFab />
      <ReportProblemModal open={reporting} onClose={() => setReporting(false)} />

      <Modal open={creating} onClose={() => setCreating(false)} tone="dark" size="sm" title={t('requests.newTitle')}
        footer={<>
          <DarkButton variant="outline" onClick={() => setCreating(false)}>{tc('actions.cancel')}</DarkButton>
          <DarkButton variant="sun" write onClick={handleSubmit(submit)}>{t('requests.send')}</DarkButton>
        </>}>
        <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
          <p className="m-0 text-[13px] text-white/80">{t('requests.newHelp', { name: active.name })}</p>
          <DarkField label={t('requests.category')}>
            {(p) => (
              <select className="field" {...p} {...register('category')}>
                {CATEGORIES.map((k) => <option key={k} value={k}>{t(`requests.categories.${k}`)}</option>)}
              </select>
            )}
          </DarkField>
          <DarkField label={t('requests.description')} error={errors.description?.message}>
            {(p) => (
              <textarea rows={4} className="field" placeholder={t('requests.descriptionPh')} {...p}
                {...register('description', { required: tc('form.required'), minLength: { value: 10, message: tc('form.minLength', { count: 10 }) } })} />
            )}
          </DarkField>
        </form>
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} tone="dark" size="sm" title={detail ? txt(t, detail.titleKey, detail.title) : ''}
        footer={<DarkButton variant="outline" onClick={() => setDetail(null)}>{tc('actions.close')}</DarkButton>}>
        {detail ? (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center gap-2 text-[12px] text-white/70">
              <span><bdi>{detail.id}</bdi> · <bdi>{dmy(detail.openedOn)}</bdi></span>
              <Pill tone="green">{t(`requests.status.${detail.status}`)}</Pill>
            </div>
            <Timeline req={detail} />
          </div>
        ) : null}
      </Modal>
    </>
  );
}
