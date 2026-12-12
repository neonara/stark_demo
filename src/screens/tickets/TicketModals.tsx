'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Modal, Button, Field, notify } from '@/components/ui';
import type { RoleId } from '@/types/roles';
import type { Site } from '@/types/core';
import type { Severity, Ticket } from '@/types/tickets';
import { SEVERITIES } from './common';
import { useTicketActions } from './actions';

/** focus the first invalid field (react-hook-form already does it for registered inputs) */
const firstErrorFocus = { shouldFocusError: true };

/** « + Signaler un problème » (admin / installateur) · « + Ouvrir un ticket » (exploitant) */
type CreateTicketValues = { siteId: string; severity: Severity; title: string; description: string };
type CreateTicketModalProps = {
  open: boolean;
  onClose: () => void;
  sites: Pick<Site, 'id' | 'name'>[];
  role: RoleId;
  onCreated?: (tk: Ticket) => void;
};
export function CreateTicketModal({ open, onClose, sites, role, onCreated }: CreateTicketModalProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const actions = useTicketActions();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateTicketValues>({ defaultValues: { siteId: '', severity: 'minor', title: '', description: '' }, ...firstErrorFocus });
  useEffect(() => { if (open) reset({ siteId: '', severity: 'minor', title: '', description: '' }); }, [open, reset]);
  const submit = (v: CreateTicketValues) => {
    const tk = actions.create(v);
    notify.success(t('create.done', { ref: tk.ref }));
    onCreated?.(tk);
    onClose();
  };
  const heading = role === 'exploitant' ? t('create.titleOpen') : t('create.titleReport');
  return (
    <Modal open={open} onClose={onClose} title={heading} subtitle={t('create.sub')}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button>
        <Button write type="submit" form="create-ticket-form">{role === 'exploitant' ? t('create.submitOpen') : t('create.submitReport')}</Button>
      </>}>
      <form id="create-ticket-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <Field label={t('create.site')} required error={errors.siteId?.message}>
          <select className="field" {...register('siteId', { required: t('create.errors.site') })}>
            <option value="">{t('create.sitePlaceholder')}</option>
            {sites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </Field>
        <Field label={t('create.severity')} required error={errors.severity?.message}>
          <select className="field" {...register('severity', { required: t('create.errors.severity') })}>
            {SEVERITIES.map((s) => <option key={s} value={s}>{t(`severity.${s}`)}</option>)}
          </select>
        </Field>
        <Field label={t('create.subject')} required error={errors.title?.message}>
          <input className="field" maxLength={120} {...register('title', { required: t('create.errors.title'), minLength: { value: 5, message: tc('form.minLength', { count: 5 }) } })} />
        </Field>
        <Field label={t('create.description')} required error={errors.description?.message} hint={t('create.descriptionHint')}>
          <textarea className="field" rows={4} {...register('description', { required: t('create.errors.description'), minLength: { value: 10, message: tc('form.minLength', { count: 10 }) } })} />
        </Field>
      </form>
    </Modal>
  );
}

/** close a ticket: a resolution note is mandatory */
type CloseTicketModalProps = {
  open: boolean;
  onClose: () => void;
  ticket: Pick<Ticket, 'id' | 'ref' | 'severity'> | null;
  onClosed?: () => void;
};
export function CloseTicketModal({ open, onClose, ticket, onClosed }: CloseTicketModalProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const actions = useTicketActions();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ resolution: string }>({ defaultValues: { resolution: '' } });
  useEffect(() => { if (open) reset({ resolution: '' }); }, [open, reset]);
  if (!ticket) return null;
  const submit = ({ resolution }: { resolution: string }) => {
    actions.close(ticket.id, resolution);
    notify.success(t('close.done', { ref: ticket.ref }));
    onClosed?.();
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={t('close.title')} subtitle={ticket.ref} size="sm"
      footer={<>
        <Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button>
        <Button write type="submit" form="close-ticket-form">{t('close.submit')}</Button>
      </>}>
      <form id="close-ticket-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3">
        {ticket.severity === 'critical' ? <p className="m-0 text-[13px] text-danger font-semibold">{t('close.criticalNote')}</p> : null}
        <Field label={t('close.resolution')} required error={errors.resolution?.message}>
          <textarea className="field" rows={4} {...register('resolution', { required: t('close.error'), minLength: { value: 5, message: tc('form.minLength', { count: 5 }) } })} />
        </Field>
      </form>
    </Modal>
  );
}
