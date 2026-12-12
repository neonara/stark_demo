'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { BillActor, BillEstimate } from '@/types/bills';
import { useTranslation } from 'react-i18next';
import { Button, Modal, TextField, TextareaField, notify } from '@/components/ui';
import { addReport } from '@/mocks/bills';
import { fmtDay, kwh, parseFrDate, parseNum, prevPeriod } from './calc';

/** Exploitant: « + Saisir un REPORT pour le client » — validated at once, with a reason the client will see. */
type AddReportModalProps = { open: boolean; onClose: () => void; row: BillEstimate; who: BillActor };
export default function AddReportModal({ open, onClose, row, who }: AddReportModalProps) {
  const { t, i18n } = useTranslation('bills');
  const { t: tc } = useTranslation();
  const lng = i18n.language;
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { kwh: '', start: '', end: '', note: '' } });
  useEffect(() => {
    if (!open) return;
    const p = prevPeriod(row);
    reset({ kwh: '', start: fmtDay(p.start, lng), end: fmtDay(p.end, lng), note: '' });
  }, [open, row, lng, reset]);

  const dateRule = { required: t('form.required'), validate: (v: string) => !!parseFrDate(v) || t('form.date') };
  const submit = (v: { kwh: string; start: string; end: string; note: string }) => {
    const start = parseFrDate(v.start); const end = parseFrDate(v.end);
    const rec = addReport({ siteId: row.siteId, billStart: start!, billEnd: end!, kwh: parseNum(v.kwh), kind: 'exploitant', name: who.name, note: v.note.trim(), role: who.role });
    notify.success(t('toast.reportAdded', { client: row.client, kwh: kwh(rec.kwh, lng) }));
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={t('addModal.title')} subtitle={`${row.client} · ${row.site}`} description={t('addModal.hint')}
      footer={<>
        <Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button>
        <Button write type="submit" form="add-report-form">{tc('actions.save')}</Button>
      </>}>
      <form id="add-report-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5 pt-2">
        <TextField label={t('addModal.kwh')} required inputMode="decimal" error={errors.kwh?.message}
          {...register('kwh', { required: t('form.required'), validate: (v) => { const n = parseNum(v); return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive'); } })} />
        <div className="grid grid-cols-2 gap-3">
          <TextField label={t('addModal.start')} required placeholder={t('form.datePlaceholder')} inputMode="numeric" error={errors.start?.message} {...register('start', dateRule)} />
          <TextField label={t('addModal.end')} required placeholder={t('form.datePlaceholder')} inputMode="numeric" error={errors.end?.message}
            {...register('end', { ...dateRule, validate: (v, all) => { const e = parseFrDate(v); if (!e) return t('form.date'); const s = parseFrDate(all.start); return !s || e >= s || t('form.order'); } })} />
        </div>
        <TextareaField label={t('addModal.note')} required rows={3} hint={t('addModal.noteHint')} error={errors.note?.message}
          {...register('note', { validate: (v) => !!v.trim() || t('form.required') })} />
      </form>
    </Modal>
  );
}
