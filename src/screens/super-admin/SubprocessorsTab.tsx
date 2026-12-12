'use client';
import { SaField } from './shared';
import { useEffect, useId, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Badge, Button, Card, Modal, Toggle, cx, notify } from '@/components/ui';
import { fmtDate } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { TODAY } from '@/mocks/sa';
import { saveSub, withdrawSub } from '@/mocks/saAi';
import type { ChangeEvent } from 'react';
import type { SaSub, SubStatus } from '@/types/sa';

type SubFormValues = Pick<SaSub, 'name' | 'service' | 'country' | 'transfer' | 'safeguards' | 'authorityRef'> & { reviewDue: string };

const ST_TONE: Record<SubStatus, string> = { active: 'ok', review: 'yellow', withdrawn: 'muted' };
const BLANK: SaSub = { id: 'new', name: '', service: '', data: ['identity'], country: '', transfer: false, safeguards: '', authorityRef: '', agreement: null, status: 'review', reviewedAt: null, reviewDue: TODAY };
const isToken = (s: unknown) => /^\[.*\]$/.test(String(s).trim());

function WithdrawModal({ sub, onClose }: { sub: SaSub; onClose: () => void }) {
  const { t } = useTranslation('sa');
  const id = useId();
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { reason: '' } });
  return (
    <Modal open onClose={onClose} title={t('ai.subs.withdrawTitle', { name: sub.name })} description={t('ai.subs.withdrawDesc')}
      footer={<><Button variant="secondary" onClick={onClose}>{t('modal.cancel')}</Button><Button type="submit" form={id} variant="danger" write>{t('ai.subs.withdrawSubmit')}</Button></>}>
      <form id={id} noValidate className="mt-2" onSubmit={handleSubmit(({ reason }) => { withdrawSub(sub.id, reason); notify.success(t('ai.subs.withdrawn', { name: sub.name })); onClose(); })}>
        <SaField label={t('modal.reason')} required error={errors.reason?.message}>
          <textarea rows={3} className="field" {...register('reason', { validate: (v) => v.trim().length >= 10 || t('modal.reasonMin') })} />
        </SaField>
      </form>
    </Modal>
  );
}

function SubForm({ sub, isNew, onSaved }: { sub: SaSub; isNew: boolean; onSaved: (id: string) => void }) {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const { register, control, handleSubmit, watch, trigger, formState: { errors } } = useForm<SubFormValues>({
    defaultValues: { name: sub.name, service: sub.service, country: sub.country, transfer: sub.transfer, safeguards: sub.safeguards, authorityRef: sub.authorityRef, reviewDue: sub.reviewDue || '' },
  });
  const [agreement, setAgreement] = useState(sub.agreement);
  const [withdrawing, setWithdrawing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const transfer = watch('transfer');
  const locked = sub.status === 'withdrawn';
  // the design shows the missing-guarantees error right away on the sub-processor under review
  useEffect(() => { if (!isNew && sub.transfer && !sub.safeguards && sub.status === 'review') trigger('safeguards'); }, [isNew, sub, trigger]);

  const noToken = (v: string) => !isToken(v) || t('ai.subs.replaceToken');
  const req = { required: tc('form.required') };
  const submit = (f: SubFormValues) => {
    const saved = saveSub({ ...sub, ...f, agreement, id: isNew ? `s-${Date.now()}` : sub.id });
    notify.success(t(saved.status === 'active' ? 'ai.subs.savedActive' : 'ai.subs.saved', { name: saved.name }));
    onSaved(saved.id);
  };
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    if (!/\.pdf$/i.test(file.name)) { notify.error(t('ai.subs.pdfOnly')); return; }
    setAgreement({ date: TODAY, file: file.name });
    notify.success(t('ai.subs.attached', { file: file.name }));
  };
  const title = isNew ? t('ai.subs.newTitle') : `${isToken(sub.name) ? t('ai.subs.aiProvider') : sub.name} · ${t(`ai.subs.status.${sub.status}`).toLowerCase()}`;

  return (
    <Card as="section" className="max-w-[760px] w-full min-w-0" aria-labelledby="sub-h">
      <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <h2 id="sub-h" className="m-0 text-[17px] font-bold">{title}</h2>
        <fieldset disabled={locked} className="border-0 p-0 m-0 flex flex-col gap-3.5 min-w-0">
          <SaField label={t('ai.subs.f.name')} required error={errors.name?.message}><input className="field" {...register('name', { ...req, validate: noToken })} /></SaField>
          <SaField label={t('ai.subs.f.service')} required error={errors.service?.message}><input className="field" {...register('service', req)} /></SaField>
          <SaField label={t('ai.subs.f.country')} required error={errors.country?.message}><input className="field" {...register('country', { ...req, validate: noToken })} /></SaField>
          <div className="flex justify-between items-center gap-3 text-[13px]"><span>{t('ai.subs.f.transfer')}</span>
            <Controller name="transfer" control={control} render={({ field }) => <Toggle checked={!!field.value} onChange={(v) => { field.onChange(v); setTimeout(() => trigger('safeguards'), 0); }} label={t('ai.subs.f.transfer')} write />} />
          </div>
          <SaField label={t('ai.subs.f.safeguards')} required={transfer} error={errors.safeguards?.message}>
            <textarea rows={3} className="field" {...register('safeguards', { validate: (v) => !watch('transfer') || v.trim().length > 0 || t('ai.subs.safeguardsError') })} />
          </SaField>
          <SaField label={t('ai.subs.f.authority')}><input className="field" {...register('authorityRef')} /></SaField>
          <SaField label={t('ai.subs.f.reviewDue')} required error={errors.reviewDue?.message}><input type="date" className="field" {...register('reviewDue', req)} /></SaField>
          <input ref={fileRef} type="file" accept="application/pdf,.pdf" className="hidden" tabIndex={-1} aria-label={t('ai.subs.attach')} onChange={onFile} />
          <button type="button" onClick={() => fileRef.current?.click()} className={cx('rounded-field border-2 border-dashed border-[#c9d3e6] bg-transparent text-[13px] font-semibold text-brand-dark min-h-[64px] cursor-pointer hover:bg-brand-soft', locked && 'opacity-50 cursor-not-allowed')}>
            {agreement ? t('ai.subs.attached', { file: agreement.file }) : t('ai.subs.attach')}
          </button>
        </fieldset>
        <div className="flex justify-end gap-2.5 mt-1">
          {!isNew && !locked ? <Button variant="secondary" write onClick={() => setWithdrawing(true)} className="!text-danger">{t('ai.subs.withdraw')}</Button> : null}
          <Button type="submit" write disabled={locked}>{tc('actions.save')}</Button>
        </div>
      </form>
      {withdrawing ? <WithdrawModal sub={sub} onClose={() => setWithdrawing(false)} /> : null}
    </Card>
  );
}

export default function SubprocessorsTab({ selected, setSelected }: { selected: string; setSelected: (id: string) => void }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [subs] = useSlice('saSubs');
  const sub = selected === 'new' ? BLANK : subs.find((s) => s.id === selected) || subs[0];
  const isNew = selected === 'new';
  const d = (x: string | null | undefined) => (x ? fmtDate(x, 'DD/MM/YYYY', lng) : '—');
  return (
    <div className="flex flex-col gap-5">
      <div className="min-w-0 flex flex-col gap-2">
        <Card padded={false} className="!p-2">
          <div className="overflow-x-auto">
            <table className="tbl">
              <caption className="sr-only-abs">{t('ai.tabSubs')}</caption>
              <thead><tr>{['name', 'service', 'data', 'country', 'transfer', 'agreement', 'status', 'review'].map((k) => <th key={k} scope="col">{t(`ai.subs.cols.${k}`)}</th>)}</tr></thead>
              <tbody>
                {subs.map((s) => {
                  const on = !isNew && s.id === sub.id;
                  return (
                    <tr key={s.id} onClick={() => setSelected(s.id)} className={cx('cursor-pointer', on && 'bg-[rgba(237,243,255,.7)]')}>
                      <td><button type="button" aria-pressed={on} onClick={() => setSelected(s.id)} className="bg-transparent border-0 p-0 cursor-pointer text-[13px] font-bold text-ink text-start min-h-[24px]">{s.name}</button></td>
                      <td>{s.service}</td>
                      <td><span className="inline-flex gap-1.5">{s.data.map((k) => <span key={k} className="text-[11px] font-bold px-2 py-0.5 rounded-[10px] bg-brand-soft text-brand-dark">{t(`ai.subs.data.${k}`)}</span>)}</span></td>
                      <td>{s.country}</td>
                      <td>{s.transfer ? t('ai.subs.yes') : t('ai.subs.no')}</td>
                      <td>{s.agreement ? `${d(s.agreement.date)} · PDF` : t('ai.subs.toProvide')}</td>
                      <td><Badge tone={ST_TONE[s.status]} dot>{t(`ai.subs.status.${s.status}`)}</Badge></td>
                      <td>{d(s.reviewedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
        <p className="m-0 px-1 text-[12px] text-muted">{t('ai.subs.note')}</p>
      </div>
      <SubForm key={sub.id} sub={sub} isNew={isNew} onSaved={setSelected} />
    </div>
  );
}
