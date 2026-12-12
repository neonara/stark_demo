'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Button, Card, notify, cx } from '@/components/ui';
import { fmtDate } from '@/lib/format';
import { useQueryParam } from '@/lib/query';
import { GOVERNORATES, TODAY, addDays, createOrg } from '@/mocks/sa';
import { BASE, OrgStatus, SaHeader, SaField } from './shared';
import type { ReactNode } from 'react';
import type { CreateOrgForm, SaOrgType } from '@/types/sa';

/** Form values: the organisation fields plus « same as the contact » for the admin. */
type CreateOrgValues = CreateOrgForm & { same: boolean };

const EXAMPLE: CreateOrgValues = {
  name: 'Tozeur Sun SARL', type: 'B2B', taxId: '1532478B', gov: 'Tozeur', city: 'Tozeur', contactName: 'Hédi Laabidi', contactEmail: 'h.laabidi@exemple.tn', phone: '+216 76 000 000',
  adminFirst: 'Hédi', adminLast: 'Laabidi', adminEmail: 'h.laabidi@exemple.tn', same: true, trialDays: 15, note: 'Contact obtenu au salon ENR Tunis.',
};
const EMPTY: CreateOrgValues = { name: '', type: 'B2B', taxId: '', gov: '', city: '', contactName: '', contactEmail: '', phone: '', adminFirst: '', adminLast: '', adminEmail: '', same: true, trialDays: 15, note: '' };
const EMAIL = /^\S+@\S+\.\S+$/;

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <Card as="section">
      <h2 className="m-0 mb-3.5 text-[16px] font-bold flex items-center gap-2.5">
        <span className="w-6 h-6 rounded-full bg-brand text-white text-[12px] flex items-center justify-center" aria-hidden="true">{n}</span>{title}
      </h2>
      <div className="flex flex-wrap gap-3.5">{children}</div>
    </Card>
  );
}
const half = 'flex-[1_1_220px] min-w-0';

export default function CreateOrganisationPage() {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const { lng } = useLanguage();
  const router = useRouter();
  const [etat] = useQueryParam('etat');
  const prefilled = etat !== 'vide';
  const { register, handleSubmit, watch, setValue, trigger, formState: { errors, isSubmitted } } = useForm({ defaultValues: prefilled ? EXAMPLE : EMPTY, mode: 'onChange' });

  // the design shows the example with its format error: surface it right away
  useEffect(() => { if (prefilled) trigger('taxId'); }, [prefilled, trigger]);

  const v = watch();
  const days = Number(v.trialDays) || 0;
  const end = days >= 1 && days <= 60 ? addDays(TODAY, days) : null;
  const same = v.same;
  useEffect(() => {
    if (!same) return;
    const [first, ...rest] = String(v.contactName || '').trim().split(/\s+/);
    setValue('adminFirst', first || '', { shouldValidate: isSubmitted });
    setValue('adminLast', rest.join(' '), { shouldValidate: isSubmitted });
    setValue('adminEmail', v.contactEmail || '', { shouldValidate: isSubmitted });
  }, [same, v.contactName, v.contactEmail, setValue, isSubmitted]);
  const editAdmin = { onChange: () => setValue('same', false) };

  const req = { required: tc('form.required') };
  const onSubmit = (f: CreateOrgValues) => {
    const org = createOrg(f);
    notify.success(t('create.done', { name: org.name, email: org.adminEmail }));
    router.push(`${BASE}/organisations/${org.id}`);
  };

  const typeCard = (val: SaOrgType, selected: boolean) => (
    <label key={val} className={cx('flex-[1_1_240px] flex gap-2.5 items-start rounded-field p-3 cursor-pointer', selected ? 'border-2 border-brand bg-brand-soft' : 'border border-line bg-white')}>
      <input type="radio" value={val} className="mt-[3px]" {...register('type')} />
      <span><strong>{val}</strong><br /><span className="text-[12px] text-th">{t(`create.type${val}`)}</span></span>
    </label>
  );

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <SaHeader size="md" title={t('create.title')} tag="P1" sub={t('create.sub')} />
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[2_1_560px] min-w-0 flex flex-col gap-4">
          <Section n={1} title={t('create.company')}>
            <SaField label={t('create.name')} required error={errors.name?.message} className={half}>
              <input className="field" autoComplete="organization" {...register('name', req)} />
            </SaField>
            <fieldset className="border-0 m-0 p-0 flex-[1_1_100%]">
              <legend className="text-[13px] font-semibold mb-2">{t('create.type')} <span className="text-danger" aria-hidden="true">*</span></legend>
              <div className="flex flex-wrap gap-2.5">{typeCard('B2B', v.type === 'B2B')}{typeCard('B2C', v.type === 'B2C')}</div>
            </fieldset>
            <SaField label={t('create.taxId')} error={errors.taxId?.message} className={half}>
              <input className="field" inputMode="text" {...register('taxId', { pattern: { value: /^\d{7}\/[A-Z]\/[A-Z]\/\d{3}$/, message: t('create.taxIdFormat') } })} />
            </SaField>
            <SaField select label={t('create.gov')} required error={errors.gov?.message} className={half}>
              <select className="field" {...register('gov', req)}>
                <option value="">{t('create.choose')}</option>
                {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </SaField>
            <SaField label={t('create.city')} className={half}><input className="field" {...register('city')} /></SaField>
          </Section>

          <Section n={2} title={t('create.contact')}>
            <SaField label={t('create.contactName')} required error={errors.contactName?.message} className={half}><input className="field" autoComplete="name" {...register('contactName', req)} /></SaField>
            <SaField label={t('create.email')} required error={errors.contactEmail?.message} className={half}>
              <input type="email" dir="ltr" className="field text-start" autoComplete="email" {...register('contactEmail', { ...req, pattern: { value: EMAIL, message: tc('form.email') } })} />
            </SaField>
            <SaField label={t('create.phone')} required error={errors.phone?.message} className="flex-[1_1_100%] min-w-0">
              <input type="tel" dir="ltr" className="field text-start" autoComplete="tel" {...register('phone', { ...req, pattern: { value: /^\+?[\d\s]{8,}$/, message: tc('form.phone') } })} />
            </SaField>
          </Section>

          <Section n={3} title={t('create.admin')}>
            <SaField label={t('create.first')} required error={errors.adminFirst?.message} className={half}><input className="field" {...register('adminFirst', { ...req, ...editAdmin })} /></SaField>
            <SaField label={t('create.last')} required error={errors.adminLast?.message} className={half}><input className="field" {...register('adminLast', { ...req, ...editAdmin })} /></SaField>
            <SaField label={t('create.email')} required hint={t('create.inviteHint')} error={errors.adminEmail?.message} className="flex-[1_1_100%] min-w-0">
              <input type="email" dir="ltr" className="field text-start" {...register('adminEmail', { ...req, pattern: { value: EMAIL, message: tc('form.email') }, ...editAdmin })} />
            </SaField>
            <label className="flex gap-2.5 items-center text-[13px] min-h-[36px] flex-[1_1_100%]"><input type="checkbox" className="w-[18px] h-[18px]" {...register('same')} />{t('create.same')}</label>
          </Section>

          <Section n={4} title={t('create.trial')}>
            <SaField label={t('create.days')} required error={errors.trialDays?.message} hint={t('create.daysHint', { date: end ? fmtDate(end, 'DD/MM/YYYY', lng) : '—' })} className="flex-[1_1_100%] min-w-0">
              <input type="number" min={1} max={60} className="field" {...register('trialDays', { ...req, validate: (x) => (Number.isInteger(Number(x)) && Number(x) >= 1 && Number(x) <= 60) || t('create.daysRange') })} />
            </SaField>
            <SaField label={t('create.note')} hint={t('create.noteHint')} className="flex-[1_1_100%] min-w-0">
              <textarea rows={3} className="field" {...register('note')} />
            </SaField>
          </Section>
        </div>

        <Card as="aside" className="flex-[1_1_320px] flex flex-col gap-3 self-start" aria-labelledby="recap-h">
          <h2 id="recap-h" className="m-0 text-[17px] font-bold">{t('create.recap')}</h2>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
            <dt className="text-muted">{t('create.recapCompany')}</dt><dd className="m-0 font-semibold">{v.name || '—'} · {v.type}</dd>
            <dt className="text-muted">{t('create.recapTrial')}</dt>
            <dd className="m-0">{end ? t('create.recapDays', { count: days, from: fmtDate(TODAY, 'DD/MM/YYYY', lng), to: fmtDate(end, 'DD/MM/YYYY', lng) }) : '—'}</dd>
            <dt className="text-muted">{t('create.recapInvite')}</dt><dd className="m-0 break-all">{v.adminEmail || '—'}</dd>
            <dt className="text-muted self-center">{t('create.recapStatus')}</dt><dd className="m-0"><OrgStatus status="trial" /></dd>
          </dl>
          <Button type="submit" write className="w-full h-11 font-bold">{t('create.submit')}</Button>
          <Link href={`${BASE}/organisations`} className="btn btn-secondary w-full h-11 font-bold">{t('modal.cancel')}</Link>
          <p className="m-0 text-[12px] leading-[18px] text-muted">{t('create.noPayment')}</p>
        </Card>
      </div>
    </form>
  );
}
