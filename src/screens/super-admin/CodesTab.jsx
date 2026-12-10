'use client';
import { SaField } from './shared';
import { useMemo, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Badge, Button, Card, EmptyState, FilterSelect, Notice, SearchInput, Toggle, cx, notify } from '@/components/ui';
import { fmtDate } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { SEVERITIES, saveCode } from '@/mocks/saRef';

const SEV_TONE = { critical: 'danger', major: 'warn', minor: 'yellow', info: 'info' };
const BLANK = { id: 'new', code: '', brand: 'Growatt', models: 'all', technical: '', client: '', severity: 'minor', autoTicket: false, clientClose: false, guide: ['', '', ''] };

function Editor({ code, isNew }) {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const [codes] = useSlice('saCodes');
  const { register, control, handleSubmit, watch, reset, setValue, formState: { errors } } = useForm({
    defaultValues: { ...code, guide: (code.guide.length ? code.guide : isNew ? code.guide : []).map((text) => ({ text })) },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'guide' });
  const severity = watch('severity');
  const critical = severity === 'critical';

  const submit = (f) => {
    const guide = f.guide.map((g) => g.text.trim()).filter(Boolean);
    if ((critical && guide.length < 3) || (guide.length && (guide.length < 3 || guide.length > 5))) { notify.error(t('ref.codes.guideRule')); return; }
    const saved = saveCode({ ...code, ...f, code: f.code.trim(), brand: f.brand.trim(), technical: f.technical.trim(), client: f.client.trim(), guide, clientClose: critical ? false : f.clientClose, id: isNew ? `c-${f.code.trim()}-${codes.length + 1}` : code.id });
    notify.success(t('ref.codes.saved', { code: saved.code }));
  };
  const req = { required: tc('form.required') };
  const dup = (v) => !codes.some((c) => c.id !== code.id && c.code === v.trim() && c.brand.toLowerCase() === watch('brand').trim().toLowerCase()) || t('ref.codes.duplicate');

  return (
    <Card as="section" className="w-full max-w-[760px] min-w-0 scroll-mt-24" id="code-editor" aria-labelledby="code-h">
      <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <h2 id="code-h" className="m-0 text-[17px] font-bold">{isNew ? t('ref.codes.newTitle') : t('ref.codes.editTitle', { code: code.code })}</h2>
        <SaField label={t('ref.codes.f.code')} required error={errors.code?.message}><input className="field" {...register('code', { ...req, validate: dup })} /></SaField>
        <SaField label={t('ref.codes.f.brand')} required error={errors.brand?.message}><input className="field" {...register('brand', req)} /></SaField>
        <SaField label={t('ref.codes.f.technical')} required error={errors.technical?.message}><input className="field" {...register('technical', req)} /></SaField>
        <SaField label={t('ref.codes.f.client')} required error={errors.client?.message}><input className="field" {...register('client', req)} /></SaField>
        <SaField select label={t('ref.codes.f.severity')} required>
          <select className="field font-semibold" {...register('severity', { onChange: (e) => { if (e.target.value === 'critical') setValue('clientClose', false); } })}>
            {SEVERITIES.map((s) => <option key={s} value={s}>{t(`ref.sev.${s}`)}</option>)}
          </select>
        </SaField>
        <div className="flex justify-between items-center gap-3 text-[13px]"><span id="lbl-auto">{t('ref.codes.f.autoTicket')}</span>
          <Controller name="autoTicket" control={control} render={({ field }) => <Toggle checked={!!field.value} onChange={field.onChange} label={t('ref.codes.f.autoTicket')} write />} />
        </div>
        <div className={cx('flex justify-between items-center gap-3 text-[13px]', critical && 'text-muted')}><span>{t('ref.codes.f.clientClose')}</span>
          <Controller name="clientClose" control={control} render={({ field }) => <Toggle checked={critical ? false : !!field.value} onChange={field.onChange} label={t('ref.codes.f.clientClose')} write disabled={critical} />} />
        </div>
        {critical ? <Notice tone="warn" className="!text-[12px]">{t('ref.codes.criticalNote')}</Notice> : null}
        <div>
          <h3 className="m-0 mb-2 text-[13px] font-bold">{t('ref.codes.guide')}</h3>
          <ol className="list-none m-0 p-0 flex flex-col gap-2">
            {fields.map((f, i) => (
              <li key={f.id} className="flex gap-2.5 items-start bg-white border border-line rounded-field px-3 py-2">
                <span className="w-6 h-6 rounded-full bg-brand-soft text-brand-dark text-[12px] font-bold flex items-center justify-center flex-none mt-1" aria-hidden="true">{i + 1}</span>
                <textarea rows={2} aria-label={t('ref.codes.step', { n: i + 1 })} className="flex-1 border-0 resize-none text-[13px] leading-[18px] bg-transparent focus:outline-none" {...register(`guide.${i}.text`)} />
                <button type="button" onClick={() => remove(i)} aria-label={t('ref.codes.removeStep', { n: i + 1 })} className="min-w-[32px] min-h-[32px] rounded-full text-muted hover:bg-slate-soft cursor-pointer">×</button>
              </li>
            ))}
          </ol>
          <Button variant="secondary" size="sm" write disabled={fields.length >= 5} className="mt-2.5 !font-semibold !text-brand-dark border-dashed" onClick={() => append({ text: '' })}>{t('ref.codes.addStep')}</Button>
        </div>
        <div className="flex justify-end gap-2.5 mt-1.5">
          <Button variant="secondary" onClick={() => reset()}>{t('modal.cancel')}</Button>
          <Button type="submit" write>{tc('actions.save')}</Button>
        </div>
      </form>
    </Card>
  );
}

export default function CodesTab({ selected, setSelected }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [codes] = useSlice('saCodes');
  const [q, setQ] = useState('');
  const [brand, setBrand] = useState('all');
  const [sev, setSev] = useState('all');
  const [guide, setGuide] = useState('all');

  const brands = [...new Set(codes.map((c) => c.brand))];
  const rows = useMemo(() => codes.filter((c) => {
    if (brand !== 'all' && c.brand !== brand) return false;
    if (sev !== 'all' && c.severity !== sev) return false;
    if (guide === 'with' && !c.guide.length) return false;
    if (guide === 'without' && c.guide.length) return false;
    const s = q.trim().toLowerCase();
    return !s || c.code.toLowerCase().includes(s) || c.technical.toLowerCase().includes(s) || c.client.toLowerCase().includes(s);
  }), [codes, q, brand, sev, guide]);

  const current = selected === 'new' ? BLANK : codes.find((c) => c.id === selected) || codes[0] || BLANK;
  const isNew = selected === 'new' || !codes.length;

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} label={t('ref.codes.searchPh')} placeholder={t('ref.codes.searchPh')} className="!flex-[1_1_280px]" />
        <FilterSelect label={t('ref.codes.brand')} value={brand} onChange={setBrand} options={[{ value: 'all', label: t('orgs.all') }, ...brands.map((b) => ({ value: b, label: b }))]} />
        <FilterSelect label={t('ref.codes.severity')} value={sev} onChange={setSev} options={[{ value: 'all', label: t('orgs.all') }, ...SEVERITIES.map((s) => ({ value: s, label: t(`ref.sev.${s}`) }))]} />
        <FilterSelect label={t('ref.codes.clientGuide')} value={guide} onChange={setGuide} options={[{ value: 'all', label: t('orgs.all') }, { value: 'with', label: t('ref.codes.withGuide') }, { value: 'without', label: t('ref.codes.withoutGuide') }]} />
      </div>
      <div className="flex flex-col gap-5">
        <Card padded={false} className="min-w-0 !p-2 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="tbl">
              <caption className="sr-only-abs">{t('ref.tabCodes')}</caption>
              <thead><tr>
                {['code', 'brand', 'technical', 'client', 'severity', 'auto', 'guide', 'close', 'modified'].map((k) => <th key={k} scope="col">{t(`ref.codes.cols.${k}`)}</th>)}
              </tr></thead>
              <tbody>
                {rows.map((c) => {
                  const on = c.id === selected;
                  return (
                    <tr key={c.id} onClick={() => { setSelected(c.id); document.getElementById('code-editor')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }} className={cx('cursor-pointer', on && 'bg-[rgba(237,243,255,.7)]')}>
                      <td><button type="button" onClick={() => setSelected(c.id)} aria-pressed={on} aria-label={t('ref.codes.select', { code: c.code })} className={cx('bg-transparent border-0 p-0 cursor-pointer text-[13px] text-ink min-h-[24px]', on && 'font-bold')}>{c.code}</button></td>
                      <td><span className="inline-block max-w-[120px] whitespace-normal">{c.brand} · {c.models === 'all' ? t('ref.codes.allModels') : c.models.join(', ')}</span></td>
                      <td><span className="inline-block max-w-[150px] whitespace-normal">{c.technical}</span></td>
                      <td><span className="inline-block max-w-[150px] whitespace-normal">{c.client}</span></td>
                      <td><Badge tone={SEV_TONE[c.severity]} dot>{t(`ref.sev.${c.severity}`)}</Badge></td>
                      <td>{c.autoTicket ? '✓' : '—'}</td>
                      <td>{c.guide.length ? t('ref.codes.steps', { count: c.guide.length }) : '—'}</td>
                      <td>{c.clientClose ? '✓' : c.severity === 'critical' ? `✕ ${t('ref.codes.critParen')}` : '✕'}</td>
                      <td>{fmtDate(c.modifiedAt, 'DD/MM/YYYY', lng)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!rows.length ? <EmptyState icon="search" title={t('ref.codes.empty')} /> : null}
        </Card>
        <Editor key={current.id} code={current} isNew={isNew} />
      </div>
    </>
  );
}
