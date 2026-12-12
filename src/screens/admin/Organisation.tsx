'use client';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { ORG_DETAILS } from '@/mocks/admin';

const dmy = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

/**
 * Admin client › Mon organisation. Status logic: 15-day free trial, then READ-ONLY.
 * Only STARK (the Super Admin) changes the status — this page only explains it (no status control here).
 */
export default function Organisation() {
  const { t } = useTranslation('admin');
  const ctx = useRoleCtx();
  const [users] = useSlice('orgUsers');
  const org = ctx?.org;
  const days = ctx?.trialDaysLeft ?? 0;
  const status = ctx?.readOnly ? 'read-only' : org?.status || 'trial';
  const total = org?.trialDays || ORG_DETAILS.trialDays;
  const done = Math.min(total, total - days);
  const end = dmy(org?.trialEndsAt || ORG_DETAILS.trialTo);
  const ring = status === 'trial' ? (done / total) * 100 : 100;
  const heroTitle = status === 'trial' ? (days <= 0 ? t('org.heroTrialToday', { date: end }) : days === 1 ? t('org.heroTrialDay', { date: end }) : t('org.heroTrialDays', { count: days, date: end }))
    : status === 'read-only' ? t('org.heroReadOnly') : status === 'suspended' ? t('org.heroSuspended') : t('org.heroActive');
  const heroBody = status === 'trial' ? t('org.heroTrialBody') : status === 'read-only' ? t('org.heroReadOnlyBody') : status === 'suspended' ? t('org.heroSuspendedBody') : t('org.heroActiveBody');
  const badge = status === 'trial' ? t('org.trialBadge') : status === 'read-only' ? t('org.readOnlyBadge') : status === 'suspended' ? t('org.suspendedBadge') : t('org.activeBadge');
  const ringColor = status === 'trial' ? '#d78a24' : status === 'active' ? '#168760' : status === 'suspended' ? '#c3454e' : '#71809b';
  const dl = [
    [t('org.company.legal'), t('org.company.legalValue')],
    [t('org.company.taxId'), ORG_DETAILS.taxId],
    [t('org.company.address'), t('org.company.addressValue')],
    [t('org.company.trial'), t('org.company.trialValue', { from: dmy(ORG_DETAILS.trialFrom), to: end })],
    [t('org.company.usage'), t('org.company.usageValue', { sites: ctx?.perimeter?.length ?? ORG_DETAILS.sites, users: users.length })],
  ];

  return (
    <>
      <section className="text-white rounded-[26px] p-8 flex flex-wrap gap-8 items-center border border-white/[.18] shadow-[0_18px_55px_rgba(22,42,82,.11)]" style={{ background: 'linear-gradient(135deg, rgba(21,38,74,.94), rgba(63,101,174,.82))' }}>
        <div role="img" aria-label={status === 'trial' ? t('org.elapsed', { done, total }) : badge} className="w-[120px] h-[120px] rounded-full flex items-center justify-center flex-none"
          style={{ background: `conic-gradient(${ringColor} 0deg, ${ringColor} ${ring}%, #2b3d63 ${ring}%, #2b3d63 100%)` }}>
          <div className="w-[92px] h-[92px] rounded-full bg-navy-2 flex flex-col items-center justify-center leading-[1.1]">
            <span className="text-[32px] font-bold">{status === 'trial' ? days : status === 'active' ? '✓' : status === 'suspended' ? '!' : 0}</span>
            <span className="text-[12px] text-[#c8d3ea]">{status === 'trial' || status === 'read-only' ? t('org.daysLeft', { count: days }) : badge}</span>
          </div>
        </div>
        <div className="flex-[1_1_360px] flex flex-col gap-2.5">
          <span className="self-start inline-flex items-center gap-1.5 bg-brand-soft text-brand px-3 py-1 rounded-pill text-[13px] font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />{badge}</span>
          <h1 className="m-0 text-[26px] leading-[34px] font-bold">{heroTitle}</h1>
          <p className="m-0 text-[#c8d3ea] leading-[22px]">{heroBody}</p>
        </div>
      </section>
      <div className="flex flex-wrap gap-6 items-start">
        <Card className="flex-[1_1_360px] !p-6 flex flex-col gap-4">
          <h2 className="m-0 text-[16px] font-semibold">{t('org.how.title')}</h2>
          {status === 'active' ? <p className="m-0 leading-[22px]">{t('org.how.active')}</p> : (
            <ol className="m-0 ps-5 flex flex-col gap-2.5 leading-[22px]"><li>{t('org.how.s1')}</li><li>{t('org.how.s2')}</li><li>{t('org.how.s3')}</li></ol>
          )}
          <div className="flex flex-wrap gap-2.5">
            <a href="mailto:support@stark.tn" className="h-11 px-5 rounded-field bg-brand !text-white no-underline font-semibold flex items-center">{t('org.how.write')}</a>
            <a href="tel:+21671000000" className="h-11 px-5 rounded-field border border-line !text-ink no-underline font-semibold flex items-center"><bdi dir="ltr">{t('org.how.phone')}</bdi></a>
          </div>
          <p className="m-0 text-[12px] text-muted-design">{t('org.how.hours')} <span className="text-[#a8661a]">{t('org.how.toConfirm')}</span></p>
        </Card>
        <Card className="flex-[1_1_360px] !p-6 flex flex-col gap-3.5">
          <h2 className="m-0 text-[16px] font-semibold">{t('org.after.title')}</h2>
          <div className="flex gap-3 items-start bg-warn-soft rounded-field p-3.5 text-warn-ink leading-5 text-[13px]">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-none mt-0.5"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            <span>{t('org.after.pre')} <strong>{t('org.after.bold')}</strong>{t('org.after.post')}</span>
          </div>
          <div className="flex gap-2.5 items-center text-[13px] text-muted-design flex-wrap">{t('org.after.example')}
            <button type="button" disabled title={t('readOnly', { ns: 'common' })} className="h-9 px-3.5 rounded-chip bg-brand text-white font-semibold opacity-50 cursor-not-allowed">{t('org.after.addSite')}</button>
            <span className="bg-ink text-white text-[11px] px-2 py-1 rounded-lg">{t('readOnly', { ns: 'common' })}</span>
          </div>
        </Card>
        <Card className="flex-[1_1_360px] !p-6">
          <h2 className="m-0 mb-4 text-[16px] font-semibold">{t('org.company.title')}</h2>
          <dl className="m-0">
            {dl.map(([k, v]) => <div key={k}><dt className="text-[12px] text-muted-design mt-3 first:mt-0">{k}</dt><dd className="m-0"><bdi>{v}</bdi></dd></div>)}
          </dl>
        </Card>
      </div>
    </>
  );
}
