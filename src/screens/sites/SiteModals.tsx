'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { TFunction } from 'i18next';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Modal, Notice, SelectField, TextField, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { EXPLOITANTS, TECHNICIANS } from '@/mocks/sites-data';
import { assignExploitant, assignTechnician, deactivateSite, requestIntervention, updateSite } from '@/mocks/sites';
import type { RoleId } from '@/types/roles';
import type { Assignee } from '@/types/sites';
import type { Site, SitePhase } from '@/types/core';
import { PHASES, phaseKey } from './siteModel';

const num = (v: unknown) => Number(String(v).replace(',', '.'));

/** values of « Modifier le site » (kwc as typed, with a decimal comma) */
type SiteFormValues = { name: string; city: string; kwc: string; phase: SitePhase; client: string };
type SiteFormProps = { id: string; defaults: SiteFormValues; onSubmit: (v: SiteFormValues) => void };

/** fields of « Modifier le site » */
function SiteForm({ id, defaults, onSubmit }: SiteFormProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const { register, handleSubmit, formState: { errors } } = useForm<SiteFormValues>({ defaultValues: defaults });
  const phases = PHASES.map((p) => ({ value: p, label: t(`phase.${phaseKey(p)}`) }));
  return (
    <form id={id} noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label={t('edit.name')} required error={errors.name?.message} {...register('name', { required: tc('form.required'), setValueAs: (v) => String(v).trim() })} />
        <TextField label={t('edit.city')} required error={errors.city?.message} {...register('city', { required: tc('form.required'), setValueAs: (v) => String(v).trim() })} />
        <TextField label={t('edit.kwc')} required inputMode="decimal" dir="ltr" error={errors.kwc?.message}
          {...register('kwc', { required: tc('form.required'), validate: (v) => (Number.isFinite(num(v)) ? num(v) > 0 || tc('form.positive') : tc('form.number')) })} />
        <SelectField label={t('edit.phase')} options={phases} {...register('phase')} />
        <TextField label={t('edit.client')} required className="sm:col-span-2" error={errors.client?.message} {...register('client', { required: tc('form.required'), setValueAs: (v) => String(v).trim() })} />
      </div>
    </form>
  );
}

/** « Modifier le site » (admin, installateur) / « Modifier les informations » (exploitant) */
type SiteModalProps = { site: Site; onClose: () => void };
export function EditSiteModal({ site, onClose }: SiteModalProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const submit = (v: SiteFormValues) => {
    updateSite(ctx, site.id, { name: v.name, city: v.city, kwc: num(v.kwc), phase: v.phase, client: v.client });
    notify.success(t('edit.saved', { name: v.name }));
    onClose();
  };
  return (
    <Modal open onClose={onClose} size="lg" title={t('edit.title')} subtitle={`${site.name} · ${site.city}`}
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="site-edit">{tc('actions.save')}</Button></>}>
      <div className="flex flex-col gap-3">
        <SiteForm id="site-edit" defaults={{ name: site.name, city: site.city, kwc: String(site.kwc).replace('.', ','), phase: site.phase, client: site.client }} onSubmit={submit} />
        <p className="m-0 text-[12px] text-muted">{t('edit.note')}</p>
      </div>
    </Modal>
  );
}

function optionLine(t: TFunction<'sites'>, o: Assignee, current: boolean, count: number) {
  if (o.kind === 'subcontractor') return t('assign.opt.subcontractor', { date: o.until });
  if (o.kind === 'technician') return `${t('assign.opt.technician', { count: o.week })}${current ? t('assign.opt.assigned') : ''}`;
  return `${t(o.fem ? 'assign.opt.exploitante' : 'assign.opt.exploitant', { count })}${current ? t(o.fem ? 'assign.opt.currentF' : 'assign.opt.current') : ''}`;
}

/**
 * Admin: « Affecter un exploitant » · Exploitant: « Affecter un technicien » · Installateur: « Demander une intervention »
 * (the design keeps the exploitants list and the « Affecter » button for the installer's request).
 */
type AssignModalProps = SiteModalProps & { role: RoleId };
export function AssignModal({ site, role, onClose }: AssignModalProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const [all] = useSlice('sites');
  const [ops] = useSlice('siteOps');
  const mode = role === 'exploitant' ? 'technician' : role === 'installateur' ? 'request' : 'exploitant';
  const options = mode === 'technician' ? TECHNICIANS : EXPLOITANTS;
  const currentId = mode === 'technician' ? (ops.technician[site.id] || 'tech-rami') : site.exploitantId;
  const [choice, setChoice] = useState(options.some((o) => o.id === currentId) ? currentId : options[0].id);
  const [notifyPerson, setNotifyPerson] = useState(true);
  const countOf = (o: Assignee) => (o.base || 0) + all.filter((s) => s.exploitantId === o.id).length;
  const picked = options.find((o) => o.id === choice)!;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mode === 'technician') {
      assignTechnician(ctx, site.id, choice);
      notify.success(t('assign.doneTechnician', { name: picked.name, site: site.name }));
    } else if (mode === 'request') {
      requestIntervention(ctx, site.id, choice, notifyPerson);
      notify.success(t('assign.doneRequest', { name: picked.name, site: site.name }));
    } else {
      assignExploitant(ctx, site.id, choice);
      notify.success(t('assign.doneExploitant', { name: picked.name, site: site.name }));
    }
    onClose();
  };
  return (
    <Modal open onClose={onClose} size="md" title={t(`assign.title.${mode}`)} subtitle={`${site.name} · ${site.city}`}
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="site-assign">{t('assign.submit')}</Button></>}>
      <form id="site-assign" onSubmit={submit} className="flex flex-col gap-3">
        <div role="radiogroup" aria-label={t(`assign.title.${mode}`)} className="flex flex-col gap-2">
          {options.map((o) => {
            const on = o.id === choice;
            return (
              <label key={o.id} className={cx('flex gap-3 items-center px-3.5 py-3 rounded-[14px] cursor-pointer border', on ? 'bg-brand-soft border-2 border-brand' : 'bg-white border-line')}>
                <input type="radio" name="assignee" value={o.id} checked={on} onChange={() => setChoice(o.id)} className="w-[18px] h-[18px] accent-[#3f65ae]" />
                <span className="flex-1 min-w-0">
                  <strong className="block text-[14px]">{o.name}</strong>
                  <span className="text-[12px] text-muted">{optionLine(t, o, o.id === currentId, countOf(o))}</span>
                </span>
              </label>
            );
          })}
        </div>
        <label className="flex gap-2 items-center text-[13px] min-h-touch">
          <input type="checkbox" checked={notifyPerson} onChange={(e) => setNotifyPerson(e.target.checked)} className="w-[18px] h-[18px] accent-[#3f65ae]" />
          {t(`assign.notify.${mode}`)}
        </label>
        <p className="m-0 text-[12px] text-muted">{t(`assign.hint.${mode}`)}</p>
      </form>
    </Modal>
  );
}

/** « Désactiver le site ? » — reason required (a choice, « Contrat terminé » by default) */
export function DisableModal({ site, onClose }: SiteModalProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const [reason, setReason] = useState('ended');
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    deactivateSite(ctx, site.id, t(`disable.reasons.${reason}`));
    notify.success(t('disable.done', { name: site.name }));
    onClose();
  };
  return (
    <Modal open onClose={onClose} size="md" title={t('disable.title')} subtitle={`${site.name} · ${site.city}`}
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write variant="danger" type="submit" form="site-disable">{t('disable.submit')}</Button></>}>
      <form id="site-disable" onSubmit={submit} className="flex flex-col gap-3">
        <Notice tone="danger">{t('disable.warning')}</Notice>
        <SelectField label={t('disable.reason')} value={reason} onChange={(e) => setReason(e.target.value)} options={['ended', 'dismantled', 'other'].map((k) => ({ value: k, label: t(`disable.reasons.${k}`) }))} />
      </form>
    </Modal>
  );
}
