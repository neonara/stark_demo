'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Field, notify } from '@/components/ui';
import { useSlice } from '@/mocks/store';
import type { RoleId } from '@/types/roles';
import type { Ticket, TicketEvent } from '@/types/tickets';
import { ASSIGNABLE, nameOf } from '@/mocks/tickets';
import { SevBadge, StatusPill } from './parts';
import { CloseTicketModal } from './TicketModals';
import { useTicketActions } from './actions';
import { L, minutesSince, useAge, useLng, fmtHM, fmtDM, isOpen } from './common';

/** one line of the timeline: « Alarme reçue · 12:33 » + optional grey sub-line */
/** a ticket as shown in the panel (tickets created from the app also carry the typed description) */
type PanelTicket = Ticket & { description?: string };

type TimelineItemProps = { ev: TicketEvent & { by?: string }; tk: PanelTicket; lng: string };
function TimelineItem({ ev, tk, lng }: TimelineItemProps) {
  const { t } = useTranslation('tickets');
  const hm = fmtHM(ev.at, lng);
  const label = {
    alarm: t('tl.alarm'),
    opened: tk.source === 'alarm' ? t('tl.openedAuto') : ev.by ? t('tl.openedBy', { name: ev.by }) : t('tl.opened'),
    assigned: t('tl.assigned', { name: (ev.who ? nameOf(ev.who) : null) || '—' }),
    started: t('tl.started', { name: (ev.who ? nameOf(ev.who) : null) || '—' }),
    planned: t('tl.planned'),
    waiting: t('tl.waiting'),
    closed: t('tl.closed'),
  }[ev.k];
  return (
    <li className="text-[13px]">
      <strong>{label}</strong> · {hm}
      {ev.sub ? <><br /><span className="text-muted text-[12px]">{L(t, ev.sub)}</span></> : null}
    </li>
  );
}


type AssignValues = { tech: string; note: string };
function AssignForm({ tk }: { tk: PanelTicket }) {
  const { t } = useTranslation('tickets');
  const actions = useTicketActions();
  const { register, handleSubmit, formState: { errors } } = useForm<AssignValues>({ defaultValues: { tech: tk.assignee && ASSIGNABLE.some((a) => a.id === tk.assignee) ? tk.assignee : ASSIGNABLE[0].id, note: L(t, tk.note) || '' } });
  const onAssign = ({ tech, note }: AssignValues) => {
    actions.assign(tk.id, tech, note);
    notify.success(t('assign.done', { ref: tk.ref, name: nameOf(tech) }));
  };
  return (
    <form noValidate onSubmit={handleSubmit(onAssign)} className="flex flex-col gap-3.5">
      <Field label={`${t('assign.to')} `} required error={errors.tech?.message}>
        <select className="field !h-12" {...register('tech', { required: t('assign.error') })}>
          <option value="">{t('assign.placeholder')}</option>
          {ASSIGNABLE.map((a) => (
            <option key={a.id} value={a.id}>{nameOf(a.id)} · {a.avail === 'busy' ? t('assign.busy', { time: a.freeAt }) : t('assign.free')}</option>
          ))}
        </select>
      </Field>
      <Field label={t('assign.note')}>
        <textarea className="field" rows={2} {...register('note')} />
      </Field>
      <Button write type="submit" className="!h-[46px] !font-bold">{tk.assignee ? t('assign.reassign') : t('assign.submit')}</Button>
    </form>
  );
}

function CommentForm({ tk }: { tk: PanelTicket }) {
  const { t } = useTranslation('tickets');
  const actions = useTicketActions();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ text: string }>({ defaultValues: { text: '' } });
  const onComment = ({ text }: { text: string }) => {
    actions.comment(tk.id, text.trim());
    reset({ text: '' });
    notify.success(t('comment.done'));
  };
  return (
    <form noValidate onSubmit={handleSubmit(onComment)} className="flex flex-col gap-2">
      <Field label={t('comment.label')} error={errors.text?.message} labelClassName="sr-only">
        <textarea className="field" rows={2} placeholder={t('comment.placeholder')} {...register('text', { validate: (v) => v.trim().length > 0 || t('comment.error') })} />
      </Field>
      <div><Button write type="submit" variant="secondary" size="sm">{t('comment.submit')}</Button></div>
    </form>
  );
}

/**
 * Ticket detail: header, description, timeline, [assignment form for the exploitant], comments, close.
 * Used as the right-hand panel (exploitant) and inside the drawer (admin / installateur).
 */
type TicketPanelProps = { ticket: PanelTicket; role: RoleId; onClosed?: () => void };
export default function TicketPanel({ ticket: tk, role, onClosed }: TicketPanelProps) {
  const { t } = useTranslation('tickets');
  const lng = useLng();
  const age = useAge();
  const actions = useTicketActions();
  const [sites] = useSlice('sites');
  const [closing, setClosing] = useState(false);
  const site = sites.find((s) => s.id === tk.siteId);
  const open = isOpen(tk);
  const canAssign = role === 'exploitant' && open;
  const canClose = (role === 'exploitant' || role === 'admin') && open;
  const detail = [site?.name, L(t, tk.device), L(t, tk.info)].filter(Boolean).join(' · ');

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex justify-between items-center gap-2 flex-wrap">
        <span className="flex gap-2 items-center"><SevBadge severity={tk.severity} /><StatusPill status={tk.status} view={role === 'exploitant' ? 'exploitant' : 'office'} /></span>
        <span className="text-[12px] text-muted">{tk.ref}</span>
      </div>
      <h2 className="m-0 text-[19px] font-bold">{L(t, tk.title)}{role === 'installateur' && tk.warranty ? ` ${t('warranty')}` : ''}</h2>
      <div className="text-[13px] text-ink-2 leading-5">
        {detail}
        {tk.description ? <><br />{tk.description}</> : null}
        {tk.severity === 'critical' ? <><br />{t('detail.criticalRule')}</> : null}
      </div>
      <ol className="list-none m-0 p-0 ps-3.5 flex flex-col gap-3 border-s-2 border-line">
        {tk.events.map((ev, i) => <TimelineItem key={i} ev={ev} tk={tk} lng={lng} />)}
        {tk.status === 'new' ? <li className="text-[13px] text-danger"><strong>{t('tl.unassigned')}</strong> {t('tl.since', { age: age(minutesSince(tk.openedAt)) })}</li> : null}
        {tk.status === 'planned' && tk.plannedFor ? <li className="text-[13px] text-ink-2">{t('tl.plannedFor', { date: fmtDM(tk.plannedFor, lng) })}</li> : null}
      </ol>

      {canAssign ? <AssignForm key={`a-${tk.id}`} tk={tk} /> : null}

      {canClose ? (
        <div className="flex gap-2 flex-wrap">
          {tk.status !== 'waiting' && role === 'exploitant' ? <Button variant="secondary" write size="sm" onClick={() => { actions.hold(tk.id, t('hold.reason')); notify.info(t('hold.done', { ref: tk.ref })); }}>{t('hold.button')}</Button> : null}
          <Button variant="secondary" write size="sm" onClick={() => setClosing(true)}>{t('close.button')}</Button>
        </div>
      ) : null}
      <CloseTicketModal open={closing} onClose={() => setClosing(false)} ticket={tk} onClosed={onClosed} />

      <section aria-label={t('comment.title')} className="border-t border-line pt-3 flex flex-col gap-2.5">
        <h3 className="m-0 text-[14px] font-bold">{t('comment.title')}</h3>
        {tk.comments.length ? (
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {tk.comments.map((c) => (
              <li key={c.id} className="text-[13px] bg-white/60 border border-line rounded-chip px-3 py-2">
                <div className="text-[12px] text-muted"><strong className="text-ink">{c.by}</strong> · {fmtHM(c.at, lng)}</div>
                <div>{c.text}</div>
              </li>
            ))}
          </ul>
        ) : <p className="m-0 text-[12px] text-muted">{t('comment.none')}</p>}
        <CommentForm key={`c-${tk.id}`} tk={tk} />
      </section>
      {!open ? <p className="m-0 text-[12px] text-muted">{t('detail.closedOn', { date: fmtDM(tk.closedAt, lng) })}</p> : null}
    </div>
  );
}
