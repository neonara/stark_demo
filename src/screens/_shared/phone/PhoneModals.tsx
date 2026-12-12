'use client';
// Modals shared by the two phone apps: language, password, profile, sessions. tone = 'dark' (Client) | 'light' (Technicien).
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Modal, Button, notify, useWriteProps } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useLanguage } from '@/components/I18nProvider';
import { LANGS } from '@/lib/i18n';
import { fmtDateTime } from '@/lib/format';
import type { DeviceSession } from '@/types/technicien';

/** 'dark' (Client) | 'light' (Technicien). */
type PhoneTone = 'dark' | 'light';
/** ARIA attributes PField hands to its control. */
export type PFieldAria = { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string };
/** Editable fields of ProfileModal. */
export type PhoneProfileValues = { name: string; email: string; phone: string };
type PhoneModalProps = { open: boolean; onClose: () => void; tone?: PhoneTone };

/** labelled input for both tones */
type PFieldProps = { label: ReactNode; error?: ReactNode; tone?: PhoneTone; children: (aria: PFieldAria) => ReactNode };
export function PField({ label, error, tone = 'light', children }: PFieldProps) {
  const id = useId();
  const aria: PFieldAria = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-e` : undefined };
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={cx('text-[13px] font-semibold', tone === 'dark' ? 'text-white' : 'text-ink')}>{label}</label>
      {children(aria)}
      {error ? <div id={`${id}-e`} role="alert" className={cx('text-[12px] font-semibold', tone === 'dark' ? 'text-[#ff9aa1]' : 'text-danger')}>{error}</div> : null}
    </div>
  );
}

/** footer button: sun (primary) / outline on dark, kit Button on light */
type PBtnProps = { tone?: PhoneTone; primary?: boolean; write?: boolean; children?: ReactNode } & Omit<ComponentProps<'button'>, 'children'>;
export function PBtn({ tone = 'light', primary = false, write = false, children, ...rest }: PBtnProps) {
  const guard = useWriteProps(write);
  if (tone === 'light') return <Button variant={primary ? 'primary' : 'secondary'} write={write} {...rest}>{children}</Button>;
  return (
    <button type="button" {...guard} {...rest}
      className={cx('min-h-[46px] px-4 rounded-[14px] text-[14px] disabled:opacity-50 disabled:cursor-not-allowed', primary ? 'bg-sun text-navy-2 font-extrabold' : 'border border-white/35 bg-white/[.08] text-white font-bold')}>{children}</button>
  );
}

export function LanguageModal({ open, onClose, tone = 'light' }: PhoneModalProps) {
  const { t } = useTranslation('phone');
  const { lng, setLanguage } = useLanguage();
  const dark = tone === 'dark';
  return (
    <Modal open={open} onClose={onClose} tone={tone} size="sm" title={t('language.title')} footer={<PBtn tone={tone} onClick={onClose}>{t('close')}</PBtn>}>
      <div role="radiogroup" aria-label={t('language.title')} className="flex flex-col gap-2">
        {LANGS.map((l) => {
          const on = l.code === lng;
          return (
            <button key={l.code} type="button" role="radio" aria-checked={on} lang={l.code}
              onClick={() => { setLanguage(l.code); notify.success(t('language.saved', { lang: l.label })); }}
              className={cx('min-h-[48px] px-4 rounded-[14px] flex items-center justify-between font-semibold border text-start',
                on ? (dark ? 'bg-white text-navy-2 border-white' : 'bg-brand-soft border-brand text-brand') : (dark ? 'bg-white/10 border-white/20 text-white' : 'bg-white border-line text-ink'))}>
              {l.label}{on ? <span aria-hidden="true">✓</span> : null}
            </button>
          );
        })}
      </div>
    </Modal>
  );
}

export function PasswordModal({ open, onClose, tone = 'light' }: PhoneModalProps) {
  const { t } = useTranslation('phone');
  const { t: tc } = useTranslation('common');
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm({ defaultValues: { current: '', next: '', confirm: '' } });
  const close = () => { reset(); onClose(); };
  const submit = () => { notify.success(t('password.done')); close(); };
  const input = 'field';
  return (
    <Modal open={open} onClose={close} tone={tone} size="sm" title={t('password.title')}
      footer={<><PBtn tone={tone} onClick={close}>{tc('actions.cancel')}</PBtn><PBtn tone={tone} primary write onClick={handleSubmit(submit)}>{tc('actions.save')}</PBtn></>}>
      <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <PField tone={tone} label={t('password.current')} error={errors.current?.message}>
          {(p) => <input type="password" autoComplete="current-password" className={input} {...p} {...register('current', { required: tc('form.required') })} />}
        </PField>
        <PField tone={tone} label={t('password.next')} error={errors.next?.message}>
          {(p) => <input type="password" autoComplete="new-password" className={input} {...p} {...register('next', { required: tc('form.required'), minLength: { value: 8, message: tc('form.minLength', { count: 8 }) } })} />}
        </PField>
        <PField tone={tone} label={t('password.confirm')} error={errors.confirm?.message}>
          {(p) => <input type="password" autoComplete="new-password" className={input} {...p} {...register('confirm', { required: tc('form.required'), validate: (v) => v === getValues('next') || t('password.mismatch') })} />}
        </PField>
      </form>
    </Modal>
  );
}

/** « Mes informations » / « Mon compte » : name, e-mail, phone */
type ProfileModalProps = PhoneModalProps & { profile: PhoneProfileValues; onSave: (v: PhoneProfileValues) => void; title?: ReactNode; onPassword?: () => void };
export function ProfileModal({ open, onClose, tone = 'light', profile, onSave, title, onPassword }: ProfileModalProps) {
  const { t } = useTranslation('phone');
  const { t: tc } = useTranslation('common');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PhoneProfileValues>({ defaultValues: { name: profile.name, email: profile.email, phone: profile.phone } });
  const close = () => { reset({ name: profile.name, email: profile.email, phone: profile.phone }); onClose(); };
  const submit = (v: PhoneProfileValues) => { onSave({ ...v, name: v.name.trim() }); notify.success(tc('actions.saved')); onClose(); };
  return (
    <Modal open={open} onClose={close} tone={tone} size="sm" title={title || t('profile.title')}
      footer={<><PBtn tone={tone} onClick={close}>{tc('actions.cancel')}</PBtn><PBtn tone={tone} primary write onClick={handleSubmit(submit)}>{tc('actions.save')}</PBtn></>}>
      <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <PField tone={tone} label={t('profile.name')} error={errors.name?.message}>
          {(p) => <input autoComplete="name" className="field" {...p} {...register('name', { required: tc('form.required') })} />}
        </PField>
        <PField tone={tone} label={t('profile.email')} error={errors.email?.message}>
          {(p) => <input type="email" dir="ltr" autoComplete="email" className="field text-start" {...p} {...register('email', { required: tc('form.required'), pattern: { value: /^\S+@\S+\.\S+$/, message: tc('form.email') } })} />}
        </PField>
        <PField tone={tone} label={t('profile.phone')} error={errors.phone?.message}>
          {(p) => <input type="tel" dir="ltr" autoComplete="tel" className="field text-start" {...p} {...register('phone', { required: tc('form.required'), pattern: { value: /^\+?[0-9 ]{8,16}$/, message: tc('form.phone') } })} />}
        </PField>
        {onPassword ? <button type="button" onClick={onPassword} className={cx('self-start min-h-[44px] text-[13px] font-bold underline', tone === 'dark' ? 'text-sun' : 'text-brand')}>{t('profile.changePassword')}</button> : null}
      </form>
    </Modal>
  );
}

/** « Mes sessions » : devices signed in; each other session can be signed out */
type SessionsModalProps = PhoneModalProps & { sessions: DeviceSession[]; onRevoke: (id: string) => void; onRevokeOthers: () => void };
export function SessionsModal({ open, onClose, tone = 'light', sessions, onRevoke, onRevokeOthers }: SessionsModalProps) {
  const { t } = useTranslation('phone');
  const { t: tx } = useTranslation(tone === 'dark' ? 'client' : 'technicien');
  const dark = tone === 'dark';
  const others = sessions.filter((s) => !s.current);
  return (
    <Modal open={open} onClose={onClose} tone={tone} size="sm" title={t('sessions.title')}
      footer={<><PBtn tone={tone} onClick={onClose}>{t('close')}</PBtn>{others.length ? <PBtn tone={tone} primary onClick={() => { onRevokeOthers(); notify.success(t('sessions.revokedAll')); }}>{t('sessions.revokeOthers')}</PBtn> : null}</>}>
      <ul className="list-none m-0 p-0 flex flex-col gap-2">
        {sessions.map((s) => (
          <li key={s.id} className={cx('rounded-[14px] px-3.5 py-3 flex items-center gap-3 border', dark ? 'bg-white/10 border-white/20' : 'bg-white border-line')}>
            <span className="flex-1 leading-[1.35] min-w-0">
              <span className="block font-bold text-[14px]">{s.device}{s.current ? <span className={cx('ms-2 text-[11px] font-bold px-2 py-0.5 rounded-lg', dark ? 'bg-[#2fb985]/85 text-white' : 'bg-ok-soft text-ok')}>{t('sessions.current')}</span> : null}</span>
              <span className={cx('text-[12px]', dark ? 'text-white/70' : 'text-muted')}>{tx(s.placeKey)} · <bdi>{fmtDateTime(s.lastSeen, 'fr')}</bdi></span>
            </span>
            {!s.current ? (
              <button type="button" onClick={() => { onRevoke(s.id); notify.success(t('sessions.revoked', { device: s.device })); }}
                className={cx('min-h-[44px] px-2 text-[13px] font-bold', dark ? 'text-[#ff9aa1]' : 'text-danger')} aria-label={t('sessions.revokeAria', { device: s.device })}>{t('sessions.revoke')}</button>
            ) : null}
          </li>
        ))}
      </ul>
    </Modal>
  );
}
