'use client';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { SupportMessage } from '@/types/support';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@/components/ui';
import { cx } from '@/components/ui/cx';

/** « Parler à un humain » — live chat with a STARK adviser (mock: the adviser joins, then answers). */
export default function HumanChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation('support');
  const [phase, setPhase] = useState('connecting'); // connecting | live
  const [msgs, setMsgs] = useState<Pick<SupportMessage, 'from' | 'text'>[]>([]);
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    if (!open) return undefined;
    setPhase('connecting'); setMsgs([]); setText('');
    const id = setTimeout(() => { setPhase('live'); setMsgs([{ from: 'stark', text: t('chat.hello') }]); }, 900);
    timers.current = [id];
    return () => timers.current.forEach(clearTimeout);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { end.current?.scrollIntoView?.({ block: 'nearest' }); }, [msgs]);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = text.trim();
    if (!v || phase !== 'live') return;
    setMsgs((m) => [...m, { from: 'me', text: v }]);
    setText('');
    timers.current.push(setTimeout(() => setMsgs((m) => [...m, { from: 'stark', text: t('chat.reply') }]), 1100));
  };
  return (
    <Modal open={open} onClose={onClose} title={t('chat.title')} subtitle={t('chat.sub')} footer={<Button variant="secondary" onClick={onClose}>{t('chat.end')}</Button>}>
      <div className="flex flex-col gap-3">
        <div role="status" className="text-[12px] text-ok flex items-center gap-1.5"><span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#2fb985]" />{phase === 'connecting' ? t('chat.connecting') : t('chat.joined')}</div>
        <div className="flex flex-col gap-2.5 min-h-[160px] max-h-[300px] overflow-y-auto" aria-live="polite">
          {msgs.map((m, i) => (m.from === 'me'
            ? <div key={i} className="self-end max-w-[80%] bg-brand text-white rounded-[16px_16px_6px_16px] px-3.5 py-2.5 text-[14px] leading-5">{m.text}</div>
            : (
              <div key={i} className="flex gap-2.5 items-end max-w-[88%]">
                <span aria-hidden="true" className="w-[34px] h-[34px] rounded-full bg-navy-2 text-white text-[12px] font-bold flex items-center justify-center flex-none">SK</span>
                <div className={cx('bg-white/95 border border-line rounded-[16px_16px_16px_6px] px-3.5 py-2.5 text-[14px] leading-5')}>
                  <div className="text-[12px] font-bold text-brand-dark mb-0.5">{t('chat.adviser')}</div>{m.text}
                </div>
              </div>
            )))}
          <div ref={end} />
        </div>
        <form onSubmit={send} className="flex gap-2">
          <input className="field flex-1 min-w-0" aria-label={t('chat.write')} placeholder={t('chat.write')} value={text} onChange={(e) => setText(e.target.value)} disabled={phase !== 'live'} />
          <Button type="submit" disabled={phase !== 'live' || !text.trim()}>{t('chat.send')}</Button>
        </form>
      </div>
    </Modal>
  );
}
