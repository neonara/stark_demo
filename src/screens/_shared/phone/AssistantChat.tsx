'use client';
// Chat UI of the AI assistant (Client page + Technicien sheet). Every AI answer is wrapped in <AiAnswer>
// (« Généré par IA » + « À vérifier avant toute décision »); the AI performs NO technical action.
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AiAnswer } from '@/components/ui';
import { cx } from '@/components/ui/cx';

/**
 * messages: [{ id, from: 'user'|'ai', node, extra? }]   (node = already translated content)
 * suggestions: string[]   ·   onSend(text)   ·   pending: shows « L'assistant écrit… »
 * fixed: composer pinned above the phone tabs (full page) · otherwise inline (sheet)
 */
/** One chat bubble; `node` is already translated content, `extra` is appended under an AI answer. */
export type AssistantChatMessage = { id: string; from: 'user' | 'ai'; node: ReactNode; extra?: ReactNode };
/** Optional overrides of the default (« phone » namespace) texts. */
export type AssistantChatLabels = { question?: string; placeholder?: string; send?: string; typing?: string; log?: string; suggestions?: string };
type AssistantChatProps = {
  messages: AssistantChatMessage[];
  suggestions?: string[];
  onSend: (text: string) => void;
  pending?: boolean;
  tone?: 'dark' | 'light';
  fixed?: boolean;
  dayLabel?: ReactNode;
  labels?: AssistantChatLabels;
};
export default function AssistantChat({ messages, suggestions = [], onSend, pending = false, tone = 'dark', fixed = false, dayLabel, labels }: AssistantChatProps) {
  const { t } = useTranslation('phone');
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const dark = tone === 'dark';

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    end.current?.scrollIntoView?.({ block: 'end', behavior: 'smooth' });
  }, [messages.length, pending]);

  const send = (v?: string) => {
    const q = (v ?? text).trim();
    if (!q || pending) return;
    onSend(q);
    setText('');
  };

  const composer = (
    <div className={cx('flex flex-col gap-2.5', fixed ? 'px-4 pt-3 pb-4 bg-navy/70 border-t border-white/[.12] backdrop-blur-[18px]' : 'pt-3')}>
      {suggestions.length ? (
        <div className="flex gap-2 overflow-x-auto" role="group" aria-label={labels?.suggestions || t('suggestions')}>
          {suggestions.map((s) => (
            <button key={s} type="button" onClick={() => send(s)} disabled={pending}
              className={cx('flex-none text-[12px] px-3 py-2 min-h-[44px] rounded-[14px] border disabled:opacity-50', dark ? 'border-white/25 text-white' : 'border-line text-ink bg-white')}>{s}</button>
          ))}
        </div>
      ) : null}
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
        <label className="flex-1 min-w-0 flex gap-2">
          <span className="sr-only">{labels?.question || t('question')}</span>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={labels?.placeholder || t('placeholder')} autoComplete="off"
            className="flex-1 min-w-0 h-12 rounded-2xl border-0 bg-white/95 px-4 text-[15px] text-ink placeholder:text-[#5f6d88]" />
          <button type="submit" aria-label={labels?.send || t('send')} disabled={pending}
            className="w-12 h-12 rounded-2xl bg-sun text-navy-2 text-[18px] font-extrabold flex-none disabled:opacity-60"><span className="rtl-flip inline-block" aria-hidden="true">➤</span></button>
        </label>
      </form>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-3" role="log" aria-live="polite" aria-label={labels?.log || t('log')}>
        {dayLabel ? <div className={cx('self-center text-[11px]', dark ? 'text-white/60' : 'text-muted')}>{dayLabel}</div> : null}
        {messages.map((m) => m.from === 'user' ? (
          <div key={m.id} className="self-end max-w-[78%] bg-brand text-white rounded-[20px] rounded-ee-[6px] px-3.5 py-3 text-[14px] leading-5">{m.node}</div>
        ) : (
          <AiAnswer key={m.id} tone={tone} className={cx('self-start max-w-[86%] !rounded-[20px] !rounded-es-[6px] !p-3.5', dark && '!border-white/[.18]')}>
            {m.node}
            {m.extra}
          </AiAnswer>
        ))}
        {pending ? <div role="status" className={cx('self-start text-[12px]', dark ? 'text-white/70' : 'text-muted')}>{labels?.typing || t('typing')}</div> : null}
        <div ref={end} />
      </div>
      {fixed ? (
        <>
          <div aria-hidden="true" className="h-[120px]" />
          <div className="fixed inset-x-0 bottom-[88px] mx-auto max-w-phone z-30">{composer}</div>
        </>
      ) : composer}
    </>
  );
}
