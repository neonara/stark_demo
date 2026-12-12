'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import type { TFunction } from 'i18next';
import type { BillActor, BillEstimate, ReportGroup } from '@/types/bills';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Skeleton, notify, useWriteProps } from '@/components/ui';
import { hrefFor } from '@/config/roles';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { fmtDT, fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import '@/mocks/bills';
import { BILL_DAY, FIRST_TIME, groupReports, reportUsed, saveRealInvoice } from '@/mocks/bills';
import { GRID } from '@/mocks/billGrid';
import { computeEstimate, fmtDay, fmtHour, kwh, parseNum, periodLabel } from './calc';
import { Clock, Lock, Warning } from './icons';

const glass = 'glass-dark';
const FACTURE = hrefFor('client', 'facture');
const REPORT_URL = hrefFor('client', 'facture/report');

type T = TFunction<'bills'>;
/** priced estimate (null when a measure is missing) */
type Estimate = NonNullable<ReturnType<typeof computeEstimate>>;
/** an estimate row of the client, with the REPORT used and the priced estimate */
type BillRow = BillEstimate & { rep: number; est: Estimate | null };

/** Assistant bubble (design: floating, bottom-right above the tab bar) */
function AssistantFab({ label }: { label: string }) {
  return (
    <div className="sticky bottom-[98px] h-0 z-30 flex justify-end pointer-events-none">
      <Link href={hrefFor('client', 'assistant')} aria-label={label}
        className="pointer-events-auto -translate-y-full w-14 h-14 rounded-full bg-white overflow-hidden border-[3px] border-sun flex items-center justify-center shadow-[0_12px_30px_rgba(246,195,68,.45)] no-underline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/assistant-mascot.svg" alt="" className="w-[46px] mt-2.5" />
      </Link>
    </div>
  );
}

/** write control as a link/button of the phone app: locked (tooltip « Compte en lecture seule ») in a read-only account */
type WriteLinkProps = {
  href: string;
  className?: string;
  lockedClassName?: string;
  children?: ReactNode;
  lockedChildren?: ReactNode;
};
function WriteLink({ href, className, lockedClassName, children, lockedChildren }: WriteLinkProps) {
  const ctx = useRoleCtx();
  const { t } = useTranslation();
  if (ctx?.readOnly) {
    return (
      <span className="relative inline-flex group">
        <span role="button" aria-disabled="true" title={t('readOnly')} tabIndex={0} className={lockedClassName}><Lock size={14} />{lockedChildren ?? children}</span>
        <span role="tooltip" className="hidden group-hover:block group-focus-within:block absolute top-12 end-0 w-[190px] bg-white text-ink text-[12px] font-bold px-2.5 py-2 rounded-[10px] shadow-[0_8px_20px_rgba(0,0,0,.3)] z-10">{t('readOnly')}</span>
      </span>
    );
  }
  return <Link href={href} className={className}>{children}</Link>;
}

type HeaderProps = { t: T; site: string; lead?: boolean };
function Header({ t, site, lead = true }: HeaderProps) {
  return (
    <div className="px-1 pt-2 pb-1">
      <div className="text-[13px] text-white/[.78]">{t('client.siteTag', { site })}</div>
      <h1 className="m-0 mt-0.5 text-[28px] font-extrabold [text-shadow:0_2px_12px_rgba(0,0,0,.35)]">{t('client.title')}</h1>
      {lead ? <div className="text-[13px] text-white/[.78]">{t('client.lead')}</div> : null}
    </div>
  );
}

/* ───────────── states: loading / error / first time ───────────── */
function Loading({ t, site }: { t: T; site: string }) {
  const bar = (cls: string) => <Skeleton tone="dark" className={cls} />;
  return (
    <div role="status" aria-busy="true" aria-label={t('client.loadingLabel')} className="contents">
      <Header t={t} site={site} lead={false} />
      <div className={`${glass} !p-[18px] flex flex-col gap-3`}>{bar('w-[90px] h-[22px] !rounded-[11px]')}{bar('w-[70%] h-3.5 !rounded-[10px]')}{bar('w-[60%] h-11 !rounded-[12px]')}{bar('w-[45%] h-3 !rounded-[10px]')}{bar('w-full h-[34px] !rounded-[10px]')}</div>
      <div className={`${glass} !p-2`}>{bar('w-full h-11 !rounded-[14px]')}</div>
      <div className="grid grid-cols-2 gap-2.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`${glass} !p-3.5 !rounded-[20px] flex flex-col gap-2`}>{bar('w-[30px] h-[30px] !rounded-[10px]')}{bar('w-4/5 h-3 !rounded-[10px]')}{bar('w-3/5 h-5 !rounded-[10px]')}</div>
        ))}
      </div>
      <p className="m-0 text-center text-[13px] text-white/[.78]">{t('client.loadingText')}</p>
    </div>
  );
}
function ErrorView({ t, site, onRetry }: { t: T; site: string; onRetry: () => void }) {
  return (
    <>
      <Header t={t} site={site} lead={false} />
      <section role="alert" className="bg-white/95 text-ink rounded-[24px] px-[18px] py-[22px] flex flex-col gap-2.5 items-center text-center">
        <div className="w-14 h-14 rounded-[18px] bg-danger-soft text-danger flex items-center justify-center"><Warning /></div>
        <h2 className="m-0 text-[19px] font-extrabold">{t('client.errorTitle')}</h2>
        <p className="m-0 text-[14px] leading-[21px] text-ink-2">{t('client.errorBody')}</p>
        <button type="button" onClick={onRetry} className="w-full h-12 rounded-field border-0 bg-brand text-white font-extrabold cursor-pointer">{t('client.retry')}</button>
        <Link href={hrefFor('client', 'demandes')} className="w-full h-12 rounded-field border border-[#d8dfeb] !text-ink font-bold no-underline flex items-center justify-center">{t('client.human')}</Link>
        <div className="text-[11px] text-muted">{t('client.errorCode', { code: 'EST-503' })}</div>
      </section>
    </>
  );
}
function FirstTime({ t, lng }: { t: T; lng: string }) {
  const f = FIRST_TIME;
  const pct = Math.ceil((f.measuredDays / f.totalDays) * 100);
  return (
    <>
      <Header t={t} site={f.site} />
      <section aria-labelledby="e-t" className="rounded-[26px] border border-white/[.22] px-[18px] py-5 flex flex-col gap-2.5 items-start" style={{ background: 'linear-gradient(140deg,rgba(63,101,174,.92),rgba(21,38,74,.92))' }}>
        <span className="text-[11px] font-extrabold tracking-[.06em] px-2.5 py-1 rounded-[12px] bg-sun text-navy-2">{t('client.estimation')}</span>
        <div className="w-14 h-14 rounded-[18px] bg-white/[.14] flex items-center justify-center"><Clock /></div>
        <h2 id="e-t" className="m-0 text-[22px] font-extrabold">{t('client.first.title')}</h2>
        <p className="m-0 text-[14px] leading-[21px] text-white/[.78]">{t('client.first.body', { date: fmtDay(f.inService, lng) })}</p>
        <div className="w-full bg-white/10 rounded-[14px] px-3 py-2.5 text-[13px]">
          <div className="text-[12px] text-white/75">{t('client.first.period')}</div>
          <strong><bdi>{fmtDay(f.periodStart, lng)} – {fmtDay(f.periodEnd, lng)}</bdi></strong>
          <div className="mt-2 h-2 rounded bg-white/[.15]"><div className="h-2 rounded bg-sun" style={{ width: `${pct}%` }} /></div>
          <div className="mt-1 text-[12px] text-white/75">{t('client.first.measured', { measured: f.measuredDays, total: f.totalDays })}</div>
        </div>
        <p className="m-0 pt-2.5 border-t border-white/20 text-[13px] leading-[19px]">{t('client.first.simulation')}</p>
      </section>
      <section aria-labelledby="er-t" className={`${glass} !p-[18px] flex flex-col gap-2.5`}>
        <h2 id="er-t" className="m-0 text-[19px] font-extrabold">{t('client.myReport')}</h2>
        <p className="m-0 text-[14px] leading-[21px]">{t('client.first.noReport')}</p>
        <div className="bg-white/95 text-ink rounded-2xl p-3 text-[12px] leading-[18px]">
          <strong className="text-[13px]">{t('client.first.whereTitle')}</strong><br />
          {t('client.first.whereBody1')} <strong>{t('client.first.whereReport')}</strong>{t('client.first.whereBody2')}
          <div className="mt-2 border border-dashed border-[#b9c4d9] rounded-[10px] p-2 flex justify-between font-mono text-[11px] text-ink-2">
            <span>{t('client.first.example')}</span>
            <span>REPORT ……… <strong className="bg-sun text-navy-2 px-1 py-px rounded">64 kWh</strong></span>
          </div>
        </div>
        <WriteLink href={REPORT_URL} className="h-12 rounded-field bg-sun !text-navy-2 font-extrabold no-underline flex items-center justify-center"
          lockedClassName="h-12 rounded-field bg-white/[.18] text-white/55 font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed w-full">{t('client.first.addFirst')}</WriteLink>
        <div className="text-[12px] text-white/[.78] text-center">{t('client.first.later')}</div>
      </section>
      <section aria-labelledby="eq-t" className={`${glass} flex flex-col gap-1.5 !p-4`}>
        <h2 id="eq-t" className="m-0 text-[17px] font-extrabold">{t('client.real.title')}</h2>
        <p className="m-0 text-[13px] leading-[19px] text-white/[.78]">{t('client.first.realLater', { date: fmtDay(f.periodEnd, lng) })}</p>
      </section>
    </>
  );
}

/* ───────────── real invoice: comparison or entry form ───────────── */
type RealFormProps = { t: T; row: BillRow; who: BillActor; lng: string };
function RealForm({ t, row, who, lng }: RealFormProps) {
  const ctx = useRoleCtx();
  const guard = useWriteProps(true);
  const readOnly = !!ctx?.readOnly;
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ defaultValues: { amount: '' } });
  const [file, setFile] = useState<string | null>(null);
  const [fileErr, setFileErr] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { reset({ amount: '' }); setFile(null); setFileErr(''); }, [row.id, reset]);
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 50 * 1024 * 1024) { setFile(null); setFileErr(t('form.fileSize')); return; }
    if (!/^(image|video)\//.test(f.type) && f.type !== 'application/pdf') { setFile(null); setFileErr(t('form.fileType')); return; }
    setFileErr(''); setFile(f.name);
  };
  const submit = ({ amount }: { amount: string }) => {
    if (readOnly) return;
    if (!row.complete) { notify.error(t('client.real.cannotCompare')); return; }
    if (saveRealInvoice(row.id, parseNum(amount), file, who)) notify.success(t('client.real.saved'));
  };
  const box = 'h-[42px] rounded-chip bg-white/95 text-ink flex items-center px-2.5 text-[13px]';
  return (
    <form noValidate onSubmit={handleSubmit(submit)} className={`${glass} !p-4 flex flex-col gap-2.5`}>
      <label className="flex flex-col gap-1 text-[13px] font-semibold">
        {t('client.real.amount')}
        <span className={`flex items-center h-[46px] rounded-field bg-white/95 text-ink px-3 justify-between ${errors.amount ? 'ring-2 ring-danger' : ''}`}>
          <input inputMode="decimal" aria-label={t('client.real.amount')} aria-invalid={errors.amount ? true : undefined} aria-describedby={errors.amount ? 'real-err' : undefined}
            className="border-0 outline-none w-[70%] bg-transparent" {...(readOnly ? { readOnly: true, 'aria-readonly': true, title: guard.title } : {})}
            {...register('amount', { required: t('form.required'), validate: (v) => { const n = parseNum(v); return Number.isNaN(n) ? t('form.number') : n > 0 ? true : t('form.positive'); } })} />
          <span className="text-muted">DT</span>
        </span>
        {errors.amount ? <span id="real-err" role="alert" className="text-[12px] font-semibold text-[#ffb3b8]">{errors.amount.message}</span> : null}
      </label>
      <div className="flex gap-2">
        <div className="flex-1 flex flex-col gap-1 text-[12px] font-semibold">{t('client.real.start')}<span className={box}><bdi>{fmtDay(row.start, lng)}</bdi></span></div>
        <div className="flex-1 flex flex-col gap-1 text-[12px] font-semibold">{t('client.real.end')}<span className={box}><bdi>{fmtDay(row.end, lng)}</bdi></span></div>
      </div>
      <div className="border-2 border-dashed border-white/35 rounded-[14px] p-3.5 text-center text-[12px]">
        <input ref={inputRef} type="file" accept="image/*,application/pdf,video/*" className="sr-only" onChange={onFile} aria-label={t('client.real.file')} tabIndex={-1} />
        <button type="button" onClick={() => inputRef.current?.click()} {...guard}
          className="inline-flex min-h-[44px] px-3.5 items-center rounded-chip bg-white/[.14] text-white font-bold text-[13px] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60">{file || t('client.real.file')}</button>
        <div className="mt-1.5 text-white/65">{t('client.real.fileMax')}</div>
        {fileErr ? <div role="alert" className="mt-1 text-[12px] font-semibold text-[#ffb3b8]">{fileErr}</div> : null}
      </div>
      {readOnly ? (
        <>
          <button type="button" disabled title={t('readOnly', { ns: 'common' })} className="h-12 rounded-field border-0 bg-white/[.18] text-white/55 font-extrabold flex items-center justify-center gap-1.5 cursor-not-allowed"><Lock />{t('client.real.save')}</button>
          <div className="text-[12px] text-white/70 text-center">{t('client.readOnlyInput')}</div>
        </>
      ) : <button type="submit" className="h-12 rounded-field border-0 bg-sun text-navy-2 font-extrabold cursor-pointer">{t('client.real.save')}</button>}
    </form>
  );
}

type RealCompareProps = { t: T; row: BillRow; est: Estimate; lng: string };
function RealCompare({ t, row, est, lng }: RealCompareProps) {
  const diff = row.real! - est.total;
  const pct = (diff / row.real!) * 100;
  const hi = Math.max(row.real!, est.total);
  const sign = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '');
  const abs = (n: number) => Math.abs(n);
  return (
    <>
      <div className={`${glass} !p-4`}>
        <div className="font-extrabold text-[14px]">{t('client.real.compareTitle')}</div>
        <div className="mt-2.5 flex flex-col gap-2 text-[12px]">
          <div className="flex items-center gap-2"><span className="w-[84px]">{t('client.real.estimation')}</span><span className="flex-1 flex items-center gap-1.5"><span className="h-[22px] bg-brand rounded-e-lg border border-white/40" style={{ width: `${(est.total / hi) * 92}%` }} /><strong className="whitespace-nowrap"><bdi>{fmtDT(est.total, lng)}</bdi></strong></span></div>
          <div className="flex items-center gap-2"><span className="w-[84px]">{t('client.real.invoice')}</span><span className="flex-1 flex items-center gap-1.5"><span className="h-[22px] bg-navy rounded-e-lg border border-white/55" style={{ width: `${(row.real! / hi) * 92}%` }} /><strong className="whitespace-nowrap"><bdi>{fmtDT(row.real, lng)}</bdi></strong></span></div>
        </div>
        <div className="mt-2.5 text-[13px]">{t('client.real.gap')} <strong><bdi>{sign(diff)}{fmtDT(abs(diff), lng)}</bdi></strong> <bdi>({sign(pct)}{fmtNum(abs(pct), 1, lng)} %)</bdi></div>
        {row.proof ? <div className="text-[11px] text-white/60">{t('client.real.proof', { file: row.proof })}</div> : null}
      </div>
      <div className={`${glass} !p-4`}>
        <div className="text-[12px] font-bold text-white/[.78]">{t('client.real.balance')}</div>
        <div className="flex justify-between gap-3 text-[13px] mt-1.5"><span>{t('client.real.reference')}</span><strong><bdi>{fmtDT(row.real, lng)}</bdi></strong></div>
        <div className="flex justify-between gap-3 text-[13px] mt-1"><span>{t('client.real.estimation')}</span><strong><bdi>{fmtDT(est.total, lng)}</bdi></strong></div>
        <div className={`mt-2.5 rounded-chip px-2.5 py-2 text-[13px] font-bold ${diff > 0 ? 'bg-danger-soft text-[#9b2d35]' : 'bg-ok-soft text-[#11724f]'}`}>
          {diff > 0 ? t('client.real.loss', { amount: fmtDT(diff, lng) }) : diff < 0 ? t('client.real.gain', { amount: fmtDT(-diff, lng) }) : t('client.real.even')}
        </div>
      </div>
      <div className="rounded-[20px] px-4 py-3.5 bg-ok/25 border border-[#9fe3c4]/45 text-[#c9f3df]">
        <div className="text-[12px] font-extrabold">{t('client.real.remaining')}</div>
        <div className="text-[22px] font-extrabold"><bdi>{kwh(est.transfer, lng)}</bdi></div>
        <div className="text-[11px]">{t('client.real.remainingHint')}</div>
      </div>
    </>
  );
}

/* ───────────── REPORT timeline ───────────── */
type ReportCardsProps = { t: T; groups: ReportGroup[]; etat: string; lng: string };
function ReportCards({ t, groups, etat, lng }: ReportCardsProps) {
  const sub = 'text-[11px] text-white/65';
  const card = `${glass} !p-3 !rounded-2xl mt-1.5`;
  const fmtSent = (iso: string) => (iso.slice(0, 10) === BILL_DAY ? t('client.rv.sentToday', { time: fmtHour(iso, lng) }) : t('client.rv.sentOn', { date: fmtDay(iso.slice(0, 10), lng), time: fmtHour(iso, lng) }));
  return (
    <ol className="list-none m-0 p-0 ps-4 border-s-2 border-white/20 flex flex-col gap-3.5">
      {groups.map((g, gi) => {
        const items = g.items.filter((r) => r.status !== 'todo' && (r.status !== 'pending' || etat === 'report-en-attente' || r.sessionNew)).sort((a, b) => b.version! - a.version!);
        if (!items.length) return null;
        const hasPending = items.some((r) => r.status === 'pending');
        const current = items.find((r) => r.status === 'validated');
        return (
          <li key={g.billStart}>
            <div className="font-bold text-[14px]">{t('rep.bill', { from: fmtDay(g.billStart, lng), to: fmtDay(g.billEnd, lng) })}</div>
            {items.map((r, ri) => {
              const main = ri === 0 || r.status === 'pending';
              const head = (st: ReactNode) => <div className="text-[11px] font-extrabold">{t('client.rv.version', { n: r.version }).toUpperCase()} · {st}</div>;
              if (r.status === 'pending') return (
                <div key={r.id} className={`${card} !border-2 !border-sun`}>
                  {head(<span className="text-[#ffd979]">{t('client.rv.pending')}</span>)}
                  <div className="text-[20px] font-extrabold"><bdi>{kwh(r.kwh, lng)}</bdi></div>
                  <div className="text-[11px] text-white/75">{fmtSent(r.at!)}{r.proof ? ` · ${t('client.rv.proof', { file: r.proof })}` : ''}</div>
                  <div className="mt-1.5 text-[12px] bg-sun/[.18] rounded-lg px-2 py-1.5">{current ? t('client.rv.notCounted', { v: current.version, kwh: kwh(current.kwh, lng) }) : t('client.rv.notCountedFirst')}</div>
                </div>
              );
              if (r.status === 'rejected') return (
                <div key={r.id} className={`${card} !border-2 !border-[#f2c5c9]`}>
                  {head(<span className="text-[#ffb3b8]">{t('client.rv.rejected')}</span>)}
                  <div className="text-[20px] font-extrabold"><bdi>{kwh(r.kwh, lng)}</bdi></div>
                  <div className="mt-1 text-[12px] bg-danger/25 rounded-lg px-2 py-1.5">{t('client.rv.reason', { reason: r.rejection?.reason })}</div>
                  <div className={`${sub} mt-1`}>{t('client.rv.rejectedBy', { by: r.rejection?.by, date: fmtDay(r.rejection?.at.slice(0, 10), lng) })}</div>
                </div>
              );
              if (!main) return (
                <div key={r.id} className="border border-dashed border-white/30 rounded-2xl px-3 py-2.5 mt-1.5 text-white/75">
                  <div className="text-[11px] font-extrabold">{t('client.rv.version', { n: r.version }).toUpperCase()} · {r.status === 'replaced' ? t('client.rv.replaced', { n: r.replacedByVersion }) : t('client.rv.usedForCalc')}</div>
                  <div className={`text-[18px] font-extrabold ${r.status === 'replaced' ? 'line-through' : ''}`}><bdi>{kwh(r.kwh, lng)}</bdi></div>
                  <div className="text-[11px]">{r.status === 'replaced' ? t('client.rv.keptHistory', { date: fmtDay(r.at!.slice(0, 10), lng) }) : t('client.rv.willBeReplaced', { date: fmtDay(r.at!.slice(0, 10), lng), n: items[0].version })}</div>
                </div>
              );
              const exp = r.enteredBy!.kind === 'exploitant';
              return (
                <div key={r.id}>
                  <div className={card}>
                    <div className="text-[11px] font-extrabold">{t('client.rv.version', { n: r.version }).toUpperCase()} · <span className="text-[#9fe3c4]">{t('client.rv.validated')}</span>{exp ? <> · <span className="text-[#d9cdf7]">{t('client.rv.byExploitant')}</span></> : null}</div>
                    <div className="text-[20px] font-extrabold"><bdi>{kwh(r.kwh, lng)}</bdi></div>
                    {r.invoiceNo ? <div className={sub}>{t('client.rv.invoice', { no: r.invoiceNo, date: fmtDay(r.issuedAt, lng) })} · {t('client.rv.proof', { file: r.proof })}</div> : null}
                    {exp ? <div className="text-[11px] bg-violet/25 rounded-lg px-2 py-1.5 mt-1">« {r.note} »</div> : null}
                    {exp ? <div className={`${sub} mt-1`}>{t('client.rv.enteredBy', { name: r.enteredBy!.name, date: fmtDay(r.at!.slice(0, 10), lng) })}</div> : null}
                    {r.reason ? <div className={sub}>{r.reason} · {fmtDay(r.at!.slice(0, 10), lng)}</div> : null}
                    {!r.invoiceNo && !exp && !r.reason ? <div className={sub}>{t('client.rv.enteredOn', { date: fmtDay(r.at!.slice(0, 10), lng) })}</div> : null}
                    {gi === 0 && !hasPending && !exp ? (
                      <WriteLink href={`${REPORT_URL}?corriger=${r.id}`} className="text-[12px] font-bold inline-flex items-center min-h-[44px]"
                        lockedClassName="text-[12px] font-bold text-white/45 inline-flex gap-1 items-center min-h-[44px] cursor-not-allowed">{t('client.rv.correct')}</WriteLink>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </li>
        );
      })}
    </ol>
  );
}

/* ───────────── main screen ───────────── */
function Loaded({ lng, etat }: { lng: string; etat: string }) {
  const { t } = useTranslation('bills');
  const ctx = useRoleCtx();
  const [bills] = useSlice('bills');
  const [toastOpen, setToastOpen] = useState(etat === 'report-en-attente');
  const [idx, setIdx] = useState<number | null>(null);
  useEffect(() => { setToastOpen(etat === 'report-en-attente'); setIdx(null); }, [etat]);
  const perimeter = ctx?.perimeter;
  const site = perimeter?.[0];
  const rows = useMemo((): BillRow[] => {
    const ids = (perimeter || []).map((s) => s.id);
    return bills.estimates.filter((e) => ids.includes(e.siteId)).sort((a, b) => a.start.localeCompare(b.start))
      .map((e) => { const rep = reportUsed(e, bills.reports); return { ...e, rep, est: computeEstimate(e, rep) }; });
  }, [bills, perimeter]);
  if (!rows.length || !site) return <FirstTime t={t} lng={lng} />;
  const def = etat === 'comparee' ? Math.max(0, rows.findIndex((r) => r.status === 'compared')) : rows.length - 1;
  const i = idx ?? def;
  const row = rows[i];
  const est = row.est;
  const groups = groupReports(bills.reports, row.siteId);
  const who: BillActor = { name: ctx.user.name, role: 'client' };
  const current = row.start <= BILL_DAY && BILL_DAY <= row.end;
  const part = row.complete ? null : t('drawer.kpi.partial', { cov: t('drawer.cov', { measured: row.measured, total: row.total }) });
  const kpis = [
    { icon: '↓', tone: '#f6c344', label: t('drawer.kpi.import'), value: kwh(row.imp, lng), sub: part || t('drawer.kpi.importSub'), warn: !row.complete },
    { icon: '↑', tone: '#cbbcf2', label: t('drawer.kpi.inject'), value: kwh(row.inj, lng), sub: part || t('drawer.kpi.injectSub'), warn: !row.complete },
    { icon: '◎', tone: '#9fe3c4', label: t('drawer.kpi.credit'), value: est ? kwh(est.credit, lng) : t('drawer.kpi.notComputed'), sub: est ? t('drawer.kpi.creditSub', { rep: kwh(row.rep, lng) }) : t('drawer.kpi.missingSub'), warn: !est },
    { icon: '≡', tone: '#c9d8f5', label: t('client.kpi.net'), value: est ? kwh(est.net, lng) : t('drawer.kpi.notComputed'), sub: est ? t('client.kpi.netSub') : t('drawer.kpi.missingSub'), warn: !est },
  ];
  const line = (label: string, value: string, { sub, w = 400 }: { sub?: string; w?: number } = {}) => (
    <div key={label + value} className="flex justify-between gap-2.5 py-[7px] border-b border-white/[.08]" style={{ fontWeight: w }}>
      <span>{label}{sub ? <span className="block text-[11px] font-normal text-white/60">{sub}</span> : null}</span><span className="whitespace-nowrap"><bdi>{value}</bdi></span>
    </div>
  );
  const navBtn = 'w-11 h-11 rounded-[14px] border-0 bg-white/[.12] text-white text-[20px] cursor-pointer disabled:cursor-default';
  return (
    <>
      {toastOpen ? (
        <div role="status" aria-live="polite" className="sticky top-3 z-20 flex gap-2.5 items-center bg-white text-ink rounded-2xl px-3.5 py-3 shadow-[0_16px_40px_rgba(0,0,0,.35)]">
          <span className="w-7 h-7 rounded-full bg-ok-soft text-ok flex items-center justify-center font-extrabold flex-none" aria-hidden="true">✓</span>
          <span className="flex-1 text-[13px] leading-[18px]"><strong className="block">{t('client.toast.title')}</strong>{t('client.toast.body')}</span>
          <button type="button" onClick={() => setToastOpen(false)} aria-label={t('actions.close', { ns: 'common' })} className="w-11 h-11 -me-2 text-[18px] text-muted cursor-pointer bg-transparent border-0">×</button>
        </div>
      ) : null}
      {ctx?.readOnly ? (
        <div role="status" className="flex gap-2.5 items-start bg-white/95 text-ink rounded-[18px] px-3.5 py-3 shadow-[0_10px_28px_rgba(0,0,0,.25)]">
          <span className="w-8 h-8 rounded-[10px] bg-[#fff2e0] text-[#8a5414] flex items-center justify-center flex-none"><Lock /></span>
          <span className="text-[13px] leading-[19px]"><strong className="block text-[14px]">{t('readOnly', { ns: 'common' })}</strong>{t('client.readOnlyBody')} <Link href={hrefFor('client', 'demandes')} className="!text-brand font-bold">{t('client.readOnlyLink')}</Link></span>
        </div>
      ) : null}
      <Header t={t} site={site.name} />

      <section aria-labelledby="hero-t" className="rounded-[26px] border border-white/[.22] p-[18px] shadow-[0_20px_50px_rgba(0,0,0,.35)] flex flex-col gap-2" style={{ background: 'linear-gradient(140deg,rgba(63,101,174,.92),rgba(21,38,74,.92))' }}>
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-[11px] font-extrabold tracking-[.06em] px-2.5 py-1 rounded-[12px] bg-sun text-navy-2">{t('client.estimation')}</span>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-[12px] bg-white/[.16]">{t(`status.${row.status}`)}</span>
          {!row.complete ? <span className="text-[11px] font-bold px-2.5 py-1 rounded-[12px] bg-[#fff2e0] text-[#8a5414]">{t('drawer.missingBadge')}</span> : null}
        </div>
        <h2 id="hero-t" className="m-0 mt-1.5 text-[13px] font-semibold text-white/[.78]">{t('client.amountLabel', { period: periodLabel(row, lng) })}</h2>
        <div className="font-extrabold tracking-[-.02em] leading-[1.1]" style={{ fontSize: est ? 42 : 30 }}><bdi>{est ? fmtDT(est.total, lng) : t('incomplete')}</bdi></div>
        <div className="text-[12px] text-white/[.78]">{est ? t('drawer.taxIncl') : t('client.amountMissingSub')}</div>
        {!row.complete ? <div className="text-[12px] bg-white/10 rounded-chip px-2.5 py-2">{t('drawer.gap', { from: fmtDay(row.gapFrom, lng), to: fmtDay(row.gapTo, lng) })} · {t('drawer.cov', { measured: row.measured, total: row.total })}</div> : null}
        {current ? <div className="text-[11px] text-white/[.78]">{t('client.current', { date: fmtDay(row.at.slice(0, 10), lng) })}</div> : null}
        <p className="m-0 mt-1.5 pt-2.5 border-t border-white/20 text-[13px] leading-[19px]">{t('client.simulation')}</p>
      </section>

      <nav aria-label={t('client.periodNav')} className={`${glass} !p-1.5 flex items-center justify-between`}>
        <button type="button" onClick={() => { if (i > 0) setIdx(i - 1); }} aria-label={t('client.prev')} className={`${navBtn} ${i === 0 ? 'opacity-35 !cursor-default' : ''}`}><span aria-hidden="true" className="rtl-flip">‹</span></button>
        <div className="text-center" aria-live="polite"><div className="text-[12px] text-white/75">{t('client.periodNav')}</div><div className="font-extrabold"><bdi>{periodLabel(row, lng)}</bdi></div></div>
        <button type="button" onClick={() => { if (i < rows.length - 1) setIdx(i + 1); }} aria-label={t('client.next')} className={`${navBtn} ${i === rows.length - 1 ? 'opacity-35 !cursor-default' : ''}`}><span aria-hidden="true" className="rtl-flip">›</span></button>
      </nav>

      <div className="grid grid-cols-2 gap-2.5">
        {kpis.map((k) => (
          <div key={k.label} className={`${glass} !py-3 !px-3.5 !rounded-[20px]`}>
            <div className="w-[30px] h-[30px] rounded-[10px] text-navy-2 flex items-center justify-center font-extrabold" style={{ background: k.tone }} aria-hidden="true">{k.icon}</div>
            <div className="mt-1.5 text-[12px] text-white/75 font-semibold">{k.label}</div>
            <div className="text-[18px] font-extrabold"><bdi>{k.value}</bdi></div>
            <div className="text-[11px]" style={{ color: k.warn ? '#ffd79a' : 'rgba(255,255,255,.6)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <details className={`${glass} !p-4`}>
        <summary className="cursor-pointer font-extrabold text-[16px] list-none flex justify-between items-center min-h-[44px] [&::-webkit-details-marker]:hidden">{t('client.detail')}<span aria-hidden="true">▾</span></summary>
        <div className="text-[12px] text-white/75 mt-0.5">{t('client.detailGrid', { grid: GRID.id, since: fmtDay(GRID.since, lng) })}</div>
        <div className="mt-2.5 text-[12px] bg-white/[.08] rounded-chip px-2.5 py-2">{t('client.detailDisclaimer')}</div>
        {est ? (
          <div className="text-[13px] mt-2">
            {line(t('drawer.line.import'), kwh(row.imp, lng))}
            {line(t('drawer.line.report'), `− ${kwh(row.rep, lng)}`)}
            {line(t('drawer.line.inject'), `− ${kwh(row.inj, lng)}`)}
            {line(t('drawer.line.net'), kwh(est.net, lng), { sub: t('drawer.line.netRule'), w: 800 })}
            {est.tranches.map((x) => line(x.to === null ? t('drawer.line.trancheLast', { n: x.n, from: x.from }) : t('drawer.line.tranche', { n: x.n, from: x.from, to: x.to }), fmtDT(x.amount, lng), { sub: t('client.trancheCalc', { kwh: kwh(x.kwh, lng), price: fmtDT(x.price, lng) }) }))}
            {line(t('drawer.line.fixed'), fmtDT(est.fixedFee, lng))}
            {line(t('drawer.line.meter'), fmtDT(est.meterRental, lng))}
            {line(t('client.taxLabel'), fmtDT(est.tax, lng), { sub: t('client.taxSub', { rate: fmtDT(GRID.localTaxPerKwh, lng) }) })}
            {line(t('drawer.line.subtotal'), fmtDT(est.subtotal, lng), { w: 700 })}
            {line(t('drawer.line.vat', { rate: fmtNum(GRID.vatRate * 100, 0, lng) }), fmtDT(est.vat, lng))}
            <div className="flex justify-between mt-2.5 px-3 py-2.5 rounded-chip bg-white/95 text-navy-2 font-extrabold"><span>{t('drawer.line.total')}</span><span><bdi>{fmtDT(est.total, lng)}</bdi></span></div>
            <div className="flex justify-between items-center mt-2 px-3 py-2.5 rounded-chip bg-ok/25 border border-[#9fe3c4]/45 text-[#c9f3df]">
              <span><strong>{t('drawer.line.transfer')}</strong><span className="block text-[11px]">{t('client.transferRule')}</span></span><strong><bdi>{kwh(est.transfer, lng)}</bdi></strong>
            </div>
          </div>
        ) : <div className="mt-2.5 text-[13px] bg-[#fff2e0] text-[#5b3a0c] rounded-chip px-3 py-2.5">{t('drawer.notComputedTitle')}</div>}
      </details>

      <section aria-labelledby="rep-t" className="flex flex-col gap-2.5">
        <div className="flex justify-between items-center gap-2">
          <h2 id="rep-t" className="m-0 text-[19px] font-extrabold">{t('client.myReport')}</h2>
          <WriteLink href={REPORT_URL} className="h-[44px] px-3.5 rounded-field bg-sun !text-navy-2 font-extrabold no-underline inline-flex items-center"
            lockedClassName="h-[44px] px-3.5 rounded-field bg-white/[.18] text-white/55 font-extrabold inline-flex items-center gap-1.5 cursor-not-allowed" lockedChildren={t('client.addLocked')}>{t('client.add')}</WriteLink>
        </div>
        <p className="m-0 text-[13px] leading-[19px] text-white/[.78]">{t('client.reportHelp')}</p>
        <ReportCards t={t} groups={groups} etat={etat} lng={lng} />
      </section>

      <section aria-label={t('client.helpAria')} className="glass-dark !p-0 !py-3.5 !px-4 flex gap-3 items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/assistant-mascot.svg" alt="" className="w-[52px] flex-none" />
        <div className="flex-1 flex flex-col gap-1.5">
          <strong className="text-[14px]">{t('client.help.title')}</strong>
          <div className="flex flex-wrap gap-1.5">
            <Link href={hrefFor('client', 'assistant')} className="min-h-[44px] px-3 rounded-chip bg-white/95 !text-navy-2 text-[13px] font-bold no-underline inline-flex items-center">{t('client.help.assistant')}</Link>
            <Link href={hrefFor('client', 'demandes')} className="min-h-[44px] px-3 rounded-chip border border-white/40 !text-white text-[13px] font-bold no-underline inline-flex items-center">{t('client.human')}</Link>
          </div>
          <span className="text-[11px] text-white/65">{t('client.help.ai')}</span>
        </div>
      </section>

      <section aria-labelledby="real-t" className="flex flex-col gap-2.5">
        <h2 id="real-t" className="m-0 text-[19px] font-extrabold">{t('client.real.title')}</h2>
        <p className="m-0 text-[13px] leading-[19px] text-white/[.78]">{t('client.real.lead')}</p>
        {row.real && est ? <RealCompare t={t} row={row} est={est} lng={lng} /> : <RealForm t={t} row={row} who={who} lng={lng} />}
      </section>
    </>
  );
}

/**
 * Client « Ma facture STEG » (phone, dark glass). ?etat= : (none) default · comparee · report-en-attente ·
 * lecture-seule (handled by the session: write controls locked) · vide · chargement (skeleton → error → retry) · erreur.
 */
export default function ClientBill() {
  const { t, i18n } = useTranslation('bills');
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [etat] = useQueryParam('etat');
  const [phase, setPhase] = useState(etat === 'chargement' ? 'loading' : etat === 'erreur' ? 'error' : 'ready');
  const [attempt, setAttempt] = useState(0);
  const site = ctx?.perimeter?.[0]?.name || '';

  // demo: « chargement » → after a moment the service fails; « Réessayer » reloads, then the data shows.
  useEffect(() => {
    setPhase(etat === 'chargement' ? 'loading' : etat === 'erreur' ? 'error' : 'ready');
    setAttempt(0);
  }, [etat]);
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const id = setTimeout(() => setPhase(etat === 'chargement' && attempt === 0 ? 'error' : 'ready'), attempt === 0 ? 1600 : 900);
    return () => clearTimeout(id);
  }, [phase, attempt, etat]);
  const retry = () => { setAttempt((a) => a + 1); setPhase('loading'); };

  return (
    <>
      {phase === 'loading' ? <Loading t={t} site={site} /> : phase === 'error' ? <ErrorView t={t} site={site} onRetry={retry} /> : etat === 'vide' ? <FirstTime t={t} lng={lng} /> : <Loaded lng={lng} etat={etat} />}
      <AssistantFab label={t('client.assistant')} />
    </>
  );
}
