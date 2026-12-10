'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import { LANGS } from '@/lib/i18n';
import { useQueryParam } from '@/lib/query';
import { authenticate, DEMO_PASSWORD, homeOf } from '@/mocks/auth';
import { PEOPLE } from '@/mocks/data';
import Brand from '@/components/shell/Brand';
import Icon from '@/components/ui/Icon';
import notify from '@/components/ui/notify';
import { cx } from '@/components/ui/cx';

const DEMO_ROLES = ['super-admin', 'admin', 'exploitant', 'installateur', 'technicien', 'client'];

/**
 * /login — desktop (hero + card, 1440) and phone (390) layouts of the design.
 * ?etat=erreur  → wrong credentials (design's default render) · ?etat=suspendu → suspended organisation.
 */
export default function LoginPage() {
  const { t } = useTranslation('login');
  const { t: tc } = useTranslation('common');
  const { lng, setLanguage } = useLanguage();
  const router = useRouter();
  const [etat] = useQueryParam('etat');
  const [show, setShow] = useState(false);
  // the phone layout of the design has no « Afficher » button and no arrow: render them only from md up
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 768px)');
    const f = () => setWide(m.matches);
    f(); m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  const preset = etat === 'erreur' ? { email: 'sana.ferchichi@exemple.tn', password: 'motdepasse' } : etat === 'suspendu' ? { email: 'karim.jebali@exemple.tn', password: 'motdepasse' } : { email: '', password: '' };
  const [submitError, setSubmitError] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: preset, values: preset });
  const error = submitError || (etat === 'erreur' ? 'invalid' : etat === 'suspendu' ? 'suspended' : null);

  const onSubmit = ({ email, password }) => {
    const r = authenticate(email, password);
    if (!r.ok) { setSubmitError(r.reason); return; }
    setSubmitError(null);
    notify.success(t('welcome', { name: r.person.name }));
    router.push(homeOf(r.person.role));
  };
  const invalid = !!error || undefined;
  const msg = error === 'suspended' ? t('suspended') : t('error');

  const form = (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 m-0">
      <label className="flex flex-col gap-2 text-[13px] font-semibold">
        {t('email')}
        <input type="email" dir="ltr" autoComplete="username" aria-invalid={errors.email ? true : undefined} aria-required="true"
          className="h-12 border border-line rounded-field px-4 text-[14px] font-normal bg-white text-start aria-[invalid=true]:border-danger"
          {...register('email', { required: tc('form.required'), pattern: { value: /^\S+@\S+\.\S+$/, message: tc('form.email') } })} />
        {errors.email ? <span role="alert" className="text-[12px] font-semibold text-danger">{errors.email.message}</span> : null}
      </label>
      <label className="flex flex-col gap-2 text-[13px] font-semibold">
        {t('password')}
        <span className="relative flex">
          <input type={show ? 'text' : 'password'} autoComplete="current-password" aria-invalid={errors.password || invalid ? true : undefined} aria-required="true"
            className={cx('flex-1 h-12 border rounded-field text-[14px] font-normal bg-white ps-4 pe-[88px] max-md:pe-4', errors.password || invalid ? 'border-danger' : 'border-line')}
            {...register('password', { required: tc('form.required') })} />
          {wide ? <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show} className="absolute end-2 top-2 h-8 min-w-touch text-brand text-[13px] font-semibold">{show ? t('hide') : t('show')}</button> : null}
        </span>
        {errors.password ? <span role="alert" className="text-[12px] font-semibold text-danger">{errors.password.message}</span> : null}
      </label>
      <div className="flex justify-between items-center gap-3 text-[13px] max-md:contents">
        <label className="flex gap-2 items-center min-h-touch max-md:order-1"><input type="checkbox" className="w-[18px] h-[18px]" {...register('remember')} /> {t('remember')}</label>
        <button type="button" onClick={() => notify.info(t('forgotToast'))} className="font-semibold underline text-brand min-h-touch max-md:order-3 max-md:self-center">{t('forgot')}</button>
      </div>
      <button type="submit" className="h-[52px] rounded-field bg-brand hover:bg-brand-dark text-white text-[15px] font-bold flex items-center justify-center gap-2 cursor-pointer max-md:order-2">
        {t('submit')}{wide ? <> <span className="rtl-flip" aria-hidden="true">→</span></> : null}
      </button>
    </form>
  );

  const alert = error ? (
    <div role="alert" className="flex gap-3 items-start bg-danger-soft text-[#b23a43] rounded-field px-4 py-3 text-[13px] leading-5">
      <Icon name={error === 'suspended' ? 'shield' : 'help'} d={error === 'invalid' ? 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 8v4M12 16h.01' : 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M4.9 4.9l14.2 14.2'} size={18} className="flex-none mt-px" />
      <span>{msg}</span>
    </div>
  ) : null;

  const demo = (
    <details className="max-w-[440px] w-full text-[12px] text-white/90 md:text-white/90 max-md:text-ink">
      <summary className="cursor-pointer min-h-touch flex items-center font-semibold">{t('demo.title')}</summary>
      <div className="flex flex-col gap-1.5 pb-2">
        <span>{t('demo.hint', { pwd: DEMO_PASSWORD })}</span>
        <div className="flex flex-wrap gap-1.5">
          {DEMO_ROLES.map((r) => {
            const p = PEOPLE.find((x) => x.role === r);
            return (
              <button key={r} type="button" onClick={() => { const a = authenticate(p.email, DEMO_PASSWORD); if (a.ok) { notify.success(t('welcome', { name: p.name })); router.push(homeOf(r)); } }}
                className="min-h-[44px] px-3 rounded-pill bg-white/[.15] border border-white/30 max-md:bg-white max-md:border-line font-semibold">
                {t('demo.as', { role: tc(`roles.${r === 'super-admin' ? 'superAdmin' : r}`) })}
              </button>
            );
          })}
        </div>
      </div>
    </details>
  );

  return (
    <div className="min-h-screen">
      {/* ───── phone layout (390) ───── */}
      <div className="md:hidden">
        <header className="rounded-b-[28px] px-5 pt-6 pb-5 text-white" style={{ background: 'linear-gradient(180deg,rgba(13,24,50,.55),rgba(13,24,50,.93)), url(/img/solar-hero.jpg) center 30%/cover' }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-9 h-9 rounded-[10px] bg-sun text-navy-2 font-extrabold flex items-center justify-center text-[18px]" aria-hidden="true">S</span>
            <span className="font-extrabold tracking-[.12em] text-[15px]">STARK</span>
          </div>
          <h1 className="m-0 text-[22px] leading-7 font-extrabold">{t('hero.short')}</h1>
        </header>
        <main className="px-4 pt-6 pb-10 flex flex-col gap-4">
          <h2 className="m-0 text-[24px] font-bold">{t('title')}</h2>
          {alert}
          {form}
          <div className="mt-2">{demo}</div>
        </main>
      </div>

      {/* ───── desktop layout (1440) ───── */}
      <div className="hidden md:flex flex-wrap min-h-screen" style={{ background: 'linear-gradient(100deg,rgba(13,24,50,.93) 0%,rgba(13,24,50,.66) 48%,rgba(13,24,50,.3) 100%), url(/img/solar-hero.jpg) 70% center/cover' }}>
        <section className="flex-[1_1_420px] text-white p-14 box-border flex flex-col justify-between gap-10 min-h-[320px]">
          <div dir="ltr" className="flex items-center gap-3"><Brand tagline="RENEWABLE ENERGY" /></div>
          <div className="flex flex-col gap-4 max-w-[480px]">
            <h1 className="m-0 text-[40px] leading-[52px] font-extrabold">{t('hero.title')}</h1>
            <p className="m-0 text-[16px] leading-[26px] text-[#dbe3f3]">{t('hero.sub')}</p>
          </div>
          <div role="group" aria-label={t('langGroup')} className="self-start flex gap-1 p-1 rounded-2xl bg-white/[.12] border border-white/20 backdrop-blur-[16px]">
            {[['fr', 'Français'], ['ar', 'العربية'], ['en', 'English']].map(([code, label]) => (
              <button key={code} type="button" lang={code} aria-pressed={lng === code} onClick={() => setLanguage(code)}
                className={cx('min-h-[40px] px-3.5 rounded-xl text-[13px] font-semibold', lng === code ? 'bg-white text-navy-2' : 'text-white')}>{label}</button>
            ))}
          </div>
        </section>
        <main className="flex-[999_1_560px] min-w-0 px-6 py-14 box-border flex flex-col items-center justify-center gap-5">
          <div className="w-full max-w-[440px] bg-white/[.85] backdrop-blur-[24px] saturate-150 border border-white/80 rounded-[26px] shadow-[0_18px_55px_rgba(22,42,82,.11)] p-10 box-border flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="m-0 text-[28px] leading-[38px] font-bold">{t('title')}</h2>
              <p className="m-0 text-[14px] text-th">{t('lead')}</p>
            </div>
            {alert}
            {form}
          </div>
          <p className="m-0 max-w-[440px] text-center text-[13px] leading-[21px] text-white/90">{t('note')}</p>
          {demo}
        </main>
      </div>
    </div>
  );
}
