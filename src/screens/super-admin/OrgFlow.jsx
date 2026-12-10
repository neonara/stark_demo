'use client';
// Status change of an organisation — shared by the dashboard, the list and the fiche.
//   • ONLY the Super Admin changes a status, and ALWAYS with a reason (10 characters minimum)
//   • writes orgStatusLog + audit and syncs the core « orgs » slice (drives the read-only mode of the other roles)
import { useEffect, useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Button, Modal, notify } from '@/components/ui';
import { fmtDate } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { TODAY, addDays, changeOrgStatus, resendInvitation } from '@/mocks/sa';
import { BASE, SaField } from './shared';

// action → target status
export const ACTION_TO = { extend: 'trial', activate: 'active', readOnly: 'read-only', suspend: 'suspended', reactivate: 'active' };

export function OrgStatusModal({ org, action, onClose, defaults }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const formId = useId();
  const extend = action === 'extend';
  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm({
    mode: 'onChange',
    defaultValues: { days: defaults?.days ?? 7, reason: defaults?.reason ?? '', inform: true },
  });
  useEffect(() => { if (defaults?.reason) trigger('reason'); }, [defaults, trigger]);

  const days = Number(watch('days')) || 0;
  const base = org.trialEndsAt && org.trialEndsAt > TODAY ? org.trialEndsAt : TODAY;
  const newEnd = fmtDate(addDays(base, days), 'DD/MM/YYYY', lng);

  const onSubmit = ({ days: d, reason, inform }) => {
    const r = changeOrgStatus({ orgId: org.id, to: ACTION_TO[action], reason, days: d, informAdmin: inform });
    if (!r.ok) return;
    notify.success(t(`modal.done.${action}`, { name: org.name, date: r.trialEndsAt ? fmtDate(r.trialEndsAt, 'DD/MM/YYYY', lng) : '' }));
    onClose();
  };

  return (
    <Modal open onClose={onClose} title={t(`modal.${action}.title`, { name: org.name })} description={t(`modal.${action}.desc`)}
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>{t('modal.cancel')}</Button>
          <Button type="submit" form={formId} variant={action === 'suspend' ? 'danger' : 'primary'} write>{t(`modal.${action}.submit`)}</Button>
        </>
      )}>
      <form id={formId} noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-2">
        {extend ? (
          <>
            <SaField label={t('modal.days')} required error={errors.days?.message} className="max-w-[180px]">
              <input type="number" min={1} max={60} className="field" {...register('days', { required: t('modal.daysRange'), validate: (v) => (Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 60) || t('modal.daysRange') })} />
            </SaField>
            {days >= 1 ? <div className="rounded-field bg-brand-soft text-brand-dark text-[13px] px-3.5 py-2.5" role="status">{t('modal.newEnd', { date: newEnd })}</div> : null}
          </>
        ) : null}
        <SaField label={t('modal.reason')} required error={errors.reason?.message} hint={t('modal.reasonMin')}>
          <textarea rows={3} className="field" placeholder={t('modal.reasonPlaceholder')}
            {...register('reason', { validate: (v) => String(v || '').trim().length >= 10 || t('modal.reasonMin') })} />
        </SaField>
        <label className="flex gap-2.5 items-center text-[13px] min-h-[36px]">
          <input type="checkbox" className="w-[18px] h-[18px]" {...register('inform')} /> {t('modal.inform')}
        </label>
      </form>
    </Modal>
  );
}

/**
 * const flow = useOrgFlow();   flow.items(org) → DropMenu items · flow.open(org, 'extend') · {flow.modal}
 */
export function useOrgFlow() {
  const { t } = useTranslation('sa');
  const [orgs] = useSlice('saOrgs');
  const [pending, setPending] = useState(null); // { orgId, action, defaults }
  const open = (org, action, defaults) => setPending({ orgId: org.id, action, defaults });

  const items = (org, { withOpen = true } = {}) => {
    const out = [];
    if (withOpen) out.push({ label: t('orgMenu.open'), href: `${BASE}/organisations/${org.id}` });
    if (org.status === 'trial' || org.status === 'read-only') out.push({ label: t('orgMenu.extend'), onClick: () => open(org, 'extend'), write: true });
    if (org.status === 'read-only') out.push({ label: t('orgMenu.activate'), onClick: () => open(org, 'activate'), write: true });
    if (org.status !== 'suspended') out.push({ label: t('orgMenu.resend'), write: true, onClick: () => { const o = resendInvitation(org.id); if (o) notify.success(t('orgMenu.resent', { email: o.adminEmail })); } });
    out.push({ label: t('orgMenu.accessLog'), href: `${BASE}/acces?org=${org.id}` });
    if (org.status === 'trial' || org.status === 'active') { out.push({ separator: true }); out.push({ label: t('orgMenu.readOnly'), onClick: () => open(org, 'readOnly'), write: true }); }
    if (org.status === 'suspended') { out.push({ separator: true }); out.push({ label: t('orgMenu.reactivate'), onClick: () => open(org, 'reactivate'), write: true }); }
    else { if (org.status !== 'trial' && org.status !== 'active') out.push({ separator: true }); out.push({ label: t('orgMenu.suspend'), onClick: () => open(org, 'suspend'), danger: true, write: true }); }
    return out;
  };

  const target = pending ? orgs.find((o) => o.id === pending.orgId) : null;
  const modal = target ? <OrgStatusModal key={`${pending.orgId}-${pending.action}`} org={target} action={pending.action} defaults={pending.defaults} onClose={() => setPending(null)} /> : null;
  return { items, open, modal };
}
