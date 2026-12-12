'use client';
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Modal, notify } from '@/components/ui';
import { createAlertReport } from '@/mocks/client';
import { DarkButton, DarkField, useClient } from './ui';

export const PROBLEM_TYPES = ['noProduction', 'lowProduction', 'inverterFault', 'billMeter', 'other'];
const MAX_BYTES = 5 * 1024 * 1024;
/** values of the « Signaler un problème » form */
type ProblemValues = { installationId: string; type: string; description: string; photo: { name: string; url: string } | null };

/**
 * « Signaler un problème » (Client): installation, type, description, optional photo.
 * Creates an alert-type request « Nouvelle » that appears at the top of « Mes demandes ». The AI takes no action.
 */
type ReportProblemModalProps = { open: boolean; onClose: () => void };
export function ReportProblemModal({ open, onClose }: ReportProblemModalProps) {
  const { t } = useTranslation('client');
  const { t: tc } = useTranslation('common');
  const { c, active } = useClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoErr, setPhotoErr] = useState('');
  const { register, control, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<ProblemValues>({
    defaultValues: { installationId: '', type: '', description: '', photo: null }, shouldFocusError: true,
  });
  const photo = watch('photo');

  const close = () => { reset(); setPhotoErr(''); onClose(); };
  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!f.type.startsWith('image/')) { setPhotoErr(t('report.photoNotImage')); return; }
    if (f.size > MAX_BYTES) { setPhotoErr(t('report.photoTooBig')); return; }
    setPhotoErr('');
    const r = new FileReader();
    r.onload = () => setValue('photo', { name: f.name, url: String(r.result) }, { shouldDirty: true });
    r.readAsDataURL(f);
  };
  const submit = (v: ProblemValues) => {
    const id = createAlertReport({ installationId: v.installationId || active.id, type: v.type, description: v.description.trim(), photo: v.photo?.url || null });
    notify.success(t('report.created', { id }));
    close();
  };

  return (
    <Modal open={open} onClose={close} tone="dark" size="sm" title={t('report.title')}
      footer={<>
        <DarkButton variant="outline" onClick={close}>{tc('actions.cancel')}</DarkButton>
        <DarkButton variant="sun" write onClick={handleSubmit(submit)}>{t('report.send')}</DarkButton>
      </>}>
      <form noValidate onSubmit={(e) => { e.stopPropagation(); handleSubmit(submit)(e); }} className="flex flex-col gap-3.5">
        <p className="m-0 text-[13px] text-white/80">{t('report.help')}</p>
        <DarkField label={t('report.installation')}>
          {(p) => (
            <Controller name="installationId" control={control}
              render={({ field }) => (
                <select className="field" {...p} value={field.value || active.id} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref}>
                  {c.installations.map((i) => <option key={i.id} value={i.id}>{t(`names.${i.id}`, { defaultValue: i.name })}</option>)}
                </select>
              )} />
          )}
        </DarkField>
        <DarkField label={t('report.type')} error={errors.type?.message}>
          {(p) => (
            <select className="field" {...p} {...register('type', { required: tc('form.required') })}>
              <option value="">{t('report.typePh')}</option>
              {PROBLEM_TYPES.map((k) => <option key={k} value={k}>{t(`report.types.${k}`)}</option>)}
            </select>
          )}
        </DarkField>
        <DarkField label={t('report.description')} error={errors.description?.message}>
          {(p) => (
            <textarea rows={4} className="field" placeholder={t('report.descriptionPh')} {...p}
              {...register('description', { required: tc('form.required'), validate: (x) => x.trim().length >= 10 || tc('form.minLength', { count: 10 }) })} />
          )}
        </DarkField>
        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold text-white" id="report-photo-label">{t('report.photo')}</span>
          <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={pick} />
          {photo ? (
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={t('report.photoAlt')} className="w-[72px] h-[72px] rounded-[12px] object-cover border border-white/25" />
              <div className="flex flex-col gap-1.5 min-w-0">
                <bdi className="text-[12px] text-white/70 truncate">{photo.name}</bdi>
                <div className="flex gap-2 flex-wrap">
                  <DarkButton variant="glass" onClick={() => fileRef.current?.click()} aria-describedby="report-photo-label">{t('report.photoChange')}</DarkButton>
                  <DarkButton variant="outline" onClick={() => { setValue('photo', null, { shouldDirty: true }); setPhotoErr(''); }}>{t('report.photoRemove')}</DarkButton>
                </div>
              </div>
            </div>
          ) : (
            <DarkButton variant="glass" onClick={() => fileRef.current?.click()} aria-describedby="report-photo-label" className="self-start">{t('report.photoAdd')}</DarkButton>
          )}
          {photoErr ? <div role="alert" className="text-[12px] font-semibold text-[#ff9aa1]">{photoErr}</div> : null}
        </div>
      </form>
    </Modal>
  );
}
