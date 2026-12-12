'use client';
import { useMemo, useState } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Chips, DataTable, EmptyState, ExportMenu, FilterSelect, KPI, Modal, Notice, PageHeader, SearchInput, SelectField, TextField, TextareaField, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { fmtDate } from '@/lib/format';
import { NOW_ISO } from '@/lib/clock';
import type { CsvData } from '@/lib/csv';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { BRANDS, SEVERITIES, codeExists, deleteAlarmCode, saveAlarmCode } from '@/mocks/alarmCodes';
import type { TFunction } from 'i18next';
import type { AlarmCode, AlarmCodeValues } from '@/types/alarm';
import type { RoleId } from '@/types/roles';
import type { Severity } from '@/types/tickets';

type CodeModalProps = {
  code?: AlarmCode;
  orgId: string;
  types: string[];
  onClose: () => void;
  onSaved: (v: AlarmCodeValues, id?: string) => void;
  tc: TFunction;
  t: TFunction<'alarmcodes'>;
};

const SEV_TONE: Record<Severity, string> = { critical: 'danger', major: 'warn', minor: 'yellow', info: 'info' };
const FORM_ID = 'alarm-code-form';

/** Add / edit form (react-hook-form, French errors). Mounted only while open → state resets each time. */
function CodeModal({ code, orgId, types, onClose, onSaved, tc, t }: CodeModalProps) {
  const editing = !!code;
  const { register, handleSubmit, getValues, formState: { errors } } = useForm<AlarmCodeValues>({
    defaultValues: code
      ? { brand: code.brand, alarmType: code.alarmType, manufacturerCode: code.manufacturerCode, severity: code.severity, description: code.description }
      : { brand: BRANDS[0], alarmType: '', manufacturerCode: '', severity: 'minor', description: '' },
  });
  const req = { required: tc('form.required'), validate: (v: string) => v.trim() !== '' || tc('form.required') };
  return (
    <Modal open onClose={onClose} size="md" title={editing ? t('form.editTitle') : t('form.addTitle')} subtitle={t('form.subtitle')}
      footer={(<>
        <Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button>
        <Button type="submit" form={FORM_ID} write>{editing ? tc('actions.save') : t('form.add')}</Button>
      </>)}>
      <form id={FORM_ID} noValidate onSubmit={handleSubmit((v) => onSaved(v, code?.id))} className="flex flex-col gap-3.5">
        <SelectField label={t('f.brand')} required error={errors.brand?.message} options={BRANDS} {...register('brand', { required: tc('form.required') })} />
        <TextField label={t('f.type')} required error={errors.alarmType?.message} list="alarm-types" autoComplete="off" {...register('alarmType', req)} />
        <datalist id="alarm-types">{types.map((x) => <option key={x} value={x} />)}</datalist>
        <TextField label={t('f.code')} required error={errors.manufacturerCode?.message} autoComplete="off" dir="ltr"
          {...register('manufacturerCode', { ...req, validate: { filled: req.validate, unique: (v) => !codeExists(orgId, getValues('brand'), v, code?.id) || t('form.duplicate') } })} />
        <SelectField label={t('f.severity')} required error={errors.severity?.message} options={SEVERITIES.map((s) => ({ value: s, label: t(`sev.${s}`) }))} {...register('severity', { required: tc('form.required') })} />
        <TextareaField label={t('f.description')} required rows={3} error={errors.description?.message} {...register('description', req)} />
      </form>
    </Modal>
  );
}

/**
 * Codes alarme — the manufacturer alarm codes of the organisation.
 * Admin client + Installateur manage them (add / edit / delete); the Exploitant reads them only.
 */
export default function AlarmCodesPage({ role }: { role: RoleId }) {
  const { t } = useTranslation('alarmcodes');
  const { t: tc } = useTranslation();
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const canManage = role !== 'exploitant';
  const orgId = ctx?.org?.id!;
  const [all] = useSlice('alarmCodes');
  const codes = useMemo(() => all.filter((c) => c.orgId === orgId), [all, orgId]);

  const [q, setQ] = useState('');
  const [brand, setBrand] = useState('all');
  const [type, setType] = useState('all');
  const [sev, setSev] = useState('all');
  const [modal, setModal] = useState<{ code?: AlarmCode } | null>(null); // { code?: row }
  const [confirm, setConfirm] = useState<AlarmCode | null>(null);

  const types = useMemo(() => [...new Set(codes.map((c) => c.alarmType))].sort((a, b) => a.localeCompare(b, 'fr')), [codes]);
  const matches = (c: AlarmCode, ignoreSev: boolean) => (brand === 'all' || c.brand === brand) && (type === 'all' || c.alarmType === type) && (ignoreSev || sev === 'all' || c.severity === sev);
  const rows = useMemo(() => codes.filter((c) => matches(c, false)), [codes, brand, type, sev]); // eslint-disable-line react-hooks/exhaustive-deps
  const sevCount = (s: string) => codes.filter((c) => matches(c, true) && (s === 'all' || c.severity === s)).length;

  const actor = ctx?.user?.name || '—';
  const act = { actor, role, orgId, today: NOW_ISO.slice(0, 10) };
  const onSaved = (v: AlarmCodeValues, id?: string) => {
    const saved = saveAlarmCode(v, act, id);
    notify.success(t(id ? 'toast.saved' : 'toast.added', { brand: saved.brand, code: saved.manufacturerCode }));
    setModal(null);
  };
  const onDelete = () => {
    const c = deleteAlarmCode(confirm!.id, act)!;
    notify.success(t('toast.deleted', { brand: c.brand, code: c.manufacturerCode }));
    setConfirm(null);
  };

  const columns = useMemo((): ColumnDef<AlarmCode, unknown>[] => [
    { id: 'brand', header: t('col.brand'), accessorFn: (c) => c.brand, cell: ({ getValue }) => <strong>{getValue<string>()}</strong> },
    { id: 'type', header: t('col.type'), accessorFn: (c) => c.alarmType },
    { id: 'code', header: t('col.code'), accessorFn: (c) => c.manufacturerCode, cell: ({ getValue }) => <bdi dir="ltr" className="font-mono text-[13px]">{getValue<string>()}</bdi> },
    { id: 'severity', header: t('col.severity'), accessorFn: (c) => SEVERITIES.indexOf(c.severity), cell: ({ row: { original: c } }) => <Badge tone={SEV_TONE[c.severity]} dot>{t(`sev.${c.severity}`)}</Badge> },
    { id: 'description', header: t('col.description'), accessorFn: (c) => c.description, cell: ({ getValue }) => <span className="inline-block max-w-[360px] whitespace-normal">{getValue<string>()}</span> },
    { id: 'createdAt', header: t('col.createdAt'), accessorFn: (c) => c.createdAt, cell: ({ getValue }) => <bdi>{fmtDate(getValue<string>(), 'DD/MM/YYYY', lng)}</bdi> },
  ], [t, lng]);

  const rowActions = canManage ? (c: AlarmCode) => [
    { label: t('act.edit'), write: true, onClick: () => setModal({ code: c }) },
    { separator: true },
    { label: t('act.delete'), write: true, danger: true, onClick: () => setConfirm(c) },
  ] : undefined;

  const getCsv = (): CsvData<AlarmCode> => ({
    columns: [
      { label: t('col.brand'), key: 'brand' }, { label: t('col.type'), key: 'alarmType' }, { label: t('col.code'), key: 'manufacturerCode' },
      { label: t('col.severity'), value: (c) => t(`sev.${c.severity}`) }, { label: t('col.description'), key: 'description' }, { label: t('col.createdAt'), value: (c) => fmtDate(c.createdAt, 'DD/MM/YYYY', lng) },
    ],
    rows,
  });

  const filtersOn = q.trim() || brand !== 'all' || type !== 'all' || sev !== 'all';
  const reset = () => { setQ(''); setBrand('all'); setType('all'); setSev('all'); };
  const addBtn = canManage ? <Button write onClick={() => setModal({})}>{t('act.add')}</Button> : null;

  const empty = !codes.length
    ? <EmptyState icon="bell" title={t('empty.title')} action={addBtn}>{canManage ? t('empty.manage') : t('empty.readonly')}</EmptyState>
    : <EmptyState icon="search" title={t('empty.noResult')} action={<Button variant="secondary" onClick={reset}>{tc('actions.reset')}</Button>}>{t('empty.noResultHint')}</EmptyState>;

  return (
    <>
      <PageHeader title={t('title')} count={codes.length ? String(rows.length) : undefined} sub={t('sub')}
        actions={<>{codes.length ? <ExportMenu filename="codes-alarme" formats={['xlsx', 'csv']} getCsv={getCsv} entity={t('title')} /> : null}{addBtn}</>} />

      {!canManage ? <Notice tone="info">{t('readonlyNote')}</Notice> : null}

      <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]" role="group" aria-label={t('counters')}>
        <KPI icon="bell" label={t('kpi.total')} value={codes.length} sub={t('kpi.totalSub')} />
        {BRANDS.map((b) => <KPI key={b} icon="panel" label={b} value={codes.filter((c) => c.brand === b).length} sub={t('kpi.brandSub')} />)}
      </div>

      <div className="flex flex-wrap gap-2.5 items-center">
        <SearchInput value={q} onChange={setQ} label={t('searchLabel')} placeholder={t('searchPh')} className="!flex-[1_1_280px]" />
        <FilterSelect label={t('f.brand')} value={brand} onChange={setBrand} options={[{ value: 'all', label: tc('actions.all') }, ...BRANDS.map((b) => ({ value: b, label: b }))]} />
        <FilterSelect label={t('f.type')} value={type} onChange={setType} options={[{ value: 'all', label: tc('actions.all') }, ...types.map((x) => ({ value: x, label: x }))]} />
      </div>
      <Chips label={t('f.severity')} value={sev} onChange={setSev}
        options={[{ value: 'all', label: `${tc('actions.all')} (${sevCount('all')})` }, ...SEVERITIES.map((s) => ({ value: s, label: `${t(`sev.${s}`)} (${sevCount(s)})` }))]} />

      <DataTable columns={columns} data={rows} pageSize={8} globalFilter={q} getRowId={(c) => c.id} caption={t('title')}
        rowActions={rowActions} rowName={(c) => `${c.brand} ${c.manufacturerCode}`} actionsHeader={t('act.actions')} empty={empty}
        initialSort={{ id: 'createdAt', desc: true }} />
      {filtersOn && rows.length ? <p className="m-0 text-[12px] text-muted">{t('filtered', { count: rows.length, total: codes.length })}</p> : null}

      {modal ? <CodeModal key={modal.code?.id || 'new'} code={modal.code} orgId={orgId} types={types} onClose={() => setModal(null)} onSaved={onSaved} tc={tc} t={t} /> : null}

      <Modal open={!!confirm} onClose={() => setConfirm(null)} size="sm" title={t('confirm.title')}
        footer={(<>
          <Button variant="secondary" onClick={() => setConfirm(null)}>{tc('actions.cancel')}</Button>
          <Button variant="danger" write onClick={onDelete}>{t('act.delete')}</Button>
        </>)}>
        {confirm ? <p className="m-0 text-[14px]">{t('confirm.body', { brand: confirm.brand, code: confirm.manufacturerCode })}</p> : null}
      </Modal>
    </>
  );
}
