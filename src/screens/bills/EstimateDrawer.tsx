'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { TFunction } from 'i18next';
import type { BillActor, BillEstimate, BillReport, ReportStatus } from '@/types/bills';
import type { RoleId } from '@/types/roles';
import { DialogTitle } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Drawer, Icon, notify } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { fmtDT, fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { GRID } from '@/mocks/billGrid';
import { rejectEstimate, rejectReport, reportUsed, validateEstimate, validateReport } from '@/mocks/bills';
import { computeEstimate, fmtDay, fmtDayTime, kwh, periodLabel } from './calc';
import AddReportModal from './AddReportModal';

const ST = { provisional: ['#fff4d6', '#5b4a12'], validated: ['#e9f8f2', '#11724f'], compared: ['#edf3ff', '#315493'] };
const REP_COLOR: Partial<Record<ReportStatus, string>> = { pending: '#a8661a', todo: '#a8661a', validated: '#11724f', rejected: '#c3454e' };
const card = 'bg-white rounded-[18px] shadow-[0_6px_20px_rgba(22,42,82,.06)]';

/** Line of the calculation detail: label (+ small sub-line) on the start side, amount on the end side. */
type LineProps = { label: ReactNode; sub?: ReactNode; value: ReactNode; strong?: boolean; border?: boolean };
function Line({ label, sub, value, strong = false, border = false }: LineProps) {
  return (
    <div className={`flex justify-between gap-3 py-1.5 ${strong ? 'font-extrabold' : ''} ${border ? 'border-b border-line' : ''}`}>
      <span>{label}{sub ? <span className="block text-[11px] font-medium text-muted">{sub}</span> : null}</span>
      <span className="whitespace-nowrap"><bdi>{value}</bdi></span>
    </div>
  );
}

/** Detail drawer of one estimate: amount, 4 key figures, calculation, REPORT history, validate / reject (reason required). */
type EstimateDrawerProps = { row: BillEstimate | null | undefined; role: RoleId; onClose: () => void };
export default function EstimateDrawer({ row, role, onClose }: EstimateDrawerProps) {
  const { t, i18n } = useTranslation('bills');
  const { t: tc } = useTranslation();
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [bills] = useSlice('bills');
  const [rejecting, setRejecting] = useState(false);
  const [refusing, setRefusing] = useState<string | null>(null); // id of the pending REPORT being refused
  const [adding, setAdding] = useState(false);
  const who: BillActor = { name: ctx?.user?.name || '—', role };

  useEffect(() => { setRejecting(false); setRefusing(null); }, [row?.id]);

  const rep = row ? reportUsed(row, bills.reports) : 0;
  const est = row ? computeEstimate(row, rep) : null;
  const reports = row ? bills.reports.filter((r) => r.siteId === row.siteId) : [];

  const cov = row && !row.complete ? t('drawer.cov', { measured: row.measured, total: row.total }) : '';
  const gap = row && !row.complete ? t('drawer.gap', { from: fmtDay(row.gapFrom, lng), to: fmtDay(row.gapTo, lng) }) : '';
  const partial = t('drawer.kpi.partial', { cov });
  const label = row ? periodLabel(row, lng) : '';

  /* ───────── REPORT history (non-replaced versions; see mocks/bills.js) ───────── */
  const history = reports.filter((r) => r.status !== 'replaced');
  const byLine = (r: BillReport) => {
    const group = reports.filter((x) => x.billStart === r.billStart);
    if (r.status === 'todo') return t('rep.by.todoHint');
    if (r.status === 'rejected') return t('rep.by.rejected', { by: r.rejection?.by, date: fmtDay(r.rejection?.at.slice(0, 10), lng), reason: r.rejection?.reason });
    if (r.status === 'pending') {
      const cur = group.find((x) => x.status === 'validated');
      return cur ? t('rep.by.pending', { name: r.enteredBy!.name, date: fmtDayTime(r.at, lng), v: cur.version, kwh: kwh(cur.kwh, lng) }) : t('rep.by.pendingFirst', { name: r.enteredBy!.name, date: fmtDayTime(r.at, lng) });
    }
    if (r.justNow) {
      const old = group.find((x) => x.replacedByVersion === r.version);
      return old ? t('rep.by.justNow', { v: old.version, kwh: kwh(old.kwh, lng) }) : t('rep.by.justNowFirst');
    }
    const old = group.find((x) => x.status === 'replaced' && x.version === r.version! - 1);
    if (old) return t('rep.by.replaces', { v: old.version, kwh: kwh(old.kwh, lng), date: fmtDay(old.replacedAt!.slice(0, 10), lng) });
    if (r.enteredBy!.kind === 'exploitant') return t('rep.by.exploitant', { name: r.enteredBy!.name, date: fmtDay(r.at!.slice(0, 10), lng), note: r.noteShort || r.note });
    return t(r.proof ? 'rep.by.clientProof' : 'rep.by.client', { name: r.enteredBy!.name, date: fmtDay(r.at!.slice(0, 10), lng) });
  };

  const doValidate = () => {
    if (!row!.complete) return;
    if (validateEstimate(row!.id, who)) { notify.success(t('toast.validated', { client: row!.client, period: label })); onClose(); }
  };
  const doValidateReport = (r: BillReport) => { const rec = validateReport(r.id, who); if (rec) notify.success(t('toast.reportValidated', { client: rec.enteredBy!.name, kwh: kwh(rec.kwh, lng) })); };

  const byDisplay = row ? (row.self ? t('drawer.byYou') : t('drawer.by', { name: row.by, date: fmtDayTime(row.byAt, lng) })) : '';
  const rej = row?.rejection;
  const rejText = rej ? t(rej.self ? 'drawer.rejectionYou' : 'drawer.rejection', { by: rej.by, date: fmtDay(rej.at.slice(0, 10), lng), reason: rej.reason }) : '';
  const stBg = row ? ST[row.status] : ST.provisional;

  const header = (
    <div className="bg-white border-b border-line px-[22px] py-[18px] flex gap-3 items-start">
      <div className="flex-1 min-w-0">
        <DialogTitle as="h2" className="m-0 text-[19px] font-extrabold">{row ? `${row.client} · ${row.site}` : ''}</DialogTitle>
        {row ? (
          <div className="mt-1.5 flex flex-wrap gap-2 items-center text-[13px] text-th">
            <bdi>{label}</bdi>
            <span className="px-[9px] py-[3px] rounded-[12px] text-[12px] font-bold" style={{ background: stBg[0], color: stBg[1] }}>{t(`status.${row.status}`)}</span>
            {!row.complete ? <span className="px-[9px] py-[3px] rounded-[12px] text-[12px] font-bold bg-[#fff2e0] text-[#8a5414]">{t('drawer.missingBadge')}</span> : null}
            <span className="text-[12px]">{t('drawer.readOnly')}</span>
          </div>
        ) : null}
      </div>
      <button type="button" onClick={onClose} aria-label={tc('actions.close')} className="w-11 h-11 rounded-chip border border-line bg-white text-[18px] cursor-pointer flex items-center justify-center">×</button>
    </div>
  );

  let footer = null;
  if (row) {
    if (row.status !== 'provisional') footer = <div className="bg-ok-soft text-[#11724f] rounded-chip px-3 py-2.5 text-[14px] font-semibold">{t('drawer.validatedBy', { by: byDisplay })}</div>;
    else if (rejecting) footer = <RejectForm key={row.id} t={t} onCancel={() => setRejecting(false)} onConfirm={(reason) => { if (rejectEstimate(row.id, reason, who)) { notify.success(t('toast.rejected', { client: row.client, period: label })); setRejecting(false); onClose(); } }} />;
    else footer = (
      <>
        <div className="flex justify-end gap-2 items-center">
          <Button variant="secondary" write onClick={() => setRejecting(true)} className="!h-11 !rounded-field !px-4 !border-[#e4a8ad] !text-danger !font-bold !text-[14px]">{t('drawer.reject')}</Button>
          <span className="relative inline-flex group">
            <Button write {...(row.complete ? {} : { 'aria-disabled': true, 'aria-describedby': 'validate-tip' })}
              onClick={row.complete ? doValidate : () => notify.error(t('drawer.cannotValidate'))}
              className={`!px-[18px] !rounded-field !font-bold ${row.complete ? '' : 'opacity-[.45] !cursor-not-allowed'}`}>{t('drawer.validate')}</Button>
            {!row.complete ? <span id="validate-tip" role="tooltip" className="hidden group-hover:block group-focus-within:block absolute bottom-[52px] end-0 w-[260px] bg-ink text-white text-[12px] font-semibold leading-[17px] px-3 py-2 rounded-[10px] shadow-[0_8px_20px_rgba(0,0,0,.25)] z-10">{t('drawer.cannotValidate')}</span> : null}
          </span>
        </div>
        {!row.complete ? <div className="mt-1.5 text-end text-[12px] text-[#8a5414]">{t('drawer.cannotValidate')}</div> : null}
      </>
    );
  }

  return (
    <>
      <Drawer open={!!row} onClose={onClose} width={640} header={header} footer={footer}>
        {row ? (
          <div className="bg-[#f3f6fc] min-h-full px-[22px] py-[18px] flex flex-col gap-3.5" aria-label={t('drawer.aria')}>
            <div className={`${card} px-[18px] py-4`}>
              <div className="text-[11px] font-extrabold tracking-[.06em] text-th">{t('drawer.estimation')}</div>
              <div className="text-[30px] font-extrabold"><bdi>{est ? fmtDT(est.total, lng) : t('incomplete')}</bdi></div>
              <div className="text-[12px] text-th">{est ? t('drawer.taxIncl') : t('drawer.missingSub')}</div>
              {rej ? <div className="mt-2 bg-danger-soft rounded-chip px-3 py-2 text-[13px]">{rejText}</div> : null}
              {row.real ? <div className="mt-2 text-[13px]">{t('drawer.real')} <strong><bdi>{fmtDT(row.real, lng)}</bdi></strong></div> : null}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { icon: '↓', tone: '#fff4d6', label: t('drawer.kpi.import'), value: kwh(row.imp, lng), sub: row.complete ? t('drawer.kpi.importSub') : partial, warn: !row.complete },
                { icon: '↑', tone: '#efeafb', label: t('drawer.kpi.inject'), value: kwh(row.inj, lng), sub: row.complete ? t('drawer.kpi.injectSub') : partial, warn: !row.complete },
                { icon: '◎', tone: '#e9f8f2', label: t('drawer.kpi.credit'), value: est ? kwh(est.credit, lng) : t('drawer.kpi.notComputed'), sub: est ? t('drawer.kpi.creditSub', { rep: kwh(rep, lng) }) : t('drawer.kpi.missingSub'), warn: !est },
                { icon: '€', tone: '#edf3ff', label: t('drawer.kpi.net'), value: est ? kwh(est.net, lng) : t('drawer.kpi.notComputed'), sub: est ? t('drawer.kpi.netSub') : t('drawer.kpi.missingSub'), warn: !est },
              ].map((k) => (
                <div key={k.label} className="bg-white rounded-2xl p-3 shadow-[0_6px_20px_rgba(22,42,82,.06)]">
                  <div className="w-[30px] h-[30px] rounded-[10px] flex items-center justify-center font-extrabold text-[13px]" style={{ background: k.tone }} aria-hidden="true">{k.icon}</div>
                  <div className="mt-1.5 text-[12px] font-bold text-th">{k.label}</div>
                  <div className="text-[17px] font-extrabold"><bdi>{k.value}</bdi></div>
                  <div className={`text-[11px] ${k.warn ? 'text-[#a8661a]' : 'text-muted'}`}>{k.sub}</div>
                </div>
              ))}
            </div>

            <details open className={`${card} px-[18px] py-3.5`}>
              <summary className="cursor-pointer font-extrabold text-[15px] list-none [&::-webkit-details-marker]:hidden min-h-[24px]">{t('drawer.detail')} <span className="font-medium text-[12px] text-muted">{t('drawer.detailSub', { grid: GRID.id, since: fmtDay(GRID.since, lng) })}</span></summary>
              {est ? (
                <div className="text-[13px] mt-2.5">
                  <Line label={t('drawer.line.import')} value={kwh(row.imp, lng)} />
                  <Line label={t('drawer.line.report')} value={`− ${kwh(rep, lng)}`} />
                  <Line label={t('drawer.line.inject')} value={`− ${kwh(row.inj, lng)}`} />
                  <Line strong border label={t('drawer.line.net')} sub={t('drawer.line.netRule')} value={kwh(est.net, lng)} />
                  {est.tranches.map((x) => (
                    <Line key={x.n} label={x.to === null ? t('drawer.line.trancheLast', { n: x.n, from: x.from }) : t('drawer.line.tranche', { n: x.n, from: x.from, to: x.to })}
                      sub={t('drawer.line.trancheCalc', { kwh: kwh(x.kwh, lng), price: fmtDT(x.price, lng) })} value={fmtDT(x.amount, lng)} />
                  ))}
                  <div className="border-t border-line">
                    <Line label={t('drawer.line.fixed')} value={fmtDT(est.fixedFee, lng)} />
                    <Line label={t('drawer.line.meter')} value={fmtDT(est.meterRental, lng)} />
                    <Line label={t('drawer.line.tax', { rate: fmtDT(GRID.localTaxPerKwh, lng) })} value={fmtDT(est.tax, lng)} />
                    <Line label={t('drawer.line.subtotal')} value={fmtDT(est.subtotal, lng)} />
                    <Line label={t('drawer.line.vat', { rate: fmtNum(GRID.vatRate * 100, 0, lng) })} value={fmtDT(est.vat, lng)} />
                  </div>
                  <div className="flex justify-between gap-3 px-3 py-2.5 mt-1.5 rounded-chip bg-brand-soft text-brand-dark font-extrabold"><span>{t('drawer.line.total')}</span><span><bdi>{fmtDT(est.total, lng)}</bdi></span></div>
                  <div className="flex justify-between items-center gap-3 px-3 py-2.5 mt-2 rounded-chip bg-ok-soft text-[#11724f] border border-[#bfe6d4]">
                    <span><strong>{t('drawer.line.transfer')}</strong><span className="block text-[11px]">{t('drawer.line.transferRule')}</span></span>
                    <strong><bdi>{kwh(est.transfer, lng)}</bdi></strong>
                  </div>
                </div>
              ) : (
                <div className="mt-2.5 bg-[#fff2e0] rounded-chip px-3 py-2.5 text-[13px]">
                  <strong>{t('drawer.notComputedTitle')}</strong>
                  <div className="text-[#8a5414]">{gap} · {cov}</div>
                </div>
              )}
            </details>

            <div className={`${card} px-[18px] py-3.5`}>
              <div className="flex justify-between items-center gap-2 flex-wrap">
                <h3 className="m-0 text-[15px] font-extrabold">{t('rep.title')}</h3>
                {role === 'exploitant' ? <Button variant="secondary" write onClick={() => setAdding(true)} className="!h-[38px] !rounded-chip !text-[13px]">{t('rep.addForClient')}</Button> : null}
              </div>
              <div className="mt-2 border-s-2 border-line ps-3.5 text-[13px] flex flex-col gap-2">
                {history.map((h) => {
                  const pend = h.status === 'pending';
                  const bill = t('rep.bill', { from: fmtDay(h.billStart, lng), to: fmtDay(h.billEnd, lng) });
                  const color = h.justNow ? '#11724f' : REP_COLOR[h.status];
                  return (
                    <div key={h.id} className={`rounded-chip ${pend ? 'px-3 py-2.5 bg-[#fff8e8] border border-[#f3d7a6]' : ''}`}>
                      <strong>{bill}</strong> · {h.version ? t('rep.version', { n: h.version }) : t('rep.none')} · <span className="font-bold" style={{ color }}>{t(`rep.st.${h.status}`)}</span> · <bdi>{kwh(h.kwh, lng)}</bdi>
                      <span className="block text-[12px] text-muted">{byLine(h)}</span>
                      {pend && refusing !== h.id ? (
                        <>
                          <div className="flex gap-1.5 mt-2">
                            <Button write onClick={() => doValidateReport(h)} className="!h-11 !px-3 !rounded-chip !bg-ok hover:!bg-[#11724f] !text-[13px] !font-bold">{t('rep.validate')}</Button>
                            <Button variant="secondary" write onClick={() => setRefusing(h.id)} className="!h-11 !px-3 !rounded-chip !border-[#e4a8ad] !text-danger !text-[13px] !font-bold">{t('rep.refuse')}</Button>
                          </div>
                          <div className="mt-1 text-[11px] text-muted">{t('rep.refuseHint')}</div>
                        </>
                      ) : null}
                      {pend && refusing === h.id ? (
                        <RefuseForm t={t} onCancel={() => setRefusing(null)} onConfirm={(reason) => { const rec = rejectReport(h.id, reason, who); if (rec) { notify.success(t('toast.reportRefused', { client: rec.enteredBy!.name, kwh: kwh(rec.kwh, lng) })); setRefusing(null); } }} />
                      ) : null}
                    </div>
                  );
                })}
                {!history.length ? <span className="text-muted">{t('rep.empty')}</span> : null}
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
      {row ? <AddReportModal open={adding} onClose={() => setAdding(false)} row={row} who={who} /> : null}
    </>
  );
}

/** reason box (estimate rejection): the reason is REQUIRED, error in French, focus goes to the field */
type ReasonFormProps = { t: TFunction<'bills'>; onCancel: () => void; onConfirm: (reason: string) => void };
function RejectForm({ t, onCancel, onConfirm }: ReasonFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { reason: '' } });
  return (
    <form noValidate onSubmit={handleSubmit(({ reason }) => onConfirm(reason.trim()))} className="bg-danger-soft border border-[#f2c5c9] rounded-[14px] p-3 flex flex-col gap-2">
      <label htmlFor="reject-reason" className="text-[13px] font-bold">{t('drawer.rejectLabel')}</label>
      <textarea id="reject-reason" rows={3} aria-invalid={errors.reason ? true : undefined} aria-describedby="reject-err" autoFocus
        className="rounded-chip border border-line px-2.5 py-2 text-[14px] aria-[invalid=true]:border-danger aria-[invalid=true]:border-2"
        {...register('reason', { validate: (v) => !!v.trim() || t('drawer.rejectError') })} />
      <div id="reject-err" role={errors.reason ? 'alert' : undefined} className="text-[13px] text-danger min-h-[1px]">{errors.reason?.message}</div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel} className="!rounded-field !font-semibold !text-[14px]">{t('drawer.cancel')}</Button>
        <Button variant="danger" write type="submit" className="!rounded-field !font-bold">{t('drawer.confirmReject')}</Button>
      </div>
    </form>
  );
}

/** reason box (REPORT refusal): « Un refus demande un motif, envoyé au client. » */
function RefuseForm({ t, onCancel, onConfirm }: ReasonFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { reason: '' } });
  return (
    <form noValidate onSubmit={handleSubmit(({ reason }) => onConfirm(reason.trim()))} className="mt-2 bg-danger-soft border border-[#f2c5c9] rounded-[14px] p-3 flex flex-col gap-2">
      <label htmlFor="refuse-reason" className="text-[13px] font-bold">{t('rep.refuseLabel')}</label>
      <textarea id="refuse-reason" rows={2} aria-invalid={errors.reason ? true : undefined} aria-describedby="refuse-err" autoFocus
        className="rounded-chip border border-line px-2.5 py-2 text-[14px] aria-[invalid=true]:border-danger aria-[invalid=true]:border-2"
        {...register('reason', { validate: (v) => !!v.trim() || t('rep.refuseError') })} />
      <div id="refuse-err" role={errors.reason ? 'alert' : undefined} className="text-[13px] text-danger">{errors.reason?.message}</div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel} className="!rounded-field !font-semibold !text-[14px]">{t('rep.refuseCancel')}</Button>
        <Button variant="danger" write type="submit" className="!rounded-field !font-bold">{t('rep.refuseConfirm')}</Button>
      </div>
    </form>
  );
}
