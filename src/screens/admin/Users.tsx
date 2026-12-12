'use client';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Chips, DataTable, Drawer, Modal, Notice, PageHeader, SearchInput, SelectField, TextField, notify, useWriteProps } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { ATTACH_ROLES, TECHNICIANS_ELSEWHERE } from '@/mocks/admin';
import { Pill } from '@/screens/logs/parts';
import type { ReactNode } from 'react';
import type { FieldErrors } from 'react-hook-form';
import type { ColumnDef } from '@tanstack/react-table';
import type { TFunction } from 'i18next';
import type { OrgUser, OrgUserStatus } from '@/types/admin';
import type { Updater } from '@/types/common';

/** Form values of the invite drawer. */
type InviteForm = { email: string; firstName: string; lastName: string; role: OrgUser['role']; attachedId: string };
type InviteDrawerProps = {
  open: boolean;
  onClose: () => void;
  prefill: boolean;
  users: OrgUser[];
  setUsers: (v: Updater<OrgUser[]>) => OrgUser[];
  actor: string;
  t: TFunction<'admin'>;
  tc: TFunction;
  roleName: (r: OrgUser['role']) => string;
};

const ROLES: OrgUser['role'][] = ['exploitant', 'installateur', 'technicien', 'client'];
const STATUS_TONE: Record<OrgUserStatus, string> = { active: 'ok', invited: 'warn', disabled: 'muted' };
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

/** inline text action of the « Actions » column (a write control: disabled with the read-only tooltip) */
type ActionLinkProps = { onClick: () => void; danger?: boolean; children: ReactNode; label: string };
function ActionLink({ onClick, danger, children, label }: ActionLinkProps) {
  const w = useWriteProps(true);
  return <button type="button" onClick={onClick} title={label} {...w} className={`bg-transparent border-0 p-0 font-semibold cursor-pointer min-h-[24px] ${danger ? 'text-danger' : 'text-brand'} disabled:opacity-50 disabled:cursor-not-allowed`}>{children}</button>;
}

/** Admin client › Utilisateurs: filter chips + search + table, invite drawer (react-hook-form), resend / disable / reactivate / remove. */
export default function Users() {
  const { t } = useTranslation('admin');
  const { t: tc } = useTranslation();
  const ctx = useRoleCtx();
  const [users, setUsers] = useSlice('orgUsers');
  const [invParam] = useQueryParam('invitation');
  const [chip, setChip] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState(false);
  const [confirm, setConfirm] = useState<{ kind: 'disable' | 'remove'; user: OrgUser } | null>(null); // { kind: 'disable' | 'remove', user }
  const actor = ctx?.user?.name || 'Sana Ferchichi';

  useEffect(() => { if (invParam === 'ouvert') { setPrefill(true); setOpen(true); } }, [invParam]);

  const byId = (id: string) => users.find((u) => u.id === id);
  const roleName = (r: OrgUser['role']) => t(`users.roleNames.${r}`);
  const counts = useMemo(() => ({
    all: users.length, invited: users.filter((u) => u.status === 'invited').length,
    ...(Object.fromEntries(ROLES.map((r) => [r, users.filter((u) => u.role === r).length])) as Record<OrgUser['role'], number>),
  }), [users]);
  const visible = useMemo(() => users.filter((u) => chip === 'all' || (chip === 'invited' ? u.status === 'invited' : u.role === chip)), [users, chip]);

  const audit = (type: string, user: OrgUser, detail: string) => logAudit({ actor, role: 'admin', action: `#${type}`, target: `${t('users.audit.objUser')} · ${user.name}`, detail });
  const setStatus = (u: OrgUser, status: OrgUserStatus) => setUsers((l) => l.map((x) => (x.id === u.id ? { ...x, status } : x)));
  const disable = (u: OrgUser) => { setStatus(u, 'disabled'); notify.success(t('users.toast.disabled', { name: u.name })); audit('statut', u, t('users.audit.disable')); setConfirm(null); };
  const enable = (u: OrgUser) => { setStatus(u, 'active'); notify.success(t('users.toast.enabled', { name: u.name })); audit('statut', u, t('users.audit.enable')); };
  const resend = (u: OrgUser) => { notify.success(t('users.toast.resent', { email: u.email })); audit('invitation', u, t('users.audit.resend', { email: u.email })); };
  const remove = (u: OrgUser) => { setUsers((l) => l.filter((x) => x.id !== u.id)); notify.success(t('users.toast.removed', { name: u.name })); audit('statut', u, t('users.audit.remove')); setConfirm(null); };

  const columns = useMemo((): ColumnDef<OrgUser, unknown>[] => [
    { id: 'user', header: t('users.col.user'), accessorFn: (u) => u.name, cell: ({ row: { original: u } }) => (
      <div className="flex gap-2.5 items-center">
        <span className="w-8 h-8 rounded-full bg-brand-soft text-brand flex items-center justify-center font-semibold text-[12px] flex-none" aria-hidden="true">{initials(u.name)}</span>
        <div><div className="font-semibold">{u.name}</div><div className="text-[12px] text-muted-design"><bdi dir="ltr">{u.email}</bdi></div></div>
      </div>
    ) },
    { id: 'role', header: t('users.col.role'), accessorFn: (u) => roleName(u.role) },
    { id: 'attached', header: t('users.col.attached'), accessorFn: (u) => (u.attachedId ? byId(u.attachedId)?.name || '' : ''), cell: ({ row: { original: u } }) => (u.attachedId ? byId(u.attachedId)?.name || '—' : '—') },
    { id: 'status', header: t('users.col.state'), accessorFn: (u) => u.status, cell: ({ row: { original: u } }) => <Pill tone={STATUS_TONE[u.status]} className="!font-semibold">{t(`users.status.${u.status}`)}</Pill> },
    { id: 'last', header: t('users.col.lastLogin'), accessorFn: (u) => u.lastLogin || '', cell: ({ row: { original: u } }) => (u.lastLogin === 'now' ? t('users.justNow') : u.lastLogin ? <bdi>{u.lastLogin}</bdi> : '—') },
    { id: 'actions', header: t('users.col.actions'), enableSorting: false, cell: ({ row: { original: u } }) => {
      if (u.id === 'ou-sana') return <button type="button" onClick={() => notify.info(t('users.act.selfNote'))} title={t('users.act.selfNote')} className="bg-transparent border-0 p-0 font-semibold cursor-pointer min-h-[24px] text-ink">{t('users.act.none')}</button>;
      const lbl = (a: string) => t('users.act.for', { action: t(`users.act.${a}`), name: u.name });
      return (
        <span className="inline-flex gap-3">
          {u.status === 'invited' ? <ActionLink label={lbl('resend')} onClick={() => resend(u)}>{t('users.act.resend')}</ActionLink>
            : u.status === 'disabled' ? <ActionLink label={lbl('enable')} onClick={() => enable(u)}>{t('users.act.enable')}</ActionLink>
              : <ActionLink label={lbl('disable')} onClick={() => setConfirm({ kind: 'disable', user: u })}>{t('users.act.disable')}</ActionLink>}
          <ActionLink danger label={lbl('remove')} onClick={() => setConfirm({ kind: 'remove', user: u })}>{t('users.act.remove')}</ActionLink>
        </span>
      );
    } },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [t, users]);

  const chips = [{ value: 'all', label: t('users.chips.all'), count: counts.all }, ...ROLES.map((r) => ({ value: r, label: t(`users.chips.${r}`), count: counts[r] })), { value: 'invited', label: t('users.chips.invited'), count: counts.invited }];
  const closeDrawer = () => { setOpen(false); setPrefill(false); };

  return (
    <>
      <PageHeader title={tc('nav.admin.users')} count={users.length}
        actions={<Button write onClick={() => { setPrefill(false); setOpen(true); }}>{t('users.invite')}</Button>} />
      <div className="flex flex-wrap gap-2 items-center">
        <Chips label={t('users.filtersLabel')} value={chip} onChange={setChip} options={chips} />
        <SearchInput value={q} onChange={setQ} label={t('users.searchLabel')} placeholder={t('users.searchPlaceholder')} className="!h-10 !flex-[1_1_240px]" />
      </div>
      <DataTable columns={columns} data={visible} pageSize={8} globalFilter={q} getRowId={(u) => u.id} caption={tc('nav.admin.users')} />

      <InviteDrawer open={open} onClose={closeDrawer} prefill={prefill} users={users} setUsers={setUsers} actor={actor} t={t} tc={tc} roleName={roleName} />

      <Modal open={!!confirm} onClose={() => setConfirm(null)} size="sm"
        title={confirm ? t(`users.confirm.${confirm.kind}Title`, { name: confirm.user.name }) : ''}
        footer={confirm ? (<>
          <Button variant="secondary" onClick={() => setConfirm(null)}>{tc('actions.cancel')}</Button>
          <Button variant="danger" write onClick={() => (confirm.kind === 'remove' ? remove(confirm.user) : disable(confirm.user))}>{t(`users.act.${confirm.kind}`)}</Button>
        </>) : null}>
        {confirm ? <p className="m-0 text-[14px]">{t(`users.confirm.${confirm.kind}Body`, { name: confirm.user.name })}</p> : null}
      </Modal>
    </>
  );
}

const DEFAULTS: InviteForm = { email: '', firstName: '', lastName: '', role: 'technicien', attachedId: 'ou-med' };
const PREFILL: InviteForm = { email: 'k.jebali@exemple.tn', firstName: 'Karim', lastName: 'Jebali', role: 'technicien', attachedId: 'ou-med' };

function InviteDrawer({ open, onClose, prefill, users, setUsers, actor, t, tc, roleName }: InviteDrawerProps) {
  const { register, handleSubmit, watch, reset, setValue, setFocus, formState: { errors } } = useForm<InviteForm>({ defaultValues: DEFAULTS });
  useEffect(() => { if (open) reset(prefill ? PREFILL : DEFAULTS); }, [open, prefill, reset]);
  const role = watch('role');
  const email = (watch('email') || '').trim().toLowerCase();
  const elsewhere = role === 'technicien' && TECHNICIANS_ELSEWHERE.includes(email);
  const options = users.filter((u) => ATTACH_ROLES[role]?.includes(u.role) && u.status !== 'disabled');
  // keep the « attached to » choice valid when the role changes
  useEffect(() => { if (open && !options.some((o) => o.id === watch('attachedId'))) setValue('attachedId', options[0]?.id || ''); }, [role, open]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = (v: InviteForm) => {
    const mail = v.email.trim();
    const existing = users.find((u) => u.email.toLowerCase() === mail.toLowerCase());
    if (existing && !elsewhere) { notify.error(t('users.drawer.alreadyMember')); setFocus('email'); return; }
    const name = `${v.firstName} ${v.lastName}`.trim() || mail.split('@')[0];
    if (!existing) setUsers((l) => [...l, { id: `ou-${Date.now()}`, name, email: mail, role: v.role, attachedId: v.attachedId, status: 'invited', lastLogin: null }]);
    notify.success(t(elsewhere ? 'users.toast.invitedExisting' : 'users.toast.invited', { email: mail }));
    logAudit({ actor, role: 'admin', action: '#invitation', target: t('users.audit.objUser'), detail: t('users.audit.invite', { email: mail, role: roleName(v.role) }) });
    onClose();
  };
  const onInvalid = (errs: FieldErrors<InviteForm>) => { const k = Object.keys(errs)[0] as keyof InviteForm; if (k) setFocus(k); };

  return (
    <Drawer open={open} onClose={onClose} title={t('users.drawer.title')} width={480}
      footer={<div className="flex justify-end gap-2.5"><Button variant="secondary" onClick={onClose}>{t('users.drawer.cancel')}</Button><Button write type="submit" form="invite-form">{t('users.drawer.send')}</Button></div>}>
      <form id="invite-form" noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="flex flex-col gap-4 px-6 py-4">
        <TextField label={t('users.drawer.email')} required type="email" dir="ltr" autoComplete="off" error={errors.email?.message}
          {...register('email', { required: tc('form.required'), pattern: { value: /^\S+@\S+\.\S+$/, message: tc('form.email') } })} />
        {elsewhere ? <Notice tone="info">{t('users.drawer.knownElsewhere')}</Notice> : null}
        <div className="grid grid-cols-2 gap-3">
          <TextField label={t('users.drawer.firstName')} autoComplete="off" {...register('firstName')} />
          <TextField label={t('users.drawer.lastName')} autoComplete="off" {...register('lastName')} />
        </div>
        <fieldset className="border-0 p-0 m-0 flex flex-col gap-1.5">
          <legend className="text-[13px] font-semibold p-0 mb-1.5">{t('users.drawer.role')} <span className="text-danger" aria-hidden="true">*</span></legend>
          <div className="grid grid-cols-2 gap-2.5">
            {ROLES.map((r) => (
              <label key={r} className={`flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-field text-[14px] cursor-pointer border ${role === r ? 'border-2 border-brand bg-brand-soft font-semibold' : 'border-line bg-white/60'}`}>
                <input type="radio" value={r} {...register('role')} className="w-4 h-4 accent-brand" />{roleName(r)}
              </label>
            ))}
          </div>
        </fieldset>
        <SelectField label={t('users.drawer.attached')} required error={errors.attachedId?.message}
          {...register('attachedId', { required: t('users.drawer.attachedRequired') })}
          options={options.map((o) => ({ value: o.id, label: t('users.attachedOption', { name: o.name, role: roleName(o.role) }) }))} />
      </form>
    </Drawer>
  );
}
