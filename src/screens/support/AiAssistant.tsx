'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { AiAnswer, Button, HumanButton, Modal } from '@/components/ui';

const TOPICS = [
  { k: 'missing', re: /manquant|zéro|zero|hachur|missing|مفقود/i },
  { k: 'trial', re: /essai|lecture seule|15 jours|trial|read-only|تجريب/i },
  { k: 'action', re: /agir|à ma place|action|creat|créer|act on|تنفيذ/i },
  { k: 'invite', re: /invit|e-mail|email|دعوة/i },
];

/** Support assistant: every answer is wrapped in <AiAnswer>; it explains and links, it never acts. */
export default function AiAssistant({ open, onClose, onHuman, ticketsHref }: { open: boolean; onClose: () => void; onHuman: () => void; ticketsHref: string }) {
  const { t } = useTranslation('support');
  const [q, setQ] = useState('');
  const [thread, setThread] = useState<{ q: string; topic: string }[]>([]);
  const ask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    const topic = TOPICS.find((x) => x.re.test(v))?.k || 'fallback';
    setThread((th) => [...th, { q: v, topic }]);
    setQ('');
  };
  const close = () => { setThread([]); setQ(''); onClose(); };
  return (
    <Modal open={open} onClose={close} title={t('ai.title')} subtitle={t('ai.sub')} footer={<Button variant="secondary" onClick={close}>{t('ai.close')}</Button>}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {['missing', 'trial', 'action'].map((k) => (
            <button key={k} type="button" onClick={() => setThread((th) => [...th, { q: t(`ai.suggest.${k}`), topic: k }])} className="min-h-[36px] px-3 rounded-pill border border-line bg-white text-[13px] font-semibold hover:bg-brand-soft">{t(`ai.suggest.${k}`)}</button>
          ))}
        </div>
        {thread.map((m, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="self-end max-w-[80%] bg-brand text-white rounded-[16px_16px_6px_16px] px-3.5 py-2.5 text-[14px] leading-5">{m.q}</div>
            <AiAnswer>
              <p className="m-0">{t(`ai.answer.${m.topic}`)}</p>
              {m.topic === 'fallback' ? <p className="mt-2 mb-0"><Link href={ticketsHref} className="font-semibold underline text-brand-dark">{t('ai.ticketsLink')}</Link></p> : null}
            </AiAnswer>
          </div>
        ))}
        <form onSubmit={ask} className="flex gap-2">
          <input className="field flex-1 min-w-0" aria-label={t('ai.ask')} placeholder={t('ai.ask')} value={q} onChange={(e) => setQ(e.target.value)} />
          <Button type="submit" disabled={!q.trim()}>{t('ai.send')}</Button>
        </form>
        <p className="m-0 text-[12px] text-muted">{t('ai.noAction')}</p>
        <HumanButton onClick={() => { close(); onHuman(); }} />
      </div>
    </Modal>
  );
}
