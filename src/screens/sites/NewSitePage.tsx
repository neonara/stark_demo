'use client';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import type { FieldPath } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Card, Field, Icon, Notice, notify, cx } from '@/components/ui';
import { Title } from '../_shared/opsui';
import ClientPicker, { NewClientPopup, useClientDirectory } from './ClientPicker';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import { useQueryParam } from '@/lib/query';
import { createSite } from '@/mocks/installateur';
import { linkClientToSite } from '@/mocks/clients';
import '@/mocks/installateur';
import type { IconName } from '@/config/icons';
import type { RoleId } from '@/types/roles';

const BRANDS = ['Growatt', 'Huawei', 'SMA', 'Fronius', 'Victron'];
const METER_MODELS = ['PZEM-004T'];
const EXTRA_TYPES = ['inverter', 'meterProd', 'meterCons', 'gateway'];
const STEPS = ['client', 'install', 'equipment', 'sources', 'recap'];
/** an extra piece of equipment added on step 3 */
type ExtraEquipment = { type: string; model: string; serial: string };
/** values of the « Créer un site » form */
type SiteFormValues = {
  clientId: string;
  siteName: string;
  address: string;
  city: string;
  kwc: string;
  phase: 'mono' | 'tri';
  inverter: { brand: string; model: string; serial: string; powerKw: string };
  meters: { model: string; serial: string; phaseName?: string }[];
  extras: ExtraEquipment[];
  gateway: string;
};
const STEP_FIELDS: Record<number, FieldPath<SiteFormValues>[]> = {
  1: ['clientId', 'siteName', 'address', 'city'],
  2: ['kwc', 'phase'],
  3: ['inverter.brand', 'inverter.model', 'inverter.serial', 'inverter.powerKw', 'meters', 'extras'],
  4: ['gateway'],
};
const blank = (): SiteFormValues => ({
  clientId: '', siteName: '', address: '', city: '', kwc: '', phase: 'tri',
  inverter: { brand: 'Growatt', model: '', serial: '', powerKw: '' },
  meters: [{ model: 'PZEM-004T', serial: '' }, { model: 'PZEM-004T', serial: '' }, { model: 'PZEM-004T', serial: '' }],
  extras: [], gateway: '',
});
// the design's step-3 render: client Mounir Khelifi · Maison Khelifi, L3 meter serial missing
const demo = (clientId: string): SiteFormValues => ({
  clientId, siteName: 'Maison Khelifi', address: 'Cité El Wafa', city: 'Nabeul', kwc: '10', phase: 'tri',
  inverter: { brand: 'Growatt', model: 'MOD 10KTL3-X', serial: 'GRT3B30871', powerKw: '10' },
  meters: [{ model: 'PZEM-004T', serial: 'PZ-0311' }, { model: 'PZEM-004T', serial: 'PZ-0312' }, { model: 'PZEM-004T', serial: '' }],
  extras: [], gateway: '',
});

type StepBarProps = { step: number; labels: string[] };
function StepBar({ step, labels }: StepBarProps) {
  return (
    <ol className="list-none m-0 p-0 grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
      {labels.map((l, i) => {
        const n = i + 1; const done = n < step; const cur = n === step;
        return (
          <li key={l} aria-current={cur ? 'step' : undefined} className={cx('flex items-center gap-3 h-14 px-4 rounded-[16px]', done ? 'bg-ok-soft border border-ok-soft text-[#11684a]' : cur ? 'bg-brand-soft border-2 border-brand text-brand-dark' : 'bg-white border border-line text-muted')}>
            <span aria-hidden="true" className={cx('w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold flex-none', done ? 'bg-ok text-white' : cur ? 'bg-brand text-white' : 'bg-line text-muted')}>{done ? '✓' : n}</span>
            <span className="font-semibold text-[14px]">{l}</span>
          </li>
        );
      })}
    </ol>
  );
}

type EquipCardProps = {
  /** icon of the bubble; without it the bubble shows `mark` */
  icon?: IconName;
  mark?: string;
  title: string;
  complete: boolean;
  invalid: boolean;
  children?: ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
};
function EquipCard({ icon, mark, title, complete, invalid, children, onRemove, removeLabel }: EquipCardProps) {
  const { t } = useTranslation('installateur');
  return (
    <article className={cx('rounded-[18px] border bg-white/55 p-4 flex flex-col gap-3', invalid ? 'border-danger' : 'border-line')}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className={cx('w-8 h-8 rounded-full flex items-center justify-center flex-none text-[12px] font-bold', icon ? 'bg-brand-soft text-brand' : 'bg-sun-soft text-sun-ink')}>{icon ? <Icon name={icon} size={16} stroke={2.2} /> : mark}</span>
        <span className="font-bold flex-1">{title}</span>
        <span className={cx('text-[12px] font-bold', complete ? 'text-ok' : 'text-danger')}>{complete ? t('site.complete') : t('site.incomplete')}</span>
        {onRemove ? <button type="button" onClick={onRemove} aria-label={removeLabel} className="min-w-[36px] min-h-[36px] rounded-full hover:bg-slate-soft text-muted"><Icon name="close" size={14} /></button> : null}
      </div>
      {children}
    </article>
  );
}

/**
 * « Créer un site » in 5 steps — ONE form for admin · exploitant · installateur (`sites/nouveau`, prop `role`).
 * The equipment step is the design's screen (?etape=3 shows it prefilled). The Client field is a search box over the user's own clients.
 */
type NewSitePageProps = { role?: RoleId };
export default function NewSitePage({ role = 'installateur' }: NewSitePageProps) {
  const { t } = useTranslation('installateur');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const router = useRouter();
  const realClients = useClientDirectory();
  const [newClient, setNewClient] = useState(false);
  const [etape] = useQueryParam('etape');
  const [clientQ] = useQueryParam('client');
  const [step, setStep] = useState(1);
  // the design's example client is not one of the five real ones: it is offered only in the ?etape=3 demo
  const clients = useMemo(() => (etape === '3' ? [{ id: 'demo-khelifi', name: 'Mounir Khelifi', email: '' }, ...realClients] : realClients), [etape, realClients]);
  const form = useForm<SiteFormValues>({ defaultValues: blank(), shouldFocusError: true });
  const { register, control, watch, trigger, getValues, setValue, handleSubmit, reset, setFocus, formState: { errors } } = form;
  const backHref = hrefFor(role, role === 'installateur' ? '' : 'sites');
  const exploitantName = role === 'exploitant' ? ctx.user.name : 'Med Trabelsi';
  const extras = useFieldArray({ control, name: 'extras' });
  const v = watch();
  const tri = v.phase === 'tri';
  const meters = tri ? [0, 1, 2] : [0];

  // initial state: ?etape=3 → the design's equipment screen; ?client= → client preselected (query is read after hydration)
  const init = useRef(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (init.current || (!q.get('etape') && !q.get('client'))) return;
    init.current = true;
    if (q.get('etape') === '3') { reset(demo('demo-khelifi')); setStep(3); setTimeout(() => trigger(['meters']), 0); }
    else if (q.get('client')) setValue('clientId', q.get('client')!);
  }, [etape, clientQ]); // eslint-disable-line react-hooks/exhaustive-deps

  const client = clients.find((c) => c.id === v.clientId);
  const req = { required: tc('form.required') };
  const num = { required: tc('form.required'), validate: (x: string) => (Number(String(x).replace(',', '.')) > 0 ? true : tc('form.positive')) };
  const meterRule = (i: number) => ({ validate: (x: string) => (i === 0 || getValues('phase') === 'tri' ? (String(x || '').trim() ? true : t('site.meterSerialRequired')) : true) });

  const stepOk = async (n: number) => {
    const fields = STEP_FIELDS[n];
    if (!fields) return true;
    const ok = await trigger(fields);
    if (!ok) {
      const errs = form.formState.errors;
      const key = fields.find((f) => (f === 'meters' ? errs.meters : f === 'extras' ? errs.extras : f.includes('.') ? errs.inverter?.[f.split('.')[1] as keyof SiteFormValues['inverter']] : errs[f as keyof SiteFormValues]));
      if (key === 'meters') { const i = (errs.meters || []).findIndex!((m) => m?.serial); if (i >= 0) setFocus(`meters.${i}.serial`); }
      else if (key && key !== 'extras') setFocus(key);
    }
    return ok;
  };
  const next = async () => { if (await stepOk(step)) { setStep((s) => Math.min(5, s + 1)); window.scrollTo?.({ top: 0 }); } };
  const back = () => { if (step === 1) router.push(backHref); else setStep((s) => s - 1); };

  const submit = handleSubmit((vals) => {
    const site = createSite({
      ...vals, clientName: client?.name || '', meters: (vals.phase === 'tri' ? vals.meters : vals.meters.slice(0, 1)).map((m, i) => ({ ...m, phase: `L${i + 1}` })),
    }, { actor: ctx.user.name, role: ctx.role, userId: ctx.user.id, orgId: ctx.org?.id });
    linkClientToSite(vals.clientId, client?.name || '', site.id, { orgId: ctx.org?.id!, userId: ctx.user.id });
    notify.success(t('site.created', { name: site.name }));
    router.push(hrefFor(role, 'sites'));
  });

  const labels = STEPS.map((k) => t(`site.steps.${k}`));
  const meterErr = (i: number) => errors.meters?.[i]?.serial?.message;
  const invComplete = v.inverter.brand && v.inverter.model && v.inverter.serial && v.inverter.powerKw;
  const phaseLabel = t(`phase.${v.phase}`);
  const sourcesList = [
    { k: 'inverter', label: t('site.srcInverter', { model: [v.inverter.brand, v.inverter.model].filter(Boolean).join(' ') }) },
    ...meters.map((i) => ({ k: `m${i}`, label: t('site.srcMeter', { phase: i + 1, serial: v.meters[i]?.serial || '—' }) })),
    ...(v.extras || []).map((e, i) => ({ k: `x${i}`, label: `${t(`site.extra.${e.type}`)} · ${e.model || '—'}` })),
  ];

  return (
    <>
      <div className="flex flex-col gap-2">
        <Link href={backHref} className="text-[13px] font-semibold text-brand-dark no-underline"><span aria-hidden="true" className="rtl-flip inline-block">‹</span> {t('site.back')}</Link>
        <Title size="lg" title={t('site.title')} />
      </div>
      <StepBar step={step} labels={labels} />

      <form noValidate onSubmit={(e) => e.preventDefault()} className="flex flex-wrap gap-5 items-start">
        <Card className="flex-[2_1_560px] min-w-0 flex flex-col gap-4">
          {step === 1 ? (
            <>
              <div><h2 className="m-0 text-[20px] font-bold">{t('site.s1.title')}</h2><p className="mt-1 mb-0 text-[13px] text-muted">{t('site.s1.sub')}</p></div>
              <Field label={t('site.s1.client')} required error={errors.clientId?.message} hint={<>{t('site.s1.clientHint')}{' '}<button type="button" onClick={() => setNewClient(true)} className="font-semibold underline text-brand-dark bg-transparent border-0 p-0 cursor-pointer min-h-[24px]">{t('site.s1.newClient')}</button></>}>
                {(aria) => (
                  <Controller name="clientId" control={control} rules={req}
                    render={({ field }) => <ClientPicker aria={aria} clients={clients} value={field.value} onChange={field.onChange} onCreateRequest={() => setNewClient(true)} suspended={newClient} />} />
                )}
              </Field>
              <Field label={t('site.s1.name')} required error={errors.siteName?.message}><input className="field" autoComplete="off" {...register('siteName', req)} /></Field>
              <Field label={t('site.s1.address')} required error={errors.address?.message}><input className="field" autoComplete="off" {...register('address', req)} /></Field>
              <Field label={t('site.s1.city')} required error={errors.city?.message}><input className="field" autoComplete="off" {...register('city', req)} /></Field>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div><h2 className="m-0 text-[20px] font-bold">{t('site.s2.title')}</h2><p className="mt-1 mb-0 text-[13px] text-muted">{t('site.s2.sub')}</p></div>
              <Field label={t('site.s2.kwc')} required error={errors.kwc?.message}><input inputMode="decimal" dir="ltr" className="field" {...register('kwc', num)} /></Field>
              <Field label={t('site.s2.phase')} required>
                <select className="field" {...register('phase')}><option value="tri">{t('phase.tri')}</option><option value="mono">{t('phase.mono')}</option></select>
              </Field>
              <Field label={t('site.s2.exploitant')} hint={t('site.s2.exploitantHint')}><input className="field" readOnly value={exploitantName} /></Field>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <div><h2 className="m-0 text-[20px] font-bold">{t('site.s3.title')}</h2><p className="mt-1 mb-0 text-[13px] text-muted">{t(tri ? 'site.s3.subTri' : 'site.s3.subMono')}</p></div>
              <EquipCard icon="zap" title={t('site.s3.inverter')} complete={!!invComplete} invalid={!!errors.inverter}>
                <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                  <Field label={t('site.s3.brand')} required error={errors.inverter?.brand?.message}>
                    <select className="field" {...register('inverter.brand', req)}>{BRANDS.map((b) => <option key={b}>{b}</option>)}</select>
                  </Field>
                  <Field label={t('site.s3.model')} required error={errors.inverter?.model?.message}><input className="field" {...register('inverter.model', req)} /></Field>
                  <Field label={t('site.s3.serial')} required error={errors.inverter?.serial?.message}><input className="field" {...register('inverter.serial', req)} /></Field>
                </div>
                <Field label={t('site.s3.power')} required error={errors.inverter?.powerKw?.message}><input inputMode="decimal" dir="ltr" className="field" {...register('inverter.powerKw', num)} /></Field>
              </EquipCard>

              {meters.map((i) => {
                const err = meterErr(i); const done = !!(v.meters[i]?.model && v.meters[i]?.serial);
                return (
                  <EquipCard key={i} mark={`L${i + 1}`} title={t('site.s3.meter', { phase: i + 1 })} complete={done} invalid={!!err}>
                    <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                      <Field label={t('site.s3.model')} required><select className="field" {...register(`meters.${i}.model`)}>{METER_MODELS.map((m) => <option key={m}>{m}</option>)}</select></Field>
                      <Field label={t('site.s3.serial')} required error={err}><input className="field" {...register(`meters.${i}.serial`, meterRule(i))} /></Field>
                      <Field label={t('site.s3.phase')}><input className="field" autoComplete="off" defaultValue={t('site.s3.phaseN', { n: i + 1 })} {...register(`meters.${i}.phaseName`)} /></Field>
                    </div>
                  </EquipCard>
                );
              })}

              {extras.fields.map((f, i) => {
                const x: Partial<ExtraEquipment> = v.extras?.[i] || {}; const err = errors.extras?.[i];
                return (
                  <EquipCard key={f.id} icon="plus" title={t(`site.extra.${x.type || f.type}`)} complete={!!(x.model && x.serial)} invalid={!!err} onRemove={() => extras.remove(i)} removeLabel={t('site.s3.remove')}>
                    <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                      <Field label={t('site.s3.type')} required><select className="field" {...register(`extras.${i}.type`)}>{EXTRA_TYPES.map((k) => <option key={k} value={k}>{t(`site.extra.${k}`)}</option>)}</select></Field>
                      <Field label={t('site.s3.model')} required error={err?.model?.message}><input className="field" {...register(`extras.${i}.model`, req)} /></Field>
                      <Field label={t('site.s3.serial')} required error={err?.serial?.message}><input className="field" {...register(`extras.${i}.serial`, req)} /></Field>
                    </div>
                  </EquipCard>
                );
              })}
              <button type="button" onClick={() => extras.append({ type: 'meterProd', model: '', serial: '' })}
                className="self-start h-11 px-4 rounded-field border border-dashed border-brand text-brand-dark font-semibold bg-transparent cursor-pointer hover:bg-brand-soft">{t('site.s3.add')}</button>
            </>
          ) : null}

          {step === 4 ? (
            <>
              <div><h2 className="m-0 text-[20px] font-bold">{t('site.s4.title')}</h2><p className="mt-1 mb-0 text-[13px] text-muted">{t('site.s4.sub')}</p></div>
              <Field label={t('site.s4.gateway')} required error={errors.gateway?.message} hint={t('site.s4.gatewayHint')}><input className="field" autoComplete="off" {...register('gateway', req)} /></Field>
              <ul className="list-none m-0 p-0 flex flex-col gap-2">
                {sourcesList.map((s) => (
                  <li key={s.k} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-field bg-white/55 border border-line text-[14px]"><span>{s.label}</span><span className="text-[12px] font-bold text-warn-ink">{t('site.s4.toLink')}</span></li>
                ))}
              </ul>
            </>
          ) : null}

          {step === 5 ? (
            <>
              <div><h2 className="m-0 text-[20px] font-bold">{t('site.s5.title')}</h2><p className="mt-1 mb-0 text-[13px] text-muted">{t('site.s5.sub')}</p></div>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[14px]">
                <dt className="text-muted">{t('site.s5.inverter')}</dt><dd className="m-0 font-semibold">{[v.inverter.brand, v.inverter.model].join(' ')} · <bdi>{v.inverter.powerKw} kW</bdi> · <bdi>{v.inverter.serial}</bdi></dd>
                {meters.map((i) => <Fragment key={`m${i}`}><dt className="text-muted">{t('site.s3.meter', { phase: i + 1 })}</dt><dd className="m-0 font-semibold"><bdi>{v.meters[i]?.model} · {v.meters[i]?.serial}</bdi></dd></Fragment>)}
                {(v.extras || []).map((e, i) => <Fragment key={`x${i}`}><dt className="text-muted">{t(`site.extra.${e.type}`)}</dt><dd className="m-0 font-semibold"><bdi>{e.model} · {e.serial}</bdi></dd></Fragment>)}
                <dt className="text-muted">{t('site.s4.gateway')}</dt><dd className="m-0 font-semibold"><bdi>{v.gateway}</bdi></dd>
              </dl>
              <Notice tone="warn">{t('site.recap.note')}</Notice>
            </>
          ) : null}

          <div className="flex justify-between gap-3 border-t border-line pt-4 mt-2">
            <Button variant="secondary" onClick={back}><span aria-hidden="true" className="rtl-flip inline-block">‹</span> {t('site.prev')}</Button>
            {step < 5
              ? <Button write onClick={next}>{t('site.next')} <span aria-hidden="true" className="rtl-flip inline-block">›</span></Button>
              : <Button write onClick={submit}>{t('site.create')}</Button>}
          </div>
        </Card>

        <Card as="aside" aria-label={t('site.recap.title')} className="flex-[1_1_300px] flex flex-col gap-3">
          <h2 className="m-0 text-[18px] font-bold">{t('site.recap.title')}</h2>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
            {[['client', client?.name], ['site', v.siteName], ['address', [v.address, v.city].filter(Boolean).join(', ')], ['power', v.kwc ? `${v.kwc} kWc` : ''], ['phase', phaseLabel], ['exploitant', exploitantName]].map(([k, val]) => (
              <Fragment key={k}><dt className="text-muted text-[13px]">{t(`site.recap.${k}`)}</dt><dd className="m-0 font-semibold"><bdi>{val || '—'}</bdi></dd></Fragment>
            ))}
          </dl>
          <div className="text-[12px] leading-[18px] rounded-field px-3.5 py-3 bg-sun-soft text-sun-ink">{t('site.recap.status')}</div>
        </Card>
      </form>
      {newClient ? <NewClientPopup clients={clients} onClose={() => setNewClient(false)} onDone={(id) => { setValue('clientId', id, { shouldValidate: true, shouldDirty: true }); setNewClient(false); }} /> : null}
    </>
  );
}
