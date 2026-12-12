'use client';
import { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, DataTable, EmptyState, Field, Modal, PageHeader, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { fmtDate } from '@/lib/format';
import { update, useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { ASSIGNABLE, nameOf } from '@/mocks/tickets';
import { MES_TARGETS } from '@/mocks/planning';
import type { RoleId } from '@/types/roles';
import type { MesTarget, PlanEvent, PlanRequest } from '@/types/planning';
import type { ColumnDef } from '@tanstack/react-table';
import type { DragEvent } from 'react';
import { L, TODAY, ddmm, dow, weekDays, weekRange, useLng } from './common';

const TYPE_STYLE = {
  MES: { bg: '#edf3ff', border: '#3f65ae', fg: '#3f65ae' },
  MNT: { bg: '#e9f8f2', border: '#168760', fg: '#168760' },
};
const SLOTS: [string, string | null][] = [['08:30', '08:30 – 12:00'], ['13:30', '13:30 – 17:00'], ['08:00', null]];

/** a calendar event as written by these screens (MES planned by an installer, request planned by the exploitant) */
type ShownEvent = PlanEvent & { status?: 'pending' | 'planned' | string; createdBy?: string; techId?: string; note?: string; siteName?: string };
/** a « À planifier » row: the request with its texts resolved */
type RequestRow = PlanRequest & { siteName: string; motifText: string };
/** what is being planned: the request and the day it was dropped on (null = « Planifier… » action) */
type PlanFor = { request: RequestRow; date: string | null };

/** Planning MES/MNT — admin (read) · exploitant (plans, drag & drop) · installateur (plans a MES) */
type PlanningPageProps = { role: RoleId };
export default function PlanningPage({ role }: PlanningPageProps) {
  const { t } = useTranslation('planning');
  const lng = useLng();
  const ctx = useRoleCtx();
  const [events] = useSlice('planEvents');
  const [requests] = useSlice('planRequests');
  const [sites] = useSlice('sites');
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState('2026-12-08');
  const [detail, setDetail] = useState<ShownEvent | null>(null);
  const [mesOpen, setMesOpen] = useState(false);
  const [planFor, setPlanFor] = useState<PlanFor | null>(null); // { request, date }

  const perimeterIds = useMemo(() => new Set(ctx.perimeter.map((s) => s.id)), [ctx.perimeter]);
  const siteName = (e: { siteId: string | null; siteName?: string }) => sites.find((s) => s.id === e.siteId)?.name ?? e.siteName ?? '';
  const inScope = (x: { siteId: string | null; createdBy?: string }) => !x.siteId || perimeterIds.has(x.siteId) || x.createdBy === ctx.user?.id;
  const days = weekDays(TODAY, offset);
  const range = weekRange(days, lng);
  const dayNames = t('days.short', { returnObjects: true }) as string[];
  const visible: ShownEvent[] = events.filter(inScope);
  const reqs: RequestRow[] = requests.filter(inScope).map((r) => ({ ...r, siteName: siteName(r), motifText: L(t, r.motif) }));

  const columns = useMemo((): ColumnDef<RequestRow, unknown>[] => [
    { id: 'site', header: t('col.site'), accessorFn: (r) => r.siteName, cell: ({ row: { original: r } }) => (
      role === 'exploitant'
        ? <span draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', r.id); e.dataTransfer.effectAllowed = 'move'; }} className="cursor-grab" title={t('dragHint')}>{r.siteName}</span>
        : r.siteName) },
    { id: 'type', header: t('col.type'), accessorFn: (r) => r.type, cell: ({ row }) => <Badge className="font-bold" style={row.original.type === 'MES' ? { background: '#edf3ff', color: '#315493' } : { background: '#e9f8f2', color: '#11684a' }}>{row.original.type}</Badge> },
    { id: 'motif', header: t('col.reason'), accessorFn: (r) => r.motifText },
    { id: 'before', header: t('col.before'), accessorFn: (r) => r.before, cell: ({ row }) => ddmm(row.original.before) },
  ], [t, role]);
  const rowActions = useCallback((r: RequestRow) => [{ label: t('plan.action'), write: true, onClick: () => setPlanFor({ request: r, date: null }) }], [t]);
  const rowName = useCallback((r: RequestRow) => r.siteName, []);

  const drop = (e: DragEvent<HTMLDivElement>, date: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const r = reqs.find((x) => x.id === id);
    if (r) { setSelected(date); setPlanFor({ request: r, date }); }
  };

  return (
    <>
      <PageHeader title={t('title')} tag="P2" sub={t(`sub.${role}`)}
        actions={<>
          {role === 'installateur' ? <Button write onClick={() => setMesOpen(true)}>{t('mes.button')}</Button> : null}
          {role !== 'exploitant' ? <WeekNav onPrev={() => setOffset((o) => o - 1)} onToday={() => { setOffset(0); setSelected(TODAY); }} onNext={() => setOffset((o) => o + 1)} /> : null}
        </>} />
      {role === 'exploitant' ? <WeekNav onPrev={() => setOffset((o) => o - 1)} onToday={() => { setOffset(0); setSelected(TODAY); }} onNext={() => setOffset((o) => o + 1)} className="-mt-2" /> : null}

      <Card as="section" aria-label={t('week', range)}>
        <div className="flex flex-wrap justify-between items-center gap-2.5 mb-3">
          <h2 className="m-0 text-[17px] font-bold">{t('week', range)}</h2>
          <span className="flex gap-3.5 text-[12px]">
            <span className="inline-flex gap-1.5 items-center"><span className="w-3 h-3 rounded-[3px]" style={{ background: '#3f65ae' }} aria-hidden="true" />{t('legend.mes')}</span>
            <span className="inline-flex gap-1.5 items-center"><span className="w-3 h-3 rounded-[3px]" style={{ background: '#168760' }} aria-hidden="true" />{t('legend.mnt')}</span>
          </span>
        </div>
        <div className="overflow-x-auto"><div className="grid grid-cols-7 gap-2 min-w-[840px]">
          {days.map((d) => {
            const on = d === selected;
            const list = visible.filter((e) => e.date === d).sort((a, b) => (a.time < b.time ? -1 : 1));
            return (
              <div key={d} role="group" aria-label={`${dayNames[dow(d)]} ${d.slice(8, 10)}`} onDragOver={role === 'exploitant' ? (e) => e.preventDefault() : undefined} onDrop={role === 'exploitant' ? (e) => drop(e, d) : undefined}
                className={cx('min-h-[260px] bg-white/50 rounded-field p-2 flex flex-col gap-2', on && 'outline outline-2 outline-brand')}>
                <button type="button" onClick={() => setSelected(d)} aria-pressed={on} className={cx('text-start text-[13px] font-bold min-h-[24px]', on ? 'text-brand' : 'text-ink-2')}>{dayNames[dow(d)]} {d.slice(8, 10)}</button>
                {list.map((e) => {
                  const st = TYPE_STYLE[e.type];
                  return (
                    <button key={e.id} type="button" onClick={() => setDetail(e)} aria-label={`${e.type} ${e.time} ${siteName(e)} ${L(t, e.label)}`}
                      className="text-start rounded-[10px] p-2 text-[12px] leading-4 border-s-4 w-full" style={{ background: st.bg, borderColor: st.border }}>
                      <strong style={{ color: st.fg }}>{e.type} · {e.time}</strong>
                      <div className="font-bold">{siteName(e)}</div>
                      <div className="text-th">{L(t, e.label)}</div>
                      {e.status === 'pending' ? <div className="text-[11px] font-semibold text-[#8a5414]">{t('pendingValidation')}</div> : null}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div></div>
      </Card>

      <Card as="section" aria-label={t('toPlan')}>
        <div className="flex flex-wrap justify-between items-center gap-2.5 mb-3">
          <h2 className="m-0 text-[17px] font-bold">{t('toPlan')}</h2>
          <span className="text-[13px] text-muted">{t('requests', { count: reqs.length })}</span>
        </div>
        <DataTable className="!bg-transparent !border-0 !shadow-none !rounded-none [backdrop-filter:none]" columns={columns} data={reqs} caption={t('toPlan')} rowActions={role === 'exploitant' ? rowActions : undefined} rowName={rowName} getRowId={(r) => r.id}
          empty={<EmptyState icon="cal" title={t('noRequests')}>{t('noRequestsHint')}</EmptyState>} />
      </Card>

      <EventDetail event={detail} onClose={() => setDetail(null)} siteName={detail ? siteName(detail) : ''} role={role} />
      <MesModal open={mesOpen} onClose={() => setMesOpen(false)} />
      <PlanRequestModal ctx={planFor} defaultDate={selected} onClose={() => setPlanFor(null)} onPlanned={(d) => { setSelected(d); }} />
    </>
  );
}

type WeekNavProps = { onPrev: () => void; onToday: () => void; onNext: () => void; className?: string };
function WeekNav({ onPrev, onToday, onNext, className = '' }: WeekNavProps) {
  const { t } = useTranslation('planning');
  return (
    <div className={cx('flex gap-2', className)}>
      <Button variant="secondary" size="sm" onClick={onPrev}><span className="rtl-flip" aria-hidden="true">‹</span> {t('prevWeek')}</Button>
      <Button variant="secondary" size="sm" onClick={onToday}>{t('today')}</Button>
      <Button variant="secondary" size="sm" onClick={onNext}>{t('nextWeek')} <span className="rtl-flip" aria-hidden="true">›</span></Button>
    </div>
  );
}

type EventDetailProps = { event: ShownEvent | null; onClose: () => void; siteName: string; role: RoleId };
function EventDetail({ event: e, onClose, siteName, role }: EventDetailProps) {
  const { t } = useTranslation('planning');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const lng = useLng();
  if (!e) return <Modal open={false} onClose={onClose} title="" />;
  const canCancel = role === 'exploitant' || (role === 'installateur' && e.createdBy === ctx.user?.id);
  const cancel = () => {
    update('planEvents', (list) => list.filter((x) => x.id !== e.id));
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'Créneau annulé', target: `${e.type} ${siteName}`, detail: `${e.date} ${e.time}` });
    notify.success(t('detail.cancelled'));
    onClose();
  };
  return (
    <Modal open onClose={onClose} title={`${e.type} · ${L(t, e.label)}`} subtitle={siteName} size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.close')}</Button>{canCancel ? <Button variant="danger" write onClick={cancel}>{t('detail.cancel')}</Button> : null}</>}>
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
        <dt className="font-semibold">{t('detail.type')}</dt><dd className="m-0">{e.type === 'MES' ? t('legend.mes') : t('legend.mnt')}</dd>
        <dt className="font-semibold">{t('detail.when')}</dt><dd className="m-0"><bdi>{fmtDate(e.date, 'DD/MM/YYYY', lng)} · {e.time}</bdi></dd>
        {e.techId ? <><dt className="font-semibold">{t('detail.tech')}</dt><dd className="m-0">{nameOf(e.techId)}</dd></> : null}
        {e.note ? <><dt className="font-semibold">{t('detail.note')}</dt><dd className="m-0">{e.note}</dd></> : null}
        <dt className="font-semibold">{t('detail.status')}</dt><dd className="m-0">{e.status === 'pending' ? t('pendingValidation') : t('detail.planned')}</dd>
      </dl>
    </Modal>
  );
}

/** installateur — « Planifier une mise en service » */
type MesValues = { target: string; date: string; slot: string; team: string; notified: string; note: string };
type MesModalProps = { open: boolean; onClose: () => void };
function MesModal({ open, onClose }: MesModalProps) {
  const { t } = useTranslation('planning');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<MesValues>({ defaultValues: { target: MES_TARGETS[0].value, date: '2026-12-10', slot: SLOTS[0][0], team: 'aide', notified: 'yes', note: '' } });
  const onSubmit = (v: MesValues) => {
    const tg = MES_TARGETS.find((x) => x.value === v.target)!;
    update('planEvents', (list) => [...list, { id: `ev-${list.length + 1}-${v.date}`, date: v.date, time: v.slot, type: 'MES', siteId: tg.siteId, siteName: tg.name, label: '@fx.mes', status: 'pending', createdBy: ctx.user?.id, note: v.note.trim() }]);
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'MES planifiée', target: tg.name, detail: `${v.date} ${v.slot}` });
    notify.success(t('mes.done', { site: tg.name }));
    reset();
    onClose();
  };
  const optLabel = (x: MesTarget) => (x.ext ? t('mes.targetExt', { name: x.name, ext: x.ext }) : t('mes.targetNew', { name: x.name, kwc: x.kwc, phase: t(`phase.${x.phase}`) }));
  return (
    <Modal open={open} onClose={onClose} title={t('mes.title')} subtitle={t('mes.sub', { org: ctx.org?.name })} size="md"
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="mes-form">{t('mes.submit')}</Button></>}>
      <form id="mes-form" noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap gap-3">
        <Field className="flex-[1_1_100%]" label={t('mes.site')} required error={errors.target?.message}>
          <select className="field" {...register('target', { required: t('mes.errors.site') })}>
            {MES_TARGETS.map((x) => <option key={x.value} value={x.value}>{optLabel(x)}</option>)}
          </select>
        </Field>
        <Field className="flex-[1_1_200px]" label={t('mes.date')} required error={errors.date?.message}>
          <input type="date" className="field" min="2026-12-07" {...register('date', { required: t('mes.errors.date'), validate: (v) => v >= '2026-12-07' || t('mes.errors.past') })} />
        </Field>
        <Field className="flex-[1_1_200px]" label={t('mes.slot')}>
          <select className="field" {...register('slot')}>
            {SLOTS.map(([v, label]) => <option key={v} value={v}>{label || t('mes.fullDay')}</option>)}
          </select>
        </Field>
        <Field className="flex-[1_1_200px]" label={t('mes.team')}>
          <select className="field" {...register('team')}>
            <option value="aide">{t('mes.teamHelp', { name: ctx.user?.name })}</option>
            <option value="seul">{t('mes.teamAlone', { name: ctx.user?.name })}</option>
          </select>
        </Field>
        <Field className="flex-[1_1_200px]" label={t('mes.notified')}>
          <select className="field" {...register('notified')}>
            <option value="yes">{t('mes.notifiedYes')}</option>
            <option value="no">{t('mes.notifiedNo')}</option>
          </select>
        </Field>
        <Field className="flex-[1_1_100%]" label={t('mes.remarks')}>
          <textarea className="field" rows={3} placeholder={t('mes.remarksPh')} {...register('note')} />
        </Field>
        <div className="flex-[1_1_100%] bg-brand-soft text-brand-dark rounded-field px-3.5 py-2.5 text-[13px] leading-[19px]">{t('mes.hint')}</div>
      </form>
    </Modal>
  );
}

/** exploitant — drop / « Planifier… » a request: choose date, time and technician */
type PlanRequestValues = { date: string; time: string; tech: string };
type PlanRequestModalProps = { ctx: PlanFor | null; defaultDate: string; onClose: () => void; onPlanned: (date: string) => void };
function PlanRequestModal({ ctx: pf, defaultDate, onClose, onPlanned }: PlanRequestModalProps) {
  const { t } = useTranslation('planning');
  const { t: tc } = useTranslation('common');
  const actx = useRoleCtx();
  const { register, handleSubmit, formState: { errors } } = useForm<PlanRequestValues>({ values: pf ? { date: pf.date || defaultDate, time: '09:00', tech: ASSIGNABLE[0].id } : undefined });
  if (!pf) return <Modal open={false} onClose={onClose} title="" />;
  const r = pf.request;
  const submit = (v: PlanRequestValues) => {
    update('planEvents', (list) => [...list, { id: `ev-${list.length + 1}-${v.date}`, date: v.date, time: v.time, type: r.type, siteId: r.siteId, label: r.motif, techId: v.tech, status: 'planned' }]);
    update('planRequests', (list) => list.filter((x) => x.id !== r.id));
    logAudit({ actor: actx.user?.name, role: actx.role, action: 'Demande planifiée', target: r.siteName, detail: `${v.date} ${v.time} · ${nameOf(v.tech)}` });
    notify.success(t('plan.done', { site: r.siteName, name: nameOf(v.tech) }));
    onPlanned(v.date);
    onClose();
  };
  return (
    <Modal open onClose={onClose} title={t('plan.title')} subtitle={`${r.siteName} · ${r.motifText}`} size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="plan-req-form">{t('plan.submit')}</Button></>}>
      <form id="plan-req-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <Field label={t('plan.date')} required error={errors.date?.message}>
          <input type="date" className="field" {...register('date', { required: t('plan.errors.date'), validate: (v) => v >= TODAY || t('mes.errors.past') })} />
        </Field>
        <Field label={t('plan.time')} required error={errors.time?.message}>
          <input type="time" className="field" {...register('time', { required: t('plan.errors.time') })} />
        </Field>
        <Field label={t('plan.tech')} required error={errors.tech?.message}>
          <select className="field" {...register('tech', { required: t('plan.errors.tech') })}>
            <option value="">{t('plan.techPlaceholder')}</option>
            {ASSIGNABLE.map((a) => <option key={a.id} value={a.id}>{nameOf(a.id)}</option>)}
          </select>
        </Field>
        <p className="m-0 text-[12px] text-muted">{t('plan.before', { date: ddmm(r.before) })}</p>
      </form>
    </Modal>
  );
}
