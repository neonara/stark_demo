'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, EmptyState, Modal, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import type { Severity, Ticket, TicketStatus } from '@/types/tickets';
import TechHead from './TechHead';
import { useTicketActions } from './actions';
import { L, SEV_RANK, minutesSince, useAge, useScopedTickets } from './common';

const SEV_STYLE: Partial<Record<Severity, { bg: string; fg: string }>> = {
  critical: { bg: '#fff0f1', fg: '#c3454e' },
  major: { bg: '#fff5e6', fg: '#a8661a' },
  minor: { bg: '#fff7dc', fg: '#7a5a00' },
};
const ACTIVE: TicketStatus[] = ['new', 'assigned', 'in_progress', 'waiting'];

/** Technician — « Alarmes et tickets » (phone, light glass) */
export default function TechAlarmsPage() {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const age = useAge();
  const ctx = useRoleCtx();
  const me = ctx.user?.id;
  const actions = useTicketActions();
  const tickets = useScopedTickets();
  const [sites] = useSlice('sites');
  const [jobs] = useSlice('jobs');
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);

  // to handle: still active, not an info ticket, sorted by severity then by age (oldest first)
  const list = useMemo(() => tickets.filter((tk) => ACTIVE.includes(tk.status) && tk.severity !== 'info')
    .sort((a, b) => SEV_RANK[a.severity] - SEV_RANK[b.severity] || minutesSince(b.openedAt) - minutesSince(a.openedAt)), [tickets]);
  const count = (s: Severity) => list.filter((tk) => tk.severity === s).length;
  const shown = filter === 'all' ? list : list.filter((tk) => tk.severity === filter);
  const siteName = (id: string) => sites.find((s) => s.id === id)?.name ?? '';
  // a new / assigned ticket of one of his sites is « affectée à vous » (sites assigned to the technician)
  const stateLabel = (tk: Ticket) => (tk.status === 'new' || tk.status === 'assigned' ? t('techStatus.mine') : t(`techStatus.${tk.status}`));
  const current = tickets.find((tk) => tk.id === openId);
  const job = current ? jobs.find((j) => j.ticketId === current.id) : null;

  const chips = [{ v: 'all', label: t('tech.all'), n: list.length }, ...(['critical', 'major', 'minor'] satisfies Severity[]).map((s) => ({ v: s, label: t(`tech.sev.${s}`), n: count(s) }))];

  return (
    <>
      <TechHead>
        <h1 className="m-0 text-[26px] font-extrabold">{t('tech.alarmsTitle')} <span className="text-[11px] text-[#c8d3ea] font-semibold">P2</span></h1>
        <div role="group" aria-label={t('tech.filter')} className="flex gap-2 overflow-x-auto text-[13px]">
          {chips.map((c) => (
            <button key={c.v} type="button" aria-pressed={filter === c.v} onClick={() => setFilter(c.v)}
              className={cx('px-3.5 py-2 rounded-pill whitespace-nowrap min-h-touch', filter === c.v ? 'bg-white text-navy-2 font-bold' : 'bg-white/[.12] text-white')}>
              {c.label} {c.n}
            </button>
          ))}
        </div>
      </TechHead>
      <div className="p-4 flex flex-col gap-2.5">
        <div className="text-[12px] text-muted">{t('tech.sorted')}</div>
        {shown.length ? shown.map((tk) => {
          const st = SEV_STYLE[tk.severity]!;
          return (
            <a key={tk.id} href="#" onClick={(e) => { e.preventDefault(); setOpenId(tk.id); }}
              className="glass !rounded-[18px] p-3.5 flex gap-3 items-start text-start !text-ink no-underline w-full min-h-touch cursor-pointer">
              <span aria-hidden="true" className="w-10 h-10 rounded-full flex-none flex items-center justify-center font-extrabold" style={{ background: st.bg, color: st.fg }}>!</span>
              <span className="flex-1 min-w-0 flex flex-col gap-[3px]">
                <span className="flex justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase" style={{ color: st.fg }}>{t(`severity.${tk.severity}`)}</span>
                  <span className="text-[11px] text-muted">{t('ago', { age: age(minutesSince(tk.openedAt)) })}</span>
                </span>
                <span className="font-bold text-[15px]">{L(t, tk.title)}</span>
                <span className="text-[12px] text-ink-2">{[siteName(tk.siteId), L(t, tk.info)].filter(Boolean).join(' · ')}</span>
                <span className="text-[11px] text-muted">{tk.ref} · {stateLabel(tk)}</span>
              </span>
            </a>
          );
        }) : <EmptyState icon="ticket" title={t('tech.empty')}>{t('tech.emptyHint')}</EmptyState>}
      </div>

      <Modal open={!!current} onClose={() => setOpenId(null)} title={current ? L(t, current.title) : ''} subtitle={current ? `${current.ref} · ${siteName(current.siteId)}` : ''}
        footer={current ? <>
          <Button variant="secondary" onClick={() => setOpenId(null)} className="min-h-touch">{tc('actions.close')}</Button>
          {current.status !== 'in_progress' && current.status !== 'closed' ? <Button write className="min-h-touch" onClick={() => { actions.take(current.id, me); notify.success(t('tech.taken', { ref: current.ref })); }}>{t('tech.take')}</Button> : null}
          {current.status === 'in_progress' ? <Button variant="secondary" write className="min-h-touch" onClick={() => { actions.hold(current.id, t('hold.reason')); notify.info(t('hold.done', { ref: current.ref })); setOpenId(null); }}>{t('hold.button')}</Button> : null}
          {job ? <Button href={`/v2/technicien/interventions/${job.id}`} className="min-h-touch">{t('tech.openJob')}</Button> : null}
        </> : null}>
        {current ? (
          <div className="flex flex-col gap-2 text-[14px]">
            <div className="flex items-center gap-2"><span className="text-[11px] font-bold uppercase" style={{ color: SEV_STYLE[current.severity]?.fg }}>{t(`severity.${current.severity}`)}</span><span className="text-[12px] text-muted">{t('ago', { age: age(minutesSince(current.openedAt)) })}</span></div>
            <div className="text-ink-2">{[L(t, current.device), L(t, current.info)].filter(Boolean).join(' · ')}</div>
            <div className="text-[12px] text-muted">{stateLabel(current)}</div>
            {current.severity === 'critical' ? <div className="text-[12px] text-danger font-semibold">{t('detail.criticalRule')}</div> : null}
          </div>
        ) : null}
      </Modal>
    </>
  );
}
