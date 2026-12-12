'use client';
import { useMemo, useRef, useState } from 'react';
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Modal, Notice, TextField, notify, cx } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { clientDirectory, createClientAccount, findClientByEmail } from '@/mocks/clients';
import type { ClientEntry } from '@/types/installateur';

/** an option of the combobox: a client, or the « + Créer un nouveau client » entry (id only) */
type PickerOption = Partial<ClientEntry> & { id: string };
const CREATE: PickerOption = { id: '__create__' };

/** the clients the current role may pick (own perimeter only) */
export function useClientDirectory() {
  const ctx = useRoleCtx();
  const [people] = useSlice('people');
  const [instClients] = useSlice('instClients');
  const [sites] = useSlice('sites');
  return useMemo(
    () => clientDirectory({ role: ctx.role, userId: ctx.user.id, orgId: ctx.org?.id!, perimeter: ctx.perimeter, people, instClients, sites }),
    [ctx.role, ctx.user.id, ctx.org?.id, ctx.perimeter, people, instClients, sites],
  );
}

/**
 * « Client » field of the site form: a search box (combobox) over the user's own clients,
 * with « + Créer un nouveau client » at the end of the list (opens a small popup).
 *   value = client id · onChange(id) · aria = props from <Field> (id, aria-invalid, aria-describedby)
 */
type ClientPickerProps = {
  value: string;
  onChange: (id: string) => void;
  /** props from <Field> (id, aria-invalid, aria-describedby, aria-required) */
  aria?: { id?: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; 'aria-required'?: boolean };
  clients: Pick<ClientEntry, 'id' | 'name' | 'email'>[];
  onCreateRequest: () => void;
  suspended?: boolean;
};
export default function ClientPicker({ value, onChange, aria = {}, clients, onCreateRequest, suspended = false }: ClientPickerProps) {
  const { t } = useTranslation('sites');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const selected = clients.find((c) => c.id === value) || null;
  const q = query.trim().toLowerCase();
  const shown = q ? clients.filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(q)) : clients;
  return (
    <Combobox value={selected} onChange={(c: PickerOption | null) => { if (c?.id === CREATE.id) { setQuery(''); inputRef.current?.blur(); onCreateRequest(); } else { onChange(c?.id || ''); } }} onClose={() => setQuery('')} immediate>
      <ComboboxInput ref={inputRef} {...aria} className="field" autoComplete="off" placeholder={t('picker.placeholder')} aria-label={undefined}
        displayValue={(c: PickerOption | null) => c?.name || ''} onChange={(e) => setQuery(e.target.value)} />
      {suspended ? null : <ComboboxOptions anchor="bottom start" modal={false} aria-label={t('picker.placeholder')}
        className="z-[80] w-[var(--input-width)] [--anchor-gap:4px] [--anchor-max-height:18rem] rounded-field bg-white border border-line shadow-pop p-1.5 empty:invisible">
        {shown.map((c) => (
          <ComboboxOption key={c.id} value={c} className="flex flex-col px-3 py-2 min-h-[44px] justify-center rounded-[10px] cursor-pointer text-[14px] data-[focus]:bg-brand-soft data-[selected]:font-bold">
            <span className="font-semibold">{c.name}</span>
            {c.email ? <bdi className="text-[12px] text-muted">{c.email}</bdi> : null}
          </ComboboxOption>
        ))}
        {!shown.length ? <div role="status" className="px-3 py-2 text-[13px] text-muted">{t('picker.empty')}</div> : null}
        <ComboboxOption value={CREATE} className="flex items-center px-3 min-h-[44px] rounded-[10px] cursor-pointer text-[14px] font-semibold text-brand-dark border-t border-line mt-1 data-[focus]:bg-brand-soft">
          {t('picker.create')}
        </ComboboxOption>
      </ComboboxOptions>}
    </Combobox>
  );
}

/** an existing client found by e-mail, and whether it is in the user's own list */
type DupClient = NonNullable<ReturnType<typeof findClientByEmail>> & { own: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** small popup « Nouveau client »: name, e-mail, phone (optional). Duplicate e-mail → offer to select the existing client. */
type NewClientValues = { name: string; email: string; tel: string };
type NewClientPopupProps = { clients: Pick<ClientEntry, 'id'>[]; onClose: () => void; onDone: (clientId: string) => void };
export function NewClientPopup({ clients, onClose, onDone }: NewClientPopupProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const [people] = useSlice('people');
  const [instClients] = useSlice('instClients');
  const [dup, setDup] = useState<DupClient | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<NewClientValues>({ defaultValues: { name: '', email: '', tel: '' }, shouldFocusError: true });

  const submit = (v: NewClientValues) => {
    const name = v.name.trim(); const email = v.email.trim(); const tel = v.tel.trim();
    const existing = findClientByEmail(email, people, instClients);
    if (existing) { setDup({ ...existing, own: clients.some((c) => c.id === existing.id) }); return; }
    const c = createClientAccount({ name, email, tel }, { actor: ctx.user.name, role: ctx.role, userId: ctx.user.id, orgId: ctx.org?.id! });
    notify.success(t('picker.popup.created', { name: c.name, email: c.email }));
    onDone(c.id);
  };

  return (
    <Modal open onClose={onClose} size="sm" title={t('picker.popup.title')} subtitle={t('picker.popup.sub')}
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="new-client-form">{t('picker.popup.submit')}</Button></>}>
      <form id="new-client-form" noValidate onSubmit={(e) => { e.stopPropagation(); handleSubmit(submit)(e); }} className="flex flex-col gap-3">
        <TextField label={t('picker.popup.name')} required autoComplete="off" error={errors.name?.message} {...register('name', { required: tc('form.required'), validate: (x) => !!x.trim() || tc('form.required') })} />
        <TextField label={t('picker.popup.email')} required type="email" dir="ltr" autoComplete="off" error={errors.email?.message}
          {...register('email', { required: tc('form.required'), validate: (x) => EMAIL_RE.test(x.trim()) || tc('form.email'), onChange: () => setDup(null) })} />
        <TextField label={t('picker.popup.tel')} type="tel" dir="ltr" inputMode="tel" autoComplete="off" error={errors.tel?.message}
          {...register('tel', { validate: (x) => !x.trim() || /^[+\d][\d\s().-]{5,}$/.test(x.trim()) || tc('form.phone') })} />
        {dup ? (
          <Notice tone="warn" action={dup.own ? <Button variant="secondary" size="sm" onClick={() => { notify.info(t('picker.popup.selectedExisting', { name: dup.name })); onDone(dup.id); }}>{t('picker.popup.dupSelect')}</Button> : null}>
            <strong className="block">{t('picker.popup.dupTitle')}</strong>
            {dup.own ? <span className={cx('text-[13px]')}>{t('picker.popup.dupText', { name: dup.name, email: dup.email })}</span> : <span className="text-[13px]">{t('picker.popup.dupOther')}</span>}
          </Notice>
        ) : null}
      </form>
    </Modal>
  );
}
