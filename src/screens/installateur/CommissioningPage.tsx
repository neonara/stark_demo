'use client';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { MesCard } from '@/types/installateur';
import type { Session } from '@/types/session';
import { useTranslation } from 'react-i18next';
import { Button, Drawer, Field, Modal, Notice, notify, cx } from '@/components/ui';
import { Title } from '../_shared/opsui';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { useQueryParam } from '@/lib/query';
import { PLANNABLE, checklistFor, planMes, sendMes, startMes, toggleMesItem } from '@/mocks/installateur';
import '@/mocks/installateur';
import { fmtDate } from '@/lib/format';

const COLS = [
  { status: 'planned', color: '#3f65ae', action: 'start' },
  { status: 'inProgress', color: '#d78a24', action: 'continue' },
  { status: 'toValidate', color: '#f6c344', action: 'view' },
  { status: 'toFix', color: '#c3454e', action: 'fix' },
];
const SECTIONS = ['equipment', 'link', 'proof', 'client'];

/** values of the « Planifier une mise en service » form */
type PlanForm = { option: string; date: string; slot: string; team: string; notify: string; remarks: string };
type PlanModalProps = { open: boolean; onClose: () => void; ctx: Session };
function PlanModal({ open, onClose, ctx }: PlanModalProps) {
  const { t } = useTranslation('installateur');
  const { t: tc } = useTranslation('common');
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm<PlanForm>({ defaultValues: { option: PLANNABLE[0].id, date: '2026-12-10', slot: '08:30 – 12:00', team: 'aide', notify: 'yes', remarks: '' } });
  useEffect(() => { if (open) reset({ option: PLANNABLE[0].id, date: '2026-12-10', slot: '08:30 – 12:00', team: 'aide', notify: 'yes', remarks: '' }); }, [open, reset]);
  const onSubmit = (v: PlanForm) => {
    const card = planMes({ ...v, actor: ctx.user.name, role: ctx.role });
    notify.success(t('plan.done', { site: card!.site, date: fmtDate(v.date, 'DD/MM/YYYY') }));
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={t('plan.title')} subtitle={t('plan.sub', { org: ctx.org?.name })}
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="plan-form">{t('plan.submit')}</Button></>}>
      <form id="plan-form" noValidate onSubmit={handleSubmit(onSubmit, (e) => { const k = Object.keys(e)[0] as keyof PlanForm; if (k) setFocus(k); })} className="flex flex-col gap-3.5">
        <Field label={t('plan.site')} required>
          <select className="field" {...register('option')}>{PLANNABLE.map((p) => <option key={p.id} value={p.id}>{p.ext ? t('plan.ext', { site: p.site, kwc: p.kwc }) : `${p.site} · ${p.kwc} kWc · ${t(`phase.${p.phase}`)}`}</option>)}</select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('plan.date')} required error={errors.date?.message}><input type="date" className="field" {...register('date', { required: tc('form.required') })} /></Field>
          <Field label={t('plan.slot')}><select className="field" {...register('slot')}>{['08:30 – 12:00', '13:30 – 17:00'].map((s) => <option key={s}>{s}</option>)}<option value="day">{t('plan.fullDay')}</option></select></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('plan.team')}><select className="field" {...register('team')}><option value="aide">{t('plan.teamHelp')}</option><option value="alone">{t('plan.teamAlone')}</option></select></Field>
          <Field label={t('plan.notify')}><select className="field" {...register('notify')}><option value="yes">{t('plan.notifyYes')}</option><option value="no">{t('plan.notifyNo')}</option></select></Field>
        </div>
        <Field label={t('plan.remarks')}><textarea rows={3} className="field" placeholder={t('plan.remarksPh')} {...register('remarks')} /></Field>
        <div className="text-[12px] text-muted">{t('plan.hint')}</div>
      </form>
    </Modal>
  );
}

type ChecklistDrawerProps = { card: MesCard | null; onClose: () => void; ctx: Session };
function ChecklistDrawer({ card, onClose, ctx }: ChecklistDrawerProps) {
  const { t } = useTranslation('installateur');
  const [board] = useSlice('mesBoard');
  const cur = board.find((c) => c.id === card?.id) || card;
  if (!cur) return <Drawer open={false} onClose={onClose} />;
  const items = checklistFor(cur.phase);
  const editable = cur.status === 'inProgress' || cur.status === 'toFix';
  const done = items.filter((i) => cur.done.includes(i.k)).length;
  const complete = done === items.length;
  const send = () => { sendMes(cur.id, { actor: ctx.user.name, role: ctx.role }); notify.success(t('check.sent', { site: cur.site })); onClose(); };
  return (
    <Drawer open={!!card} onClose={onClose} title={t('check.title', { site: cur.site })} subtitle={t('check.sub', { done, total: items.length, state: t(`col.${cur.status}`) })} width={480}
      footer={editable ? (
        <div className="flex flex-col gap-2">
          {!complete ? <div className="text-[12px] text-muted">{t('check.remaining', { count: items.length - done })}</div> : null}
          <div className="flex justify-end gap-2.5"><Button variant="secondary" onClick={onClose}>{t('check.close')}</Button><Button write disabled={!complete} onClick={send}>{cur.status === 'toFix' ? t('check.resend') : t('check.send')}</Button></div>
        </div>
      ) : null}>
      <div className="px-6 py-4 flex flex-col gap-4">
        {cur.status === 'toFix' && (cur.noteKey || cur.note) ? <Notice tone="danger" title={t('check.returned')}>{cur.noteKey ? t(`card.${cur.noteKey}`) : cur.note}</Notice> : null}
        {cur.status === 'toValidate' ? <Notice tone="info">{t('check.waiting')}</Notice> : null}
        {cur.remarks ? <Notice tone="muted" title={t('plan.remarks')}>{cur.remarks}</Notice> : null}
        {SECTIONS.map((sec) => {
          const rows = items.filter((i) => i.section === sec);
          if (!rows.length) return null;
          return (
            <section key={sec} aria-labelledby={`sec-${sec}`}>
              <h3 id={`sec-${sec}`} className="m-0 mb-1 text-[13px] font-bold uppercase tracking-wide text-muted">{t(`check.section.${sec}`)}</h3>
              <ul className="list-none m-0 p-0">
                {rows.map((i) => {
                  const ok = cur.done.includes(i.k);
                  const missing = cur.status === 'toFix' && !ok;
                  return (
                    <li key={i.k} className="border-b border-line-2">
                      <button type="button" role="checkbox" aria-checked={ok} disabled={!editable} onClick={() => toggleMesItem(cur.id, i.k)}
                        className="w-full flex items-center gap-3 min-h-[48px] py-2 text-start bg-transparent border-0 cursor-pointer disabled:cursor-default">
                        <span aria-hidden="true" className={cx('w-6 h-6 rounded-full flex items-center justify-center flex-none border-2 text-[13px] font-extrabold', ok ? 'bg-ok border-ok text-white' : missing ? 'border-danger text-danger' : 'border-line')}>{ok ? '✓' : missing ? '!' : ''}</span>
                        <span className="flex-1"><span className="block text-[14px] font-semibold">{t(`check.item.${i.k}`)}</span>{missing ? <span className="text-[12px] text-danger font-semibold">{t('check.missing')}</span> : null}</span>
                        <span className="text-[12px] text-muted">{ok ? t('check.done') : t('check.todo')}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Drawer>
  );
}

/** installateur:mise-en-service — board in 4 columns (Planifiée · En cours · À valider par l'exploitant · À corriger) */
export default function CommissioningPage() {
  const { t, i18n } = useTranslation('installateur');
  const ctx = useRoleCtx();
  const lng = i18n.language;
  const [board] = useSlice('mesBoard');
  const [etat, setEtat] = useQueryParam('etat');
  const [openId, setOpenId] = useState<string | null>(null);
  const open = board.find((c) => c.id === openId) || null;

  const whenLabel = (c: MesCard) => t(`card.when.${c.status}`, { date: fmtDate(c.whenDate, 'DD/MM/YYYY', lng) });
  const act = (c: MesCard, kind: string) => {
    if (kind === 'start') { startMes(c.id, { actor: ctx.user.name, role: ctx.role }); notify.success(t('card.started', { site: c.site })); setOpenId(c.id); return; }
    setOpenId(c.id);
  };

  return (
    <>
      <Title title={t('mes.title')} tag="P2" sub={t('mes.sub')}
        actions={<Button write onClick={() => setEtat('planifier')} className="!h-11 !px-[18px] !rounded-field">{t('mes.plan')}</Button>} />
      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-start">
        {COLS.map((col) => {
          const cards = board.filter((c) => c.status === col.status);
          return (
            <section key={col.status} aria-labelledby={`col-${col.status}`} className="glass p-3.5 flex flex-col gap-3">
              <h2 id={`col-${col.status}`} className="m-0 flex items-center justify-between text-[15px] font-bold px-1">
                <span className="flex items-center gap-2"><span aria-hidden="true" className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />{t(`col.${col.status}`)}</span>
                <span className="text-[13px] text-muted font-semibold">{cards.length}</span>
              </h2>
              {cards.length === 0 ? <p className="m-0 px-1 text-[13px] text-muted">{t('col.empty')}</p> : null}
              {cards.map((c) => {
                const total = checklistFor(c.phase).length;
                const done = c.done.length;
                return (
                  <article key={c.id} className="bg-white rounded-[16px] shadow-card p-3.5 flex flex-col gap-1.5" style={{ borderTop: `3px solid ${col.color}` }}>
                    <div className="font-bold text-[15px]">{c.ext ? `${c.site} · ${t('plan.extShort')}` : c.site}</div>
                    <div className="text-[12px] text-muted">{c.client} · <bdi>{c.kwc} kWc</bdi></div>
                    <div className="text-[13px]">{whenLabel(c)}</div>
                    <div className="flex items-center gap-2" aria-label={t('card.progress', { done, total })}>
                      <span className="flex-1 h-1.5 rounded-[3px] bg-line-2 overflow-hidden" aria-hidden="true"><span className="block h-full rounded-[3px]" style={{ width: `${Math.round((done / total) * 100)}%`, background: col.color }} /></span>
                      <span className="text-[12px] font-bold"><bdi>{done} / {total}</bdi></span>
                    </div>
                    {c.note || c.noteKey ? <div className="text-[12px] rounded-chip px-2.5 py-2 bg-danger-soft text-[#9b2d35]">{c.noteKey ? t(`card.${c.noteKey}`) : c.note}</div> : null}
                    <Button write={col.action === 'start'} variant="secondary" onClick={() => act(c, col.action)} className="!h-10 !text-brand-dark !border-brand mt-1">{t(`card.action.${col.action}`)}</Button>
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
      <PlanModal open={etat === 'planifier'} onClose={() => setEtat('')} ctx={ctx} />
      <ChecklistDrawer card={open} onClose={() => setOpenId(null)} ctx={ctx} />
    </>
  );
}
