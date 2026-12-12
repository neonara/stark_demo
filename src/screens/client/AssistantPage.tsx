'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import type { ClientChatMessage } from '@/types/client';
import { Icon, Notice, HumanButton, notify } from '@/components/ui';
import { update } from '@/mocks/store';
import { askHuman, assistantAnswer } from '@/mocks/client';
import AssistantChat from '../_shared/phone/AssistantChat';
import { fmtDayDate, fmtDec, fmtMoney } from '../_shared/phoneFormat';
import { HOME, useClient } from './ui';

const humanCls = '!bg-white/[.92] !text-navy-2 !border-transparent !rounded-[14px] !font-bold';

/** Client — Assistant IA (P2). Every answer is an <AiAnswer>; « Parler à un humain » is always visible; no technical action. */
export default function AssistantPage() {
  const { t } = useTranslation('client');
  const { t: tc } = useTranslation('common');
  const { c, active, lng } = useClient();
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);

  const money = (v: number) => fmtMoney(v, lng);
  const fmtValues = (v: { kwh?: number; other?: string; bill?: number } = {}) => ({
    kwh: v.kwh != null ? `${fmtDec(v.kwh, lng)} kWh` : undefined,
    other: v.other,
    bill: v.bill != null ? money(v.bill) : money(active.bill.net),
    produced: `${fmtDec(active.live.produced, lng)} kWh`,
    date: fmtDayDate(active.maintenance.next.date, lng),
  });
  const body = (m: ClientChatMessage) => (m.key
    ? <Trans t={t} i18nKey={m.key} values={fmtValues(m.values)} components={{ b: <strong /> }} />
    : m.text);
  const messages = c.chat.map((m) => ({
    id: m.id, from: m.from, node: body(m),
    extra: m.link ? <Link href={`${HOME}/${m.link}`} className="block mt-2 text-[13px] font-bold">{t(`assistant.links.${m.link}`)} <span aria-hidden="true" className="rtl-flip inline-block">›</span></Link> : null,
  }));

  const send = (text: string) => {
    const id = `m${Date.now()}`;
    update('client', (s) => ({ ...s, chat: [...s.chat, { id, from: 'user', text }] }));
    setPending(true);
    timer.current = setTimeout(() => {
      const a = assistantAnswer(text);
      update('client', (s) => ({ ...s, chat: [...s.chat, { id: `${id}a`, from: 'ai', ...a }] }));
      setPending(false);
    }, 600);
  };
  const human = () => { askHuman(active.id); notify.success(tc('ai.humanDone')); };

  return (
    <>
      <header className="-mx-4 -mt-[22px] px-4 pt-[18px] pb-3.5 flex items-center gap-3 bg-navy/[.55] border-b border-white/[.12]">
        <Link href={HOME} aria-label={t('assistant.back')} className="w-11 h-11 rounded-full flex items-center justify-center !text-white">
          <Icon name="chevron" size={22} className="rotate-180 rtl:rotate-0" />
        </Link>
        <span className="w-11 h-11 rounded-full bg-white overflow-hidden flex-none flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/assistant-mascot.svg" alt="" className="w-10 mt-1.5" />
        </span>
        <span className="flex-1 leading-[1.3]">
          <span className="block font-extrabold">{t('assistant.name')}</span>
          <span className="text-[11px] text-white/70">{t('assistant.sub')}</span>
        </span>
      </header>

      <HumanButton tone="dark" onClick={human} className={humanCls} />

      {c.aiEnabled ? (
        <AssistantChat fixed tone="dark" messages={messages} pending={pending} onSend={send}
          dayLabel={t('assistant.today', { time: '15:02' })} suggestions={[t('assistant.suggest1'), t('assistant.suggest2')]}
          labels={{ question: t('assistant.question'), placeholder: t('assistant.placeholder'), send: t('assistant.send'), typing: t('assistant.typing'), log: t('assistant.log'), suggestions: t('assistant.suggestions') }} />
      ) : (
        <Notice tone="info" className="!bg-white/10 !text-white" action={<Link href={`${HOME}/compte`} className="font-bold">{t('assistant.offLink')}</Link>}>{t('assistant.off')}</Notice>
      )}
    </>
  );
}
