'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AiAnswer, Notice, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { fmtTime } from '@/lib/format';
import { requestTechnician, resolveRequest } from '@/mocks/client';
import { fmtDayDate } from '../_shared/phoneFormat';
import { DarkButton, HOME, useClient } from './ui';
import { ReportProblemModal } from './ReportProblem';

const STEPS = [1, 2, 3, 4];

/** Client — Alerte avec guide (P2): minor alert + AI guide of 4 simple steps; « Problème résolu » closes the request. */
export default function AlertPage() {
  const { t } = useTranslation('client');
  const { c, active, lng } = useClient();
  const alert = c.alert!;
  const req = c.requests.find((r) => r.id === alert.id);
  const critical = alert.severity === 'critical';
  const [reporting, setReporting] = useState(false);
  const resolved = req && (req.status === 'resolved' || req.status === 'closed');

  const solved = () => { resolveRequest(alert.id); notify.success(t('alert.solvedToast', { id: alert.id })); };
  const needTech = () => { requestTechnician(alert.id); notify.success(t('alert.techToast')); };

  return (
    <>
      <Link href={HOME} className="self-start !text-white no-underline font-semibold text-[14px] min-h-[44px] flex items-center gap-1">
        <span aria-hidden="true" className="rtl-flip">‹</span> {t('alert.back')}
      </Link>

      <section className="bg-white/10 border border-sun/[.55] rounded-[24px] p-5 flex flex-col gap-2.5">
        <span className="self-start text-[11px] font-extrabold px-2.5 py-1 rounded-xl bg-sun text-navy-2">{t(critical ? 'alert.badgeCritical' : 'alert.badgeMinor')}</span>
        <h1 className="m-0 text-[24px] leading-[30px] font-extrabold">{t('alert.title')}</h1>
        <p className="m-0 text-[14px] leading-[21px] text-white/85">{t('alert.lead', { name: active.name })}</p>
        <span className="text-[12px] text-white/65">
          {t('alert.meta', { date: fmtDayDate(alert.at, lng), time: fmtTime(alert.at), id: alert.id })}
        </span>
      </section>

      {resolved ? <Notice tone="ok" className="!bg-[#2fb985]/20 !text-white">{t('alert.resolvedNotice', { id: alert.id })}</Notice> : null}

      {c.aiEnabled ? (
        <AiAnswer tone="dark" className="!rounded-[24px] !p-[18px] !gap-1 backdrop-blur-[18px] !border-white/[.18]">
          <h2 className="m-0 mb-1.5 text-[17px] font-extrabold">{t('alert.todo')}</h2>
          <ol className="list-none m-0 p-0 flex flex-col">
            {STEPS.map((n) => (
              <li key={n} className="flex gap-3.5 py-3 border-t border-white/[.12]">
                <span className={cx('w-8 h-8 rounded-full flex items-center justify-center font-extrabold flex-none', n < 4 ? 'bg-sun text-navy-2' : 'bg-white/20 text-white')}>{n}</span>
                <span className="leading-[1.4]">
                  <span className="block font-bold text-[15px]">{t(`alert.steps.${n}.title`)}</span>
                  <span className="text-[13px] text-white/[.78]">{t(`alert.steps.${n}.body`)}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="m-0 pt-1.5 text-[11px] text-[#ffe39a]">{t('alert.caution')}</p>
        </AiAnswer>
      ) : (
        <Notice tone="info" className="!bg-white/10 !text-white">{t('alert.aiOff')}</Notice>
      )}

      <div className="flex flex-col gap-2.5">
        {!critical && !resolved ? <DarkButton variant="green" tall write onClick={solved}>{t('alert.solved')}</DarkButton> : null}
        {!resolved ? (
          <DarkButton variant="outline" tall write onClick={needTech} disabled={req?.techRequested} aria-disabled={req?.techRequested || undefined}>
            {req?.techRequested ? t('alert.techAsked') : t('alert.needTech')}
          </DarkButton>
        ) : <DarkButton variant="outline" tall href={`${HOME}/demandes`}>{t('alert.seeRequests')}</DarkButton>}
        <DarkButton variant="glass" tall write onClick={() => setReporting(true)}>{t('report.button')}</DarkButton>
        <p className="m-0 text-[12px] leading-[18px] text-white/65 text-center">{t('alert.footnote')}</p>
        {req?.techRequested && !resolved ? <Notice tone="info" className="!bg-white/10 !text-white">{t('alert.techToast')}</Notice> : null}
      </div>
      <ReportProblemModal open={reporting} onClose={() => setReporting(false)} />
    </>
  );
}
