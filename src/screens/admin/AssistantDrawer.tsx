'use client';
// « Assistant STARK » — chat drawer of the Admin client, opened from the header button or by ?assistant=ouvert.
// Mounted by <Header/> (props: open, onClose). Works on canned mock answers only (no model, no network).
//   • every answer is wrapped in <AiAnswer> (« Généré par IA » + « À vérifier avant toute décision »)
//   • « Parler à un humain » is always visible (in the drawer header, never scrolls away)
//   • the assistant takes NO technical action (it says so when asked) and never shows database / query names
//   • the user can refuse the assistant (footer) — it then stays silent until re-enabled
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DialogTitle } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { AiAnswer, Button, Drawer, HumanButton, Icon, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { SEED_MESSAGES, SUGGESTIONS, intentOf } from '@/mocks/sites-ai';
import '@/mocks/sites';
import type { ReactNode } from 'react';
import type { Site, SiteStatus } from '@/types/core';
import type { AssistantMessage } from '@/types/sites';

const BASE = '/v2/admin';

function Mascot({ size = 30 }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/img/assistant-mascot.svg" alt="" width={size} height={size} style={{ width: size }} />;
}

function Lnk({ href, children, className, onClose }: { href: string; children: ReactNode; className?: string; onClose: () => void }) {
  return <Link href={href} onClick={onClose} className={className}>{children}</Link>;
}

/** one canned answer, by kind. Links close the drawer (it lives in the header and survives navigation). */
function AnswerBody({ kind, onClose, sites, onWarnExploitant }: { kind?: string; onClose: () => void; sites: Site[]; onWarnExploitant: () => void }) {
  const { t } = useTranslation('assistant');
  const count = (s: SiteStatus) => sites.filter((x) => x.status === s).length;
  switch (kind) {
    case 'underproduction':
      return (
        <>
          {t('answers.underproduction.intro')}
          <div className="flex flex-col gap-1 rounded-chip bg-[#f6f8fd] px-2.5 py-2">
            <span className="flex justify-between gap-2 text-[13px]"><strong>Maison Korba</strong><span className="font-bold text-danger"><bdi>−18 %</bdi></span></span>
            <span className="flex h-1.5 rounded-[3px] bg-line" aria-hidden="true"><span className="rounded-[3px] bg-danger" style={{ width: '82%' }} /></span>
            <span className="text-[12px] text-th">{t('answers.underproduction.korba')}</span>
          </div>
          <div className="flex flex-col gap-1 rounded-chip bg-[#f6f8fd] px-2.5 py-2">
            <span className="flex justify-between gap-2 text-[13px]"><strong>Villa Hammamet</strong><span className="font-bold text-warn">{t('answers.underproduction.missing')}</span></span>
            <span className="flex h-1.5 rounded-[3px] bg-line" aria-hidden="true"><span className="rounded-[3px] bg-warn" style={{ width: '48%' }} /></span>
            <span className="text-[12px] text-th">{t('answers.underproduction.villa')}</span>
          </div>
          <Lnk onClose={onClose} href={`${BASE}/sites/villa-hammamet`} className="text-[13px] font-bold">{t('answers.underproduction.open')}</Lnk>
        </>
      );
    case 'ticketRefusal':
      return (
        <>
          <span>{t('answers.ticket.text1')} <strong>TK-2026-1042</strong>{t('answers.ticket.text2')}</span>
          <div className="flex gap-1.5 flex-wrap">
            <Lnk onClose={onClose} href={`${BASE}/tickets`} className="inline-flex items-center h-9 px-3 rounded-chip bg-brand !text-white text-[13px] font-bold no-underline">{t('answers.ticket.see')}</Lnk>
            <button type="button" onClick={onWarnExploitant} className="inline-flex items-center h-9 min-w-[44px] px-3 rounded-chip border border-line bg-white text-[13px] font-semibold cursor-pointer">{t('answers.ticket.warn')}</button>
          </div>
        </>
      );
    case 'bills':
      return (<><span>{t('answers.bills.text')}</span><Lnk onClose={onClose} href={`${BASE}/factures`} className="text-[13px] font-bold">{t('answers.bills.open')}</Lnk></>);
    case 'tomorrow':
      return (<><span>{t('answers.tomorrow.text')}</span><Lnk onClose={onClose} href={`${BASE}/planning`} className="text-[13px] font-bold">{t('answers.tomorrow.open')}</Lnk></>);
    case 'status':
      return (<><span>{t('answers.status.text', { ok: count('ok'), fault: count('fault'), offline: count('offline'), commissioning: count('commissioning') })}</span><Lnk onClose={onClose} href={`${BASE}/sites`} className="text-[13px] font-bold">{t('answers.status.open')}</Lnk></>);
    case 'noAction': return <span>{t('answers.noAction')}</span>;
    case 'technical': return <span>{t('answers.technical')}</span>;
    case 'human': return <span>{t('answers.human')}</span>;
    default: return <span>{t('answers.fallback')}</span>;
  }
}

export default function AssistantDrawer({ open = true, onClose }: { open?: boolean; onClose: () => void }) {
  const { t } = useTranslation('assistant');
  const { t: tc } = useTranslation('common');
  const router = useRouter();
  const ctx = useRoleCtx();
  const [st, setSt] = useSlice('assistant');
  const [sites] = useSlice('sites');
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const messages = st.messages || SEED_MESSAGES;
  const orgSites = sites.filter((s) => s.orgId === ctx.org?.id);

  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);
  useEffect(() => { end.current?.scrollIntoView?.({ block: 'end' }); }, [messages.length, typing]);

  const push = (m: Pick<AssistantMessage, 'from' | 'text' | 'kind'>) => setSt((s) => ({ ...s, messages: [...(s.messages || SEED_MESSAGES), { id: `m${(s.messages || SEED_MESSAGES).length + 1}`, ...m }] }));
  const ask = (text: string, kind?: string) => {
    const q = text.trim();
    if (!q || typing) return;
    const k = kind || intentOf(q);
    push({ from: 'user', text: k === 'technical' ? 'seed.redacted' : q });
    setDraft('');
    setTyping(true);
    timer.current = setTimeout(() => { push({ from: 'ai', kind: k }); setTyping(false); }, 500);
  };
  const human = () => { notify.success(tc('ai.humanDone')); onClose?.(); router.push(`${BASE}/support`); };
  const refuse = (v: boolean) => {
    setSt((s) => ({ ...s, refused: v }));
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: v ? 'assistant refused' : 'assistant re-enabled', target: ctx.org?.name || '' });
    notify.info(t(v ? 'refusedToast' : 'enabledToast'));
  };
  const warn = () => { notify.success(t('answers.ticket.warned')); logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'notify exploitant', target: 'TK-2026-1042' }); };

  return (
    <Drawer open={open} onClose={onClose} width={460}
      header={(
        <div>
          <div className="flex items-center gap-3 px-[18px] pt-[18px] pb-4 text-white" style={{ background: 'linear-gradient(135deg,#15264a,#3f65ae)' }}>
            <span className="flex-none"><Mascot size={64} /></span>
            <div className="flex-1 min-w-0">
              <DialogTitle as="h2" className="m-0 text-[18px] font-extrabold leading-6">{t('title')} <span className="text-[10px] opacity-80 align-middle">P2</span></DialogTitle>
              <div className="text-[12px] text-[#dbe3f3]">{t('sub', { org: ctx.org?.name, count: orgSites.length })}</div>
              <div className="text-[11px] text-[#9fe3c4] flex items-center gap-1.5"><span className="w-[7px] h-[7px] rounded-full bg-[#2fb985]" aria-hidden="true" />{t('status')}</div>
            </div>
            <button type="button" onClick={onClose} aria-label={t('close')} className="w-10 h-10 min-w-touch rounded-chip flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"><Icon name="close" size={20} /></button>
          </div>
          <div className="px-4 pt-3"><HumanButton onClick={human} className="!h-[42px] !rounded-field" /></div>
        </div>
      )}
      footer={st.refused ? null : (
        <div className="flex flex-col gap-2.5 -my-1">
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s.id} type="button" disabled={typing} onClick={() => ask(t(`suggest.${s.id}`), s.kind)} className="min-h-[36px] px-2.5 rounded-chip border border-line bg-white text-[12px] cursor-pointer hover:bg-brand-soft disabled:opacity-50">{t(`suggest.${s.id}`)}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex gap-2">
            <label className="flex-1 min-w-0 flex">
              <span className="sr-only-abs">{t('inputLabel')}</span><span className="sr-only-abs" aria-hidden="true">➤</span>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t('inputPlaceholder')} autoComplete="off" maxLength={300}
                className="flex-1 min-w-0 h-[46px] px-3.5 rounded-field border border-line bg-white text-[14px]" />
            </label>
            <button type="submit" aria-disabled={!draft.trim() || typing} aria-label={t('send')} className="w-[46px] h-[46px] min-w-[46px] rounded-field border-0 bg-brand text-white text-[16px] cursor-pointer aria-disabled:opacity-50 hover:bg-brand-dark"><span className="inline-block rtl-flip" aria-hidden="true">➤</span></button>
          </form>
          <p className="m-0 text-[11px] text-muted text-center">{t('disclaimer')}</p>
          <button type="button" onClick={() => refuse(true)} className="self-center min-h-[36px] text-[12px] font-semibold text-th underline bg-transparent border-0 cursor-pointer">{t('refuse')}</button>
        </div>
      )}>
      {st.refused ? (
        <div className="p-4 flex flex-col gap-3">
          <div role="status" className="rounded-field bg-slate-soft text-th px-4 py-3 text-[13px]"><strong className="block text-ink">{t('refusedTitle')}</strong>{t('refusedBody')}</div>
          <Button variant="secondary" onClick={() => refuse(false)}>{t('reenable')}</Button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-4 py-3.5" aria-live="polite" aria-label={t('conversation')} role="log">
          <div className="text-center text-[11px] text-muted">{t('day')}</div>
          {messages.map((m) => (m.from === 'user' ? (
            <div key={m.id} className="self-end max-w-[80%] rounded-[18px_18px_6px_18px] bg-brand text-white text-[14px] px-3.5 py-2.5 rtl:rounded-[18px_18px_18px_6px]">{m.text!.startsWith('seed.') ? t(m.text!) : m.text}</div>
          ) : (
            <div key={m.id} className="flex gap-2 max-w-[94%]">
              <span className="w-8 h-8 rounded-full bg-brand-soft flex-none flex items-center justify-center overflow-hidden"><Mascot size={30} /></span>
              <AiAnswer className={cx('!rounded-[18px_18px_18px_6px] rtl:!rounded-[18px_18px_6px_18px]')}>
                <div className="flex flex-col gap-2"><AnswerBody kind={m.kind} onClose={onClose} sites={orgSites} onWarnExploitant={warn} /></div>
              </AiAnswer>
            </div>
          )))}
          {typing ? (
            <div className="flex gap-2 items-center text-[13px] text-muted"><span className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center"><Mascot size={30} /></span>{t('typing')}</div>
          ) : null}
          <div ref={end} />
        </div>
      )}
    </Drawer>
  );
}
