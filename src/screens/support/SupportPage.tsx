'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Card, EmptyState, Icon, notify, cx } from '@/components/ui';
import { Title } from '../_shared/opsui';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import { useSlice } from '@/mocks/store';
import { useQueryParam } from '@/lib/query';
import { createRequest, replyRequest } from '@/mocks/support';
import '@/mocks/support';
import { fmtDate } from '@/lib/format';
import { NOW_ISO } from '@/lib/clock';
import HumanChat from './HumanChat';
import AiAssistant from './AiAssistant';
import Level2View from './Level2View';
import { CreateAccessDrawer } from '../installateur/ClientsPage';
import type { FieldErrors } from 'react-hook-form';
import type { TFunction } from 'i18next';
import type { RoleId } from '@/types/roles';
import type { SupportCategory, SupportMessage, SupportRequest, SupportStatus } from '@/types/support';
import type { FormEvent } from 'react';

/** Form values of « Écrire une demande ». */
type SupportForm = { category: SupportCategory; site: string; subject: string; description: string; escalate: boolean };

const STATUS_TONE: Record<SupportStatus, string> = { waitStark: 'warn', answered: 'ok', inProgress: 'info', resolved: 'muted' };
const CATEGORIES: SupportCategory[] = ['account', 'data', 'reports', 'bills', 'other'];
const FAQ: Partial<Record<RoleId, string[]>> = { admin: ['missing', 'trial', 'ai'], exploitant: ['missing', 'trial', 'ai'], installateur: ['meter', 'missing', 'trial'] };

/** « Aujourd'hui, 14:02 » · « Hier, 17:30 » · « 25/11 » */
export function whenLabel(iso: string, t: TFunction<'support'>, lng: string) {
  const day = (d: string | Date) => fmtDate(d, 'YYYY-MM-DD');
  const today = day(NOW_ISO);
  const yest = day(new Date(new Date(NOW_ISO).getTime() - 86400000));
  const d = day(iso);
  if (d === today) return t('when.today', { time: fmtDate(iso, 'HH:mm', lng) });
  if (d === yest) return t('when.yesterday', { time: fmtDate(iso, 'HH:mm', lng) });
  return fmtDate(iso, 'DD/MM', lng);
}

/**
 * Support — ONE component for the four roles (prop `role`).
 *   admin · exploitant · installateur : talk to a human · write a request · AI assistant · my requests + thread · FAQ
 *   super-admin                       : « Support niveau 2 » (requests escalated by the organisations)
 * Support stays usable when the organisation is read-only (nothing here is a write control).
 */
export default function SupportPage({ role }: { role: RoleId }) {
  if (role === 'super-admin') return <Level2View />;
  return <MemberSupport role={role} />;
}

function MemberSupport({ role }: { role: RoleId }) {
  const { t, i18n } = useTranslation('support');
  const { t: tc } = useTranslation('common');
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [all] = useSlice('supportRequests');
  const [etat, setEtat] = useQueryParam('etat');
  const [chat, setChat] = useState(false);
  const [ai, setAi] = useState(false);
  const [selId, setSelId] = useState<string | null>(null);
  const [reply, setReply] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLHeadingElement>(null);

  const mine = useMemo(() => (etat === 'vide' ? [] : all.filter((r) => r.scope === role).sort((a, b) => b.lastAt.localeCompare(a.lastAt))), [all, role, etat]);
  const sel = mine.find((r) => r.id === selId) || mine[0] || null;
  const ticketsHref = hrefFor(role, 'tickets');
  const sites = ctx.perimeter;
  const subj = (r: SupportRequest) => (r.k ? t(`seed.${r.k}.subject`) : r.subject);
  const msgText = (r: SupportRequest, m: SupportMessage) => (m.k ? t(`seed.${r.k}.${m.k}`) : m.text);

  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm<SupportForm>({ defaultValues: { category: 'account', site: '', subject: '', description: '', escalate: false } });
  const cancel = () => { reset(); setFile(null); };
  const onSubmit = (v: SupportForm) => {
    const siteName = sites.find((s) => s.id === v.site)?.name || '';
    const r = createRequest({ role, org: ctx.org, user: ctx.user, category: v.category, siteName, subject: v.subject.trim(), description: v.description.trim(), attachment: file?.name || '', escalate: v.escalate });
    notify.success(t(r.l2 ? 'form.sentEscalated' : 'form.sent', { id: r.id }));
    setSelId(r.id); reset(); setFile(null);
  };
  const onInvalid = (errs: FieldErrors<SupportForm>) => { const k = (['subject', 'description'] as const).find((x) => errs[x]); if (k) setFocus(k); };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = reply.trim();
    if (!v || !sel) return;
    replyRequest(sel.id, v);
    setReply('');
    notify.success(t('thread.sent'));
  };
  useEffect(() => { setReply(''); }, [sel?.id]);

  const countKey = role === 'admin' ? 'enterprise' : role === 'exploitant' ? 'team' : 'mine';
  return (
    <>
      <Title size="lg" title={t('title')} tag="P2" sub={t('sub')} />

      <div role="note" className="flex gap-3 items-center rounded-[16px] border border-[#f3d7a6] bg-[rgba(255,245,230,.8)] px-4 py-3 text-[14px] text-[#5b3a0c]">
        <Icon size={20} className="text-warn flex-none" d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8h.01M11 12h1v5h1" />
        <span className="flex-1">{t('ticketsNote')}</span>
        <Link href={ticketsHref} className="font-bold whitespace-nowrap text-brand-dark">{t('ticketsLink')} <span aria-hidden="true" className="rtl-flip inline-block">›</span></Link>
      </div>

      <div className="flex flex-wrap gap-5">
        <section aria-labelledby="sup-human" className="flex-[1_1_300px] text-white rounded-card border border-white/[.18] shadow-[0_18px_55px_rgba(22,42,82,.11)] px-6 py-[22px] flex flex-col gap-2.5" style={{ background: 'linear-gradient(135deg,rgba(21,38,74,.94),rgba(63,101,174,.82))' }}>
          <div className="flex items-center gap-2.5"><Icon d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" size={22} /><h2 id="sup-human" className="m-0 text-[18px] font-extrabold">{tc('ai.human')}</h2></div>
          <p className="m-0 text-[13px] leading-5 text-[#dbe3f3]">{t('human.text')}</p>
          <div className="text-[12px] text-[#9fe3c4] flex items-center gap-1.5"><span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#2fb985]" />{t('human.available')}</div>
          <button type="button" onClick={() => setChat(true)} className="self-start mt-1 h-11 px-[18px] rounded-field bg-white text-navy-2 font-extrabold cursor-pointer hover:bg-[#f6f8fc]">{t('human.start')}</button>
        </section>

        <Card as="section" aria-labelledby="sup-write" className="flex-[1_1_300px] flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5"><Icon d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5" size={20} className="text-brand" /><h2 id="sup-write" className="m-0 text-[18px] font-extrabold">{t('write.title')}</h2></div>
          <p className="m-0 text-[13px] leading-5 text-ink-2">{t('write.text')}</p>
          <button type="button" onClick={() => { formRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }); setTimeout(() => document.getElementById('sup-subject')?.focus(), 250); }}
            className="self-start mt-auto h-11 px-[18px] rounded-field bg-brand hover:bg-brand-dark text-white font-bold inline-flex items-center cursor-pointer">{t('write.new')}</button>
        </Card>

        <Card as="section" aria-labelledby="sup-ai" className="flex-[1_1_300px] flex gap-3.5 items-center">
          <img src="/img/assistant-mascot.svg" alt="" width={78} height={78} className="w-[78px] flex-none" />
          <div className="flex flex-col gap-2">
            <h2 id="sup-ai" className="m-0 text-[18px] font-extrabold">{t('ai.title')}</h2>
            <p className="m-0 text-[13px] leading-5 text-ink-2">{t('ai.text')}</p>
            <button type="button" onClick={() => setAi(true)} className="self-start font-bold text-[14px] text-brand-dark bg-transparent border-0 p-0 cursor-pointer min-h-[32px]">{t('ai.ask')} <span aria-hidden="true" className="rtl-flip inline-block">›</span></button>
            <span className="text-[11px] text-muted">✦ {tc('ai.generated')} · {tc('ai.verify')}</span>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_560px] min-w-0 flex flex-col gap-5">
          <Card as="section" aria-labelledby="sup-list" padded={false} className="overflow-hidden">
            <div className="flex flex-wrap justify-between items-center gap-2 px-5 pt-[18px] pb-1.5">
              <h2 id="sup-list" className="m-0 text-[18px] font-extrabold">{t('list.title')}</h2>
              <span className="text-[13px] text-muted">{t(`list.count_${countKey}`, { count: mine.length })}</span>
            </div>
            {mine.length === 0 ? <EmptyState icon="help" title={t('list.empty')}>{t('list.emptyHint')}</EmptyState> : (
              <div className="overflow-x-auto">
                <table className="tbl">
                  <caption className="sr-only-abs">{t('list.title')}</caption>
                  <thead><tr><th scope="col">{t('list.col.request')}</th><th scope="col">{t('list.col.status')}</th><th scope="col">{t('list.col.last')}</th></tr></thead>
                  <tbody>
                    {mine.map((r) => (
                      <tr key={r.id} aria-current={sel?.id === r.id ? 'true' : undefined} className={cx('cursor-pointer', sel?.id === r.id && '!bg-brand/[.07]')} onClick={() => setSelId(r.id)}>
                        <td>
                          <button type="button" onClick={(e) => { e.stopPropagation(); setSelId(r.id); }} className="text-start bg-transparent border-0 p-0 cursor-pointer font-[inherit] text-ink">
                            <span className="block font-bold whitespace-normal">{subj(r)}</span>
                            <span className="block text-[12px] text-muted">{r.id} · {t(`category.${r.category}`)}</span>
                          </button>
                        </td>
                        <td><Badge tone={STATUS_TONE[r.status]} dot className="font-bold">{t(`status.${r.status}`)}</Badge></td>
                        <td className="text-ink-2"><bdi>{whenLabel(r.lastAt, t, lng)}</bdi></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {sel ? (
            <Card as="section" aria-labelledby="sup-thread" className="!p-5 flex flex-col gap-3">
              <div className="flex flex-wrap justify-between gap-2 items-center">
                <h2 id="sup-thread" className="m-0 text-[18px] font-extrabold">{subj(sel)}</h2>
                <Badge tone={STATUS_TONE[sel.status]} dot className="font-bold">{t(`status.${sel.status}`)}</Badge>
              </div>
              <div className="text-[12px] text-muted">{t('thread.opened', { id: sel.id, date: fmtDate(sel.openedAt, 'DD/MM', lng), time: fmtDate(sel.openedAt, 'HH:mm', lng) })}</div>
              {sel.messages.map((m, i) => (m.from === 'me'
                ? (
                  <div key={i} className="self-end max-w-[78%] bg-brand text-white rounded-[16px_16px_6px_16px] px-3.5 py-2.5 text-[14px] leading-5">
                    {msgText(sel, m)}{m.attachment ? <div className="text-[12px] opacity-80 mt-1">{t('thread.attachment', { name: m.attachment })}</div> : null}
                  </div>
                )
                : (
                  <div key={i} className="flex gap-2.5 items-end max-w-[86%]">
                    <span aria-hidden="true" className="w-[34px] h-[34px] rounded-full bg-navy-2 text-white text-[12px] font-bold flex items-center justify-center flex-none">SK</span>
                    <div className="bg-white/95 border border-line rounded-[16px_16px_16px_6px] px-3.5 py-2.5 text-[14px] leading-5">
                      <div className="text-[12px] font-bold text-brand-dark mb-0.5">{t('thread.adviser', { name: m.who || 'STARK' })}</div>{msgText(sel, m)}
                    </div>
                  </div>
                )))}
              <form onSubmit={send} className="flex gap-2">
                <label className="flex gap-2 flex-1 min-w-0"><span className="sr-only-abs">{t('thread.replyLabel')}</span>
                  <input value={reply} onChange={(e) => setReply(e.target.value)} placeholder={t('thread.replyPh')} className="flex-1 min-w-0 h-11 rounded-chip border border-[#d8dfeb] bg-white/90 px-3 text-[14px]" />
                  <button type="submit" aria-disabled={!reply.trim() || undefined} className={`h-11 px-4 rounded-chip bg-brand hover:bg-brand-dark text-white font-bold cursor-pointer ${reply.trim() ? "" : "opacity-60"}`}>{t('thread.send')}</button>
                </label>
              </form>
            </Card>
          ) : null}
        </div>

        <div className="flex-[2_1_360px] min-w-0 flex flex-col gap-5">
          <Card as="section" id="nouvelle-demande" aria-labelledby="sup-new" className="!p-5 flex flex-col gap-3.5">
            <h2 id="sup-new" ref={formRef} className="m-0 text-[18px] font-extrabold">{t('form.title')}</h2>
            <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="flex flex-col gap-3.5">
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">{t('form.category')}
                <select className="field font-normal" {...register('category')}>{CATEGORIES.map((c) => <option key={c} value={c}>{t(`category.${c}`)}</option>)}</select>
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                <span>{t('form.site')} <span className="font-normal text-muted">{t('form.optional')}</span></span>
                <select className="field font-normal" {...register('site')}><option value="">{t('form.noSite')}</option>{sites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">{t('form.subject')}
                <input id="sup-subject" className="field font-normal" placeholder={t('form.subjectPh')} aria-invalid={errors.subject ? true : undefined} {...register('subject', { required: tc('form.required'), minLength: { value: 5, message: tc('form.minLength', { count: 5 }) } })} />
                {errors.subject ? <span role="alert" className="text-[12px] font-semibold text-danger">{errors.subject.message}</span> : null}
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">{t('form.description')}
                <textarea rows={4} className="field font-normal !h-auto py-2.5 resize-y" placeholder={t('form.descriptionPh')} aria-invalid={errors.description ? true : undefined} {...register('description', { required: tc('form.required'), minLength: { value: 10, message: tc('form.minLength', { count: 10 }) } })} />
                {errors.description ? <span role="alert" className="text-[12px] font-semibold text-danger">{errors.description.message}</span> : null}
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label={t('form.attach')} onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <button type="button" onClick={() => fileRef.current?.click()} className="h-10 px-3.5 rounded-chip border border-dashed border-[#b9c4d9] bg-transparent text-[13px] font-semibold text-brand-dark cursor-pointer hover:bg-brand-soft">{t('form.attach')}</button>
                {file ? <span className="text-[12px] text-ink-2 flex items-center gap-1.5"><bdi>{file.name}</bdi><button type="button" onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = ''; }} aria-label={t('form.removeFile')} className="min-w-[28px] min-h-[28px] rounded-full hover:bg-slate-soft"><Icon name="close" size={12} /></button></span> : null}
              </div>
              {role === 'admin' ? (
                <label className="flex gap-2.5 items-start text-[13px] min-h-[44px] cursor-pointer"><input type="checkbox" className="w-[18px] h-[18px] mt-0.5" {...register('escalate')} />
                  <span><strong>{t('form.escalate')}</strong><br /><span className="text-muted">{t('form.escalateHint')}</span></span></label>
              ) : <p className="m-0 text-[12px] text-muted">{t('form.toAdminHint')}</p>}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={cancel} className="h-11 px-4 rounded-field border border-[#d8dfeb] bg-transparent font-semibold cursor-pointer hover:bg-white/60">{tc('actions.cancel')}</button>
                <button type="submit" className="h-11 px-[18px] rounded-field bg-brand hover:bg-brand-dark text-white font-bold cursor-pointer">{t('form.submit')}</button>
              </div>
              <div className="flex gap-2 items-center text-[12px] text-muted"><Icon d="M4 5h16v14H4zM4 7l8 6 8-6" size={16} />{t('form.copy', { email: ctx.user.email })}</div>
            </form>
          </Card>

          <Card as="section" aria-labelledby="sup-faq" padded={false} className="px-5 pt-2 pb-3">
            <h2 id="sup-faq" className="mt-3 mb-1 text-[18px] font-extrabold">{t('faq.title')}</h2>
            {FAQ[role]!.map((k, i) => (
              <details key={k} open={i === 0} className="border-b border-[rgba(24,35,59,.08)] py-3 last:border-b-0">
                <summary className="cursor-pointer font-semibold text-[14px]">{t(`faq.${k}.q`)}</summary>
                <p className="mt-2 mb-0 text-[13px] leading-5 text-ink-2">{t(`faq.${k}.a`)}</p>
              </details>
            ))}
          </Card>
        </div>
      </div>

      <HumanChat open={chat} onClose={() => setChat(false)} />
      <AiAssistant open={ai} onClose={() => setAi(false)} onHuman={() => setChat(true)} ticketsHref={ticketsHref} />
      {role === 'installateur' ? <CreateAccessDrawer open={etat === 'creer-acces'} onClose={() => setEtat('')} demo /> : null}
    </>
  );
}
