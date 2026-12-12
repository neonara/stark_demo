'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ColumnDef } from '@tanstack/react-table';
import { useForm } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
import type { InstClient, InstClientType } from '@/types/installateur';
import type { Site } from '@/types/core';
import { useTranslation } from 'react-i18next';
import { Button, DataTable, Drawer, Field, Modal, SearchInput, Badge, notify } from '@/components/ui';
import { Title } from '../_shared/opsui';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import { useSlice } from '@/mocks/store';
import { useQueryParam } from '@/lib/query';
import { createClient } from '@/mocks/installateur';
import '@/mocks/installateur';
import { logAudit } from '@/mocks/audit';
import { fmtDate } from '@/lib/format';

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const DEMO: CreateAccessForm = { type: 'person', first: 'Mounir', last: 'Khelifi', mail: 'm.khelifi@exemple', tel: '+216 98 000 000', city: 'Nabeul', createSite: true };
const EMPTY: CreateAccessForm = { type: 'person', first: '', last: '', mail: '', tel: '', city: '', createSite: true };

/** values of the « Créer un accès client » form */
type CreateAccessForm = { type: InstClientType; first: string; last: string; mail: string; tel: string; city: string; createSite: boolean };
type CreateAccessDrawerProps = { open: boolean; onClose: () => void; demo?: boolean };
export function CreateAccessDrawer({ open, onClose, demo }: CreateAccessDrawerProps) {
  const { t } = useTranslation('installateur');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const router = useRouter();
  const { register, handleSubmit, reset, setFocus, watch, trigger, formState: { errors } } = useForm({ defaultValues: EMPTY, mode: 'onSubmit' });
  const type = watch('type');
  useEffect(() => {
    if (!open) return;
    reset(demo ? DEMO : EMPTY);
    if (demo) setTimeout(() => trigger('mail'), 0); // the design opens with its invalid e-mail error
  }, [open, demo, reset, trigger]);
  const onSubmit = (v: CreateAccessForm) => {
    const c = createClient({ ...v, actor: ctx.user.name, role: ctx.role });
    notify.success(t('create.done', { name: c.name, email: v.mail }));
    onClose();
    if (v.createSite) router.push(`${hrefFor('installateur', 'sites/nouveau')}?client=${c.id}`);
  };
  const onInvalid = (errs: FieldErrors<CreateAccessForm>) => { const first = (['first', 'last', 'mail', 'tel'] satisfies (keyof CreateAccessForm)[]).find((k) => errs[k]); if (first) setFocus(first); };
  return (
    <Drawer open={open} onClose={onClose} title={t('create.title')} width={500}
      footer={<div className="flex justify-end gap-2.5"><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="create-access-form">{t('create.submit')}</Button></div>}>
      <form id="create-access-form" noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="px-6 py-4 flex flex-col gap-4">
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-[13px] font-semibold mb-1.5">{t('create.type')} <span className="text-danger" aria-hidden="true">*</span></legend>
          <div className="grid grid-cols-2 gap-3">
            {['person', 'pro'].map((k) => (
              <label key={k} className={`flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-field border-2 cursor-pointer text-[14px] ${type === k ? 'border-brand bg-brand-soft font-semibold' : 'border-line bg-white/60'}`}>
                <input type="radio" value={k} className="w-[18px] h-[18px]" {...register('type')} /> {t(`create.type_${k}`)}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('create.first')} required error={errors.first?.message}>
            <input className="field" autoComplete="given-name" {...register('first', { required: tc('form.required') })} />
          </Field>
          <Field label={t('create.last')} required error={errors.last?.message}>
            <input className="field" autoComplete="family-name" {...register('last', { required: tc('form.required') })} />
          </Field>
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold text-ink">{t('create.mail')} <span className="text-danger" aria-hidden="true">*</span></span>
          <input type="email" dir="ltr" className="field" autoComplete="off" aria-required="true" aria-invalid={errors.mail ? true : undefined} {...register('mail', { required: tc('form.required'), pattern: { value: EMAIL_RE, message: t('create.mailInvalid') } })} />
          {errors.mail ? <span role="alert" className="text-[12px] font-semibold text-danger">{errors.mail.message}</span> : null}
        </label>
        <Field label={t('create.tel')} required error={errors.tel?.message}>
          <input type="tel" dir="ltr" className="field" autoComplete="off" {...register('tel', { required: tc('form.required'), pattern: { value: /^\+?[\d\s]{8,}$/, message: tc('form.phone') } })} />
        </Field>
        <Field label={t('create.city')}>
          <input className="field" autoComplete="off" {...register('city')} />
        </Field>
        <label className="flex items-center gap-2.5 min-h-[44px] text-[14px] cursor-pointer"><input type="checkbox" className="w-[18px] h-[18px]" {...register('createSite')} /> {t('create.createSite')}</label>
        <div className="text-[12px] leading-[18px] text-ink-2 bg-white/60 rounded-field p-3">{t('create.note')}</div>
      </form>
    </Drawer>
  );
}

type ClientModalProps = { client: InstClient | null; onClose: () => void; sites: Site[] };
function ClientModal({ client, onClose, sites }: ClientModalProps) {
  const { t, i18n } = useTranslation('installateur');
  const own = client ? sites.filter((s) => s.client === client.name) : [];
  return (
    <Modal open={!!client} onClose={onClose} title={client?.name} subtitle={client ? `${t(`create.type_${client.type}`)}${client.city ? ` · ${client.city}` : ''}` : ''}>
      {client ? (
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[14px]">
          <dt className="text-muted">{t('clients.col.mail')}</dt><dd className="m-0 font-semibold" dir="ltr">{client.mail}</dd>
          <dt className="text-muted">{t('clients.col.phone')}</dt><dd className="m-0 font-semibold" dir="ltr">{client.tel}</dd>
          <dt className="text-muted">{t('clients.col.access')}</dt><dd className="m-0 font-semibold">{t(`clients.access.${client.access}`)}</dd>
          <dt className="text-muted">{t('clients.col.ai')}</dt><dd className="m-0 font-semibold">{t(`clients.ai.${client.ai}`)}</dd>
          <dt className="text-muted">{t('clients.col.created')}</dt><dd className="m-0 font-semibold"><bdi>{fmtDate(client.created, 'DD/MM/YYYY', i18n.language)}</bdi></dd>
          <dt className="text-muted">{t('clients.col.sites')}</dt>
          <dd className="m-0 font-semibold">{own.length ? own.map((s) => s.name).join(', ') : t('clients.noSite')}</dd>
        </dl>
      ) : null}
    </Modal>
  );
}

/** installateur:clients — « Mes clients » + drawer « Créer un accès client » */
export default function ClientsPage() {
  const { t, i18n } = useTranslation('installateur');
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [clients] = useSlice('instClients');
  const [etat, setEtat] = useQueryParam('etat');
  const [q, setQ] = useState('');
  const [view, setView] = useState<InstClient | null>(null);
  const open = etat === 'creer-acces' || etat === 'creer-acces-vide';

  const resend = (c: InstClient) => {
    logAudit({ actor: ctx.user.name, role: ctx.role, action: 'Invitation renvoyée', target: c.name, detail: c.mail });
    notify.success(t('clients.resent', { email: c.mail }));
  };
  const columns = useMemo((): ColumnDef<InstClient, unknown>[] => [
    { id: 'name', accessorKey: 'name', header: t('clients.col.client'), cell: ({ row: { original: c } }) => <><div className="font-bold">{c.name}</div><div className="text-[12px] text-muted" dir="ltr">{c.mail}</div></> },
    { accessorKey: 'tel', header: t('clients.col.phone'), cell: ({ getValue }) => <bdi dir="ltr">{getValue<string>()}</bdi> },
    { accessorKey: 'sites', header: t('clients.col.sites') },
    { id: 'access', accessorKey: 'access', header: t('clients.col.access'), cell: ({ getValue }) => <Badge tone={getValue() === 'active' ? 'ok' : 'warn'} className="font-bold">{t(`clients.access.${getValue<string>()}`)}</Badge> },
    { id: 'ai', accessorKey: 'ai', header: t('clients.col.ai'), cell: ({ getValue }) => (getValue() === 'none' ? '—' : t(`clients.ai.${getValue<string>()}`)) },
    { accessorKey: 'created', header: t('clients.col.created'), cell: ({ getValue }) => <bdi>{fmtDate(getValue<string>(), 'DD/MM/YYYY', lng)}</bdi> },
    { id: 'actions', header: t('clients.col.actions'), enableSorting: false, cell: ({ row: { original: c } }) => (c.access === 'invited'
      ? <Button write variant="ghost" size="sm" onClick={() => resend(c)}>{t('clients.resend')}</Button>
      : <button type="button" onClick={() => setView(c)} className="font-semibold text-brand-dark underline bg-transparent border-0 cursor-pointer min-h-[36px]">{t('clients.view')}</button>) },
  ], [t, lng]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Title size="lg" title={t('clients.title')} sub={t('clients.sub')}
        actions={<Button write onClick={() => setEtat('creer-acces-vide')} className="!h-11 !px-[18px] !rounded-field">{t('clients.create')}</Button>} />
      <div className="flex flex-wrap gap-3"><SearchInput value={q} onChange={setQ} label={t('clients.searchLabel')} placeholder={t('clients.searchPh')} className="max-w-[420px]" /></div>
      <DataTable columns={columns} data={clients} globalFilter={q} getRowId={(c) => c.id} caption={t('clients.title')} />
      <CreateAccessDrawer open={open} onClose={() => setEtat('')} demo={etat === 'creer-acces'} />
      <ClientModal client={view} onClose={() => setView(null)} sites={ctx.perimeter} />
    </>
  );
}
