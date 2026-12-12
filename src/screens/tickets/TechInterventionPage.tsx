'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, EmptyState, Field, Modal, Notice, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { NOW, NOW_ISO } from '@/lib/clock';
import { update, useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { PARTS } from '@/mocks/tickets';
import type { Job, JobCheckItem, Severity, Ticket } from '@/types/tickets';
import TechHead from './TechHead';
import { useTicketActions } from './actions';
import { L, fmtHM, useLng } from './common';

const SEV: Record<Severity | 'maintenance', [string, string]> = { critical: ['#fff0f1', '#c3454e'], major: ['#fff5e6', '#a8661a'], minor: ['#fff7dc', '#7a5a00'], info: ['#edf3ff', '#315493'], maintenance: ['#e9f8f2', '#168760'] };
const PHOTO_POS = ['60% 40%', '90% 80%', '20% 30%', '50% 70%', '10% 60%'];
const patchJob = (id: string, fn: (j: Job) => Job) => update('jobs', (list) => list.map((j) => (j.id === id ? fn(j) : j)));
const pad = (n: number) => String(n).padStart(2, '0');

type SectionProps = { title: ReactNode; aside?: ReactNode; children?: ReactNode; className?: string };
function Section({ title, aside, children, className = '' }: SectionProps) {
  return (
    <section className={cx('glass !rounded-[20px] p-4 flex flex-col gap-3', className)}>
      <div className="flex justify-between items-center"><h2 className="m-0 text-[16px] font-bold">{title}</h2>{aside}</div>
      {children}
    </section>
  );
}

/** Technician — intervention full screen: checklist, photos, parts, report, close */
type TechInterventionPageProps = { params?: Record<string, string> };
export default function TechInterventionPage({ params }: TechInterventionPageProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const lng = useLng();
  const ctx = useRoleCtx();
  const me = ctx.user?.id;
  const actions = useTicketActions();
  const [jobs] = useSlice('jobs');
  const [tickets] = useSlice('tickets');
  const [sites] = useSlice('sites');
  const job = jobs.find((j) => j.id === params?.interventionId);
  const tk = job?.ticketId ? tickets.find((x) => x.id === job.ticketId) : null;
  const site = sites.find((s) => s.id === job?.siteId);
  const [extra, setExtra] = useState(0);
  const [adding, setAdding] = useState(false);
  const [reassigning, setReassigning] = useState(false);
  useEffect(() => { const id = setInterval(() => setExtra((e) => e + 30), 30000); return () => clearInterval(id); }, []);
  const { register, handleSubmit, formState: { errors } } = useForm<{ report: string }>({ values: { report: job?.report || '' } });

  if (!job) return <div className="p-4"><EmptyState icon="wrench" title={t('job.notFound')} action={<Button href="/v2/technicien" variant="secondary">{t('job.back')}</Button>} /></div>;

  const started = job.status !== 'planned';
  const closed = job.status === 'closed';
  const done = job.checklist.filter((c) => c.done).length;
  const left = job.checklist.length - done;
  const missingPhotos = Math.max(0, job.minPhotos - job.photos.length);
  const canClose = started && !closed && left === 0 && missingPhotos === 0;
  const sevKey = tk?.severity || 'maintenance';
  const [sevBg, sevFg] = SEV[sevKey];
  const startMs = job.startedAt ? new Date(job.startedAt).getTime() : null;
  const endMs = closed ? new Date(job.closedAt!).getTime() : NOW.getTime() + extra * 1000;
  const mins = startMs ? Math.max(0, Math.floor((endMs - startMs) / 60000)) : 0;
  const timer = `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
  const nowHM = fmtHM(NOW_ISO, lng);

  const toggle = (c: JobCheckItem) => patchJob(job.id, (j) => ({ ...j, checklist: j.checklist.map((x) => (x.id === c.id ? { ...x, done: !x.done, sub: !x.done ? t('job.doneAt', { time: nowHM }) : (x as JobCheckItem & { originalSub?: string | null }).originalSub ?? null } : x)) }));
  const addPhoto = () => patchJob(job.id, (j) => ({ ...j, photos: [...j.photos, { id: `p${j.photos.length + 1}`, pos: PHOTO_POS[j.photos.length % PHOTO_POS.length], label: '@fx.photoNew' }] }));
  const setQty = (pid: string, d: number) => patchJob(job.id, (j) => ({ ...j, parts: j.parts.map((p) => (p.id === pid ? { ...p, qty: p.qty + d } : p)).filter((p) => p.qty > 0) }));
  const addPart = (pid: string) => {
    const def = PARTS.find((p) => p.id === pid)!;
    patchJob(job.id, (j) => (j.parts.some((p) => p.id === pid) ? { ...j, parts: j.parts.map((p) => (p.id === pid ? { ...p, qty: p.qty + 1 } : p)) } : { ...j, parts: [...j.parts, { id: pid, label: def.label, qty: 1 }] }));
    setAdding(false);
    notify.success(t('job.partAdded', { part: L(t, def.label) }));
  };
  const start = () => {
    patchJob(job.id, (j) => ({ ...j, status: 'in_progress', startedAt: NOW_ISO }));
    if (tk) actions.take(tk.id, me);
    notify.success(t('job.started'));
  };
  const close = ({ report }: { report: string }) => {
    const minsTotal = mins;
    patchJob(job.id, (j) => ({ ...j, status: 'closed', closedAt: NOW_ISO, report }));
    if (tk) actions.close(tk.id, report);
    update('interventions', (list) => [{
      id: `INT-2026-${326 + list.length}`, ref: `INT-2026-${326 + list.length}`, date: '2026-12-07', from: fmtHM(job.startedAt, 'fr'), to: nowHM, siteId: job.siteId,
      motif: tk?.title || '@fx.maintenance', tech: me, techName: null, status: 'done',
      report: { motif: tk?.title || '@fx.maintenance', finding: report, duration: t('job.durationFmt', { h: Math.floor(minsTotal / 60), m: pad(minsTotal % 60) }), result: null, photos: job.photos.length },
    }, ...list]);
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'Intervention clôturée', target: job.id, detail: tk?.ref || '' });
    notify.success(t('job.closedToast'));
  };

  return (
    <>
      <TechHead className="!gap-3 !pt-[18px] !pb-5">
        <div className="flex items-center justify-between">
          <Link href="/v2/technicien/alarmes" className="!text-white no-underline font-semibold text-[14px] min-h-touch flex items-center"><span className="rtl-flip" aria-hidden="true">‹</span>&nbsp;{t('job.back')}</Link>
          <span className="text-[12px] text-[#c8d3ea]">{tk?.ref || job.id.toUpperCase()}</span>
        </div>
        <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-[12px] font-bold" style={{ background: sevBg, color: sevFg }}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />{sevKey === 'maintenance' ? t('job.maintenance') : t(`severity.${sevKey}`)}
        </span>
        <h1 className="m-0 text-[22px] leading-7 font-extrabold">{tk ? L(t, tk.title) : t('job.maintenanceTitle')}</h1>
        <div className="text-[13px] text-[#c8d3ea] leading-[19px]">{site?.name} · {job.client}<br />{L(t, job.device)} · SN {job.sn}</div>
        <div className="flex gap-2">
          <div className="flex-1 bg-white/10 rounded-field px-3 py-2.5"><div className="text-[11px] text-[#c8d3ea]">{t('job.duration')}</div><div className="text-[20px] font-extrabold tabular-nums" dir="ltr">{timer}</div></div>
          <div className="flex-1 bg-white/10 rounded-field px-3 py-2.5"><div className="text-[11px] text-[#c8d3ea]">{t('job.status')}</div><div className="text-[15px] font-bold pt-[3px]">{t(`job.state.${job.status}`)}</div></div>
        </div>
      </TechHead>

      <div className="px-4 pt-4 pb-[150px] flex flex-col gap-3.5">
        <Section title={t('job.checklist')} aside={<span className={cx('text-[12px] font-bold', left ? 'text-[#a8661a]' : 'text-ok')}><bdi>{done} / {job.checklist.length}</bdi></span>} className="!gap-1">
          {job.checklist.map((c) => (
            <label key={c.id} className="flex gap-3 items-start py-2.5 border-t border-line min-h-touch cursor-pointer">
              <input type="checkbox" checked={c.done} disabled={!started || closed || ctx.readOnly} onChange={() => toggle(c)} className="w-[22px] h-[22px] m-0 flex-none accent-[#168760]" />
              <span className="flex-1 text-[14px] leading-5">{L(t, c.label)}
                <span className={cx('block text-[12px]', c.done ? 'text-ok' : 'text-danger')}>{c.done ? L(t, c.sub) : t('job.required')}</span>
              </span>
            </label>
          ))}
        </Section>

        <Section title={t('job.photos')} aside={<span className="text-[12px] text-muted">{t('job.photosCount', { n: job.photos.length, min: job.minPhotos })}</span>}>
          <div className="grid grid-cols-3 gap-2">
            {job.photos.map((p) => <div key={p.id} role="img" aria-label={L(t, p.label)} className="aspect-square rounded-chip bg-cover" style={{ backgroundImage: 'url(/img/solar-side.jpg)', backgroundPosition: p.pos }} />)}
            {!closed ? <Button write variant="ghost" onClick={addPhoto} disabled={!started} className="!h-auto aspect-square !rounded-chip !border-2 !border-dashed !border-brand bg-white/45 !font-bold !text-[13px]">{t('job.addPhoto')}</Button> : null}
          </div>
        </Section>

        <Section title={t('job.parts')} className="!gap-2.5">
          {job.parts.map((p) => (
            <div key={p.id} className="flex justify-between items-center bg-white/45 rounded-field p-3">
              <span className="text-[14px]">{L(t, p.label)}</span>
              <span className="flex items-center gap-2.5">
                <Button write variant="secondary" disabled={closed} onClick={() => setQty(p.id, -1)} aria-label={t('job.less')} className="!w-11 !h-11 !p-0 !rounded-chip">−</Button>
                <strong><bdi>{p.qty}</bdi></strong>
                <Button write variant="secondary" disabled={closed} onClick={() => setQty(p.id, 1)} aria-label={t('job.more')} className="!w-11 !h-11 !p-0 !rounded-chip">+</Button>
              </span>
            </div>
          ))}
          {!job.parts.length ? <p className="m-0 text-[13px] text-muted">{t('job.noParts')}</p> : null}
          {!closed ? <Button write variant="ghost" onClick={() => setAdding(true)} className="!h-11 !border !border-dashed !border-brand bg-white !font-semibold">{t('job.addPart')}</Button> : null}
        </Section>

        <form id="close-job" noValidate onSubmit={handleSubmit(close)} className="glass !rounded-[20px] p-4 flex flex-col gap-2">
          <Field label={t('job.report')} labelClassName="!text-[16px] !font-bold" error={errors.report?.message}>
            <textarea className="field !rounded-field" rows={3} readOnly={closed} disabled={ctx.readOnly}
              {...register('report', { required: t('job.errors.report'), minLength: { value: 10, message: tc('form.minLength', { count: 10 }) },
                onBlur: (e) => patchJob(job.id, (j) => ({ ...j, report: e.target.value })) })} />
          </Field>
        </form>

        {!closed && started ? (
          job.reassign
            ? <Notice tone="warn">{t('job.reassignSent')}</Notice>
            : <button type="button" onClick={() => setReassigning(true)} disabled={ctx.readOnly} title={ctx.readOnly ? tc('readOnly') : undefined} className="text-center text-[14px] font-semibold text-[#a8661a] underline py-3 min-h-touch disabled:opacity-50">{t('job.reassign')}</button>
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-phone z-50 bg-white/[.96] backdrop-blur-[20px] border-t border-white/70 px-4 pt-3 pb-[22px] flex flex-col gap-1.5">
        {closed ? (
          <>
            <Notice tone="ok">{t('job.closedAt', { time: fmtHM(job.closedAt, lng) })}</Notice>
            <Button href="/v2/technicien/alarmes" variant="secondary" className="!h-[52px] !text-[16px]">{t('job.back')}</Button>
          </>
        ) : !started ? (
          <Button write onClick={start} className="!h-[52px] !rounded-field !text-[16px] !font-bold">{t('job.start')}</Button>
        ) : (
          <>
            <Button write type="submit" form="close-job" disabled={!canClose} className="!h-[52px] !rounded-field !text-[16px] !font-bold">{t('job.close')}</Button>
            <span className="text-[12px] text-muted text-center">{left > 0 ? t('job.hintChecklist', { count: left }) : missingPhotos > 0 ? t('job.hintPhotos', { count: missingPhotos }) : t('job.hintReady')}</span>
          </>
        )}
      </div>

      <Modal open={adding} onClose={() => setAdding(false)} title={t('job.addPart')} size="sm">
        <ul className="list-none m-0 p-0 flex flex-col gap-2">
          {PARTS.map((p) => (
            <li key={p.id}><button type="button" onClick={() => addPart(p.id)} className="w-full min-h-touch px-4 rounded-field border border-line bg-white text-start text-[14px] font-semibold">{L(t, p.label)}</button></li>
          ))}
        </ul>
      </Modal>
      <ReassignModal open={reassigning} onClose={() => setReassigning(false)} job={job} tk={tk} />
    </>
  );
}

type ReassignModalProps = { open: boolean; onClose: () => void; job: Job; tk: Ticket | null | undefined };
function ReassignModal({ open, onClose, job, tk }: ReassignModalProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ reason: string }>({ defaultValues: { reason: '' } });
  useEffect(() => { if (open) reset({ reason: '' }); }, [open, reset]);
  const submit = ({ reason }: { reason: string }) => {
    patchJob(job.id, (j) => ({ ...j, reassign: { reason, at: NOW_ISO } }));
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'Réaffectation demandée', target: tk?.ref || job.id, detail: reason });
    notify.success(t('job.reassignDone'));
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={t('job.reassign')} subtitle={t('job.reassignSub')} size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="reassign-form">{t('job.reassignSubmit')}</Button></>}>
      <form id="reassign-form" noValidate onSubmit={handleSubmit(submit)}>
        <Field label={t('job.reassignReason')} required error={errors.reason?.message}>
          <textarea className="field" rows={3} {...register('reason', { required: tc('form.reason') })} />
        </Field>
      </form>
    </Modal>
  );
}
