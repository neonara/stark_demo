'use client';
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Description } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { hrefFor } from '@/config/roles';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import '@/mocks/bills';
import { addReport } from '@/mocks/bills';
import { fmtDay, parseFrDate, parseNum } from './calc';
import { Lock } from './icons';

const FACTURE = hrefFor('client', 'facture');
const inputCls = 'h-[46px] rounded-field border border-[#d8dfeb] bg-white px-3 text-[14px] text-ink w-full box-border aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger disabled:bg-[#f3f5f9] disabled:text-muted disabled:cursor-not-allowed';
const labelCls = 'flex flex-col gap-1 text-[13px] font-bold text-ink';

/**
 * Client « Ajouter un REPORT » — bottom sheet over the (blurred) bill page, react-hook-form, French errors.
 * Opens as in the design: the end of the period is empty so the first save shows « Ce champ est obligatoire. ».
 * ?corriger=<id> pre-fills the period of an existing REPORT: the correction becomes a new version, the old one stays visible.
 */
export default function ClientReport() {
  const { t, i18n } = useTranslation('bills');
  const { t: tc } = useTranslation();
  const lng = i18n.language;
  const router = useRouter();
  const ctx = useRoleCtx();
  const readOnly = !!ctx?.readOnly;
  const [bills] = useSlice('bills');
  const [fix] = useQueryParam('corriger');
  const target = bills.reports.find((r) => r.id === fix);
  const siteId = ctx?.perimeter?.[0]?.id;
  const [file, setFile] = useState<{ name: string; kind: string; size: string } | null>({ name: 'facture-nov-dec.pdf', kind: 'PDF', size: '412 Ko' });
  const [fileErr, setFileErr] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, trigger, formState: { errors } } = useForm({
    defaultValues: { kwh: '77', start: '01/11/2026', end: '', invoiceNo: '', issuedAt: '' }, mode: 'onSubmit',
  });

  // correction: start from the period / value of the REPORT being corrected
  useEffect(() => {
    if (target) { reset({ kwh: String(target.kwh), start: fmtDay(target.billStart, lng), end: fmtDay(target.billEnd, lng), invoiceNo: target.invoiceNo || '', issuedAt: target.issuedAt ? fmtDay(target.issuedAt, lng) : '' }); setFile(target.proof ? { name: target.proof, kind: 'PDF', size: '' } : null); }
  }, [target?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // the design shows the form with its validation error already displayed
  useEffect(() => { if (!fix) trigger(undefined, { shouldFocus: false }); }, [fix, trigger]);

  const close = () => router.push(FACTURE);
  const dateRule = { required: t('form.requiredDot'), validate: (v: string) => !!parseFrDate(v) || t('form.date') };
  const submit = (v: { kwh: string; start: string; end: string; invoiceNo: string; issuedAt: string }) => {
    addReport({
      siteId, billStart: parseFrDate(v.start)!, billEnd: parseFrDate(v.end)!, kwh: parseNum(v.kwh),
      invoiceNo: v.invoiceNo.trim() || null, issuedAt: v.issuedAt.trim() ? parseFrDate(v.issuedAt) : null, proof: file?.name || null,
      kind: 'client', name: ctx.user.name, role: 'client',
    });
    router.push(`${FACTURE}?etat=report-en-attente`);
  };
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 50 * 1024 * 1024) { setFileErr(t('form.fileSize')); return; }
    if (!/^image\//.test(f.type) && f.type !== 'application/pdf') { setFileErr(t('form.fileTypeReport')); return; }
    setFileErr('');
    setFile({ name: f.name, kind: f.type === 'application/pdf' ? 'PDF' : 'IMG', size: `${Math.max(1, Math.round(f.size / 1024))} Ko` });
  };

  return (
    <>
      {/* the page behind the sheet (design: blurred « Ma facture STEG ») */}
      <div aria-hidden="true" className="blur-[2px] opacity-55">
        <div className="mt-[30px] mx-1 text-[28px] font-extrabold">{t('client.title')}</div>
        <div className="glass-dark mt-4 h-[200px]" />
        <div className="glass-dark mt-3.5 h-[120px]" />
      </div>
      <Dialog open onClose={close} className="relative z-[70]">
        <DialogBackdrop className="fixed inset-0 bg-[rgba(13,24,50,.55)]" />
        <div className="fixed inset-0 flex items-end justify-center">
          <DialogPanel className="w-full max-w-phone max-h-[92%] overflow-y-auto bg-[#f6f8fd] text-ink rounded-t-[28px] px-[18px] pt-5 pb-7 flex flex-col gap-3 shadow-[0_-20px_50px_rgba(0,0,0,.35)]">
            <div aria-hidden="true" className="w-11 h-[5px] rounded-[3px] bg-[#c9d2e3] self-center" />
            <div className="flex justify-between items-start gap-2">
              <div>
                <DialogTitle as="h1" className="m-0 text-[20px] font-extrabold">{t('report.title')}</DialogTitle>
                <Description className="text-[13px] text-th">{t('report.lead')}</Description>
              </div>
              <Link href={FACTURE} aria-label={tc('actions.close')} className="w-11 h-11 rounded-chip border border-line bg-white !text-ink flex items-center justify-center no-underline text-[18px] flex-none">×</Link>
            </div>
            {readOnly ? <div role="status" className="flex gap-2 items-center bg-[#fff2e0] text-[#8a5414] rounded-chip px-3 py-2 text-[13px] font-semibold"><Lock />{t('client.readOnlyInput')}</div> : null}
            <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3">
              <label className={labelCls}>{t('report.kwh')}
                <input inputMode="decimal" disabled={readOnly} aria-invalid={errors.kwh ? true : undefined} aria-describedby={errors.kwh ? 'rm-kwh' : undefined} className={inputCls}
                  {...register('kwh', { required: t('form.requiredDot'), validate: (v) => { const n = parseNum(v); return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive'); } })} />
                {errors.kwh ? <span id="rm-kwh" role="alert" className="text-[12px] font-semibold text-danger">{errors.kwh.message}</span> : null}
              </label>
              <div className="flex gap-2">
                <label className={`${labelCls} flex-1`}>{t('report.start')}
                  <input inputMode="numeric" disabled={readOnly} placeholder={t('form.datePlaceholder')} aria-invalid={errors.start ? true : undefined} aria-describedby={errors.start ? 'rm-s' : undefined} className={inputCls} {...register('start', dateRule)} />
                  {errors.start ? <span id="rm-s" role="alert" className="text-[12px] font-semibold text-danger">{errors.start.message}</span> : null}
                </label>
                <label className={`${labelCls} flex-1`}>{t('report.end')}
                  <input inputMode="numeric" disabled={readOnly} placeholder={t('form.datePlaceholder')} aria-invalid={errors.end ? true : undefined} aria-describedby={errors.end ? 'rm-e' : undefined} className={inputCls}
                    {...register('end', { ...dateRule, validate: (v, all) => { const e = parseFrDate(v); if (!e) return t('form.date'); const s = parseFrDate(all.start); return !s || e >= s || t('form.order'); } })} />
                  {errors.end ? <span id="rm-e" role="alert" className="text-[12px] font-semibold text-danger">{errors.end.message}</span> : null}
                </label>
              </div>
              <fieldset className="border border-line rounded-2xl px-3 py-2.5 m-0 flex flex-col gap-2.5">
                <legend className="text-[11px] font-extrabold tracking-[.06em] text-muted px-1">{t('report.recommended')}</legend>
                <div className="flex gap-2">
                  <label className={`${labelCls} flex-1`}>{t('report.invoiceNo')}
                    <input disabled={readOnly} placeholder="EX-…" className={inputCls} {...register('invoiceNo')} />
                  </label>
                  <label className={`${labelCls} flex-1`}>{t('report.issuedAt')}
                    <input inputMode="numeric" disabled={readOnly} placeholder={t('form.datePlaceholder')} aria-invalid={errors.issuedAt ? true : undefined} aria-describedby={errors.issuedAt ? 'rm-i' : undefined} className={inputCls}
                      {...register('issuedAt', { validate: (v) => !v.trim() || !!parseFrDate(v) || t('form.date') })} />
                    {errors.issuedAt ? <span id="rm-i" role="alert" className="text-[12px] font-semibold text-danger">{errors.issuedAt.message}</span> : null}
                  </label>
                </div>
                <div className={labelCls}>{t('report.proof')}
                  {file ? (
                    <div className="flex items-center gap-2.5 rounded-field bg-brand-soft border border-[#d8dfeb] px-2.5 py-2">
                      <span className="text-[10px] font-extrabold bg-brand text-white rounded-lg px-1.5 py-1.5">{file.kind}</span>
                      <span className="flex-1 text-[13px] min-w-0 break-words">{file.name}{file.size ? <span className="block text-[11px] font-medium text-muted">{file.kind} · {file.size}</span> : null}</span>
                      <button type="button" disabled={readOnly} aria-label={t('report.remove')} onClick={() => setFile(null)} className="w-11 h-11 rounded-chip bg-white flex items-center justify-center cursor-pointer border-0 disabled:cursor-not-allowed">×</button>
                    </div>
                  ) : (
                    <>
                      <input ref={fileRef} type="file" accept="image/*,application/pdf" className="sr-only" tabIndex={-1} onChange={onFile} aria-label={t('report.proof')} />
                      <button type="button" disabled={readOnly} onClick={() => fileRef.current?.click()} className="min-h-[44px] rounded-field border border-dashed border-[#b9c4d9] bg-white text-ink-2 text-[13px] font-semibold cursor-pointer disabled:cursor-not-allowed">{t('report.addProof')}</button>
                    </>
                  )}
                  {fileErr ? <span role="alert" className="text-[12px] font-semibold text-danger">{fileErr}</span> : null}
                </div>
              </fieldset>
              <div className="text-[12px] text-muted">{t('report.hint')}</div>
              <div className="flex gap-2">
                <Link href={FACTURE} className="flex-1 h-12 rounded-field border border-[#d8dfeb] bg-white !text-ink font-bold no-underline flex items-center justify-center">{tc('actions.cancel')}</Link>
                {readOnly
                  ? <button type="button" disabled title={tc('readOnly')} className="flex-1 h-12 rounded-field border-0 bg-brand/50 text-white font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed"><Lock />{tc('actions.save')}</button>
                  : <button type="submit" className="flex-1 h-12 rounded-field border-0 bg-brand text-white font-extrabold cursor-pointer">{tc('actions.save')}</button>}
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
