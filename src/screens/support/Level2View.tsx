'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, DropMenu, EmptyState, notify, cx } from '@/components/ui';
import { Title, PillTabs, StatTile } from '../_shared/opsui';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { replyL2, setL2Status } from '@/mocks/support';
import '@/mocks/support';
import type { FormEvent } from 'react';
import type { TFunction } from 'i18next';
import type { L2Message, L2Priority, L2Request, L2Status } from '@/types/support';

const PRIORITY_TONE: Record<L2Priority, string> = { high: 'warn', normal: 'muted', low: 'muted' };
const STATUS_TONE: Record<L2Status, string> = { new: 'info', inProgress: 'info', waiting: 'yellow', escalated: 'violet', resolved: 'muted' };
const FILTERS: Record<string, L2Status[] | null> = { all: null, new: ['new'], inProgress: ['inProgress', 'escalated'], waiting: ['waiting'], resolved: ['resolved'] };
const STATUSES: L2Status[] = ['new', 'inProgress', 'waiting', 'escalated', 'resolved'];

const age = (h: number, t: TFunction<'support'>) => (h < 1 ? t('l2.ageNow') : h < 24 ? t('l2.ageH', { count: h }) : t('l2.ageD', { count: Math.round(h / 24) }));

/** super-admin:support — « Support niveau 2 » : requests escalated by the organisations; reply, internal note, change status */
export default function Level2View() {
  const { t } = useTranslation('support');
  const ctx = useRoleCtx();
  const [list] = useSlice('supportL2');
  const [stats] = useSlice('supportL2Stats');
  const [filter, setFilter] = useState('all');
  const [selId, setSelId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [internal, setInternal] = useState(false);
  const [error, setError] = useState('');

  const rows = useMemo(() => list.filter((r) => !FILTERS[filter] || FILTERS[filter].includes(r.status)), [list, filter]);
  const sel = list.find((r) => r.id === selId) || rows[0] || null;
  const count = (f: string) => list.filter((r) => !FILTERS[f] || FILTERS[f].includes(r.status)).length;
  const subj = (r: L2Request) => (r.k ? t(`l2seed.${r.k}.subject`) : r.subject);
  const msg = (r: L2Request, m: L2Message) => (m.k ? t(`l2seed.${r.k}.${m.k}`) : m.text);

  const tabs = Object.keys(FILTERS).map((f) => ({ value: f, label: t(`l2.filter.${f}`), count: undefined }));
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!sel) return;
    if (!text.trim()) { setError(t('l2.replyRequired')); document.getElementById('l2-reply')?.focus(); return; }
    replyL2(sel.id, { text: text.trim(), internal, actor: ctx.user.name, role: ctx.role });
    notify.success(internal ? t('l2.noteSaved') : t('l2.replySent', { org: sel.org }));
    setText(''); setInternal(false); setError('');
  };
  const changeStatus = (st: L2Status) => {
    setL2Status(sel!.id, st, { actor: ctx.user.name, role: ctx.role });
    notify.success(t('l2.statusChanged', { id: sel!.id, status: t(`l2.status.${st}`) }));
  };

  return (
    <>
      <div className="text-[12px] text-muted -mb-3">{t('l2.crumb')}</div>
      <Title title={t('l2.title')} tag="P2" sub={t('l2.sub')} />
      <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
        <StatTile color="#3f65ae" label={t('l2.kpi.open')} value={stats.open} sub={t('l2.kpi.openSub', { count: stats.high })} />
        <StatTile color="#f6c344" label={t('l2.kpi.waiting')} value={stats.waiting} sub={t('l2.kpi.waitingSub')} />
        <StatTile color="#168760" label={t('l2.kpi.first')} value={stats.firstReply} sub={t('l2.kpi.firstSub')} />
        <StatTile color="#7f64c5" label={t('l2.kpi.resolved')} value={stats.resolved30} sub={`▲ ${stats.resolvedDelta}`} />
      </div>
      <PillTabs value={filter} onChange={(v) => { setFilter(v); setSelId(null); }} tabs={tabs} label={t('l2.filterLabel')} />

      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_620px] min-w-0">
          <Card padded={false} className="p-2">
            {rows.length === 0 ? <EmptyState icon="help" title={t('l2.empty')} /> : (
              <div className="overflow-x-auto">
                <table className="tbl">
                  <caption className="sr-only-abs">{t('l2.title')}</caption>
                  <thead><tr>{['id', 'subject', 'org', 'requester', 'category', 'priority', 'status', 'assignee', 'age'].map((c) => <th key={c} scope="col">{t(`l2.col.${c}`)}</th>)}</tr></thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} aria-current={sel?.id === r.id ? 'true' : undefined} onClick={() => setSelId(r.id)} className={cx('cursor-pointer', sel?.id === r.id && '!bg-brand-soft/70')}>
                        <td>
                          <button type="button" onClick={(e) => { e.stopPropagation(); setSelId(r.id); }} className={cx('bg-transparent border-0 p-0 cursor-pointer font-[inherit] text-ink', sel?.id === r.id && 'font-bold')}>{r.id}</button>
                        </td>
                        <td>{subj(r)}</td>
                        <td>{r.org}</td>
                        <td>{t(`l2.requester.${r.requester}`)}</td>
                        <td>{t(`l2.category.${r.category}`)}</td>
                        <td><Badge tone={PRIORITY_TONE[r.priority]} dot className="font-bold">{t(`l2.priority.${r.priority}`)}</Badge></td>
                        <td><Badge tone={STATUS_TONE[r.status]} className="font-bold">{t(`l2.status.${r.status}`)}</Badge></td>
                        <td>{r.assignee || '—'}</td>
                        <td><bdi>{age(r.ageH, t)}</bdi></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <div className="flex-[2_1_420px] min-w-0">
          {sel ? (
            <Card as="section" aria-labelledby="l2-detail" className="!p-[22px]">
              <div className="flex flex-wrap justify-between items-center gap-2.5 mb-3">
                <h2 id="l2-detail" className="m-0 text-[17px] font-bold">{sel.id} · {subj(sel)}</h2>
                <Badge tone={STATUS_TONE[sel.status]} className="font-bold">{t(`l2.status.${sel.status}`)}</Badge>
              </div>
              <div className="flex flex-col gap-2.5 text-[13px]">
                {sel.messages.map((m, i) => (
                  <div key={i} className={cx('rounded-[14px] p-3', m.from === 'org' ? 'bg-white' : m.from === 'note' ? 'bg-violet-soft' : 'bg-brand-soft')}>
                    <strong>{m.from === 'org' ? `${m.who || t('l2.member')} · ${t(`l2.requester.${m.role || sel.requester}`)}` : m.from === 'note' ? t('l2.internalNote') : `${m.who} · STARK`}</strong>{' '}
                    <span className="text-muted">· {m.from === 'note' ? `${m.who} · ${m.at}` : m.at}</span>
                    <p className="mt-1.5 mb-0">{msg(sel, m)}</p>
                    {m.attachment ? <span className="inline-block mt-1.5 text-[12px] text-brand-dark">{t('l2.attachment', { name: m.attachment })}</span> : null}
                  </div>
                ))}
              </div>
              <form onSubmit={submit} noValidate>
                <label htmlFor="l2-reply" className="flex flex-col gap-1.5 text-[13px] font-semibold mt-3">{t('l2.reply')}
                  <textarea id="l2-reply" rows={3} value={text} onChange={(e) => { setText(e.target.value); setError(''); }} aria-invalid={error ? true : undefined} aria-describedby={error ? 'l2-reply-err' : undefined} className="field font-normal !h-auto py-2.5" />
                </label>
                {error ? <div id="l2-reply-err" role="alert" className="text-[12px] font-semibold text-danger mt-1.5">{error}</div> : null}
                <div className="flex flex-wrap justify-between gap-2 mt-2.5 items-center">
                  <label className="flex gap-2 items-center text-[13px] min-h-[44px] cursor-pointer"><input type="checkbox" className="w-[18px] h-[18px]" checked={internal} onChange={(e) => setInternal(e.target.checked)} /> {t('l2.internal')}</label>
                  <div className="flex gap-2">
                    <DropMenu label={t('l2.changeStatus')} triggerClassName="btn btn-secondary !h-11" trigger={<>{t('l2.changeStatus')} <span aria-hidden="true" className="text-muted">▾</span></>}
                      items={STATUSES.map((st) => ({ label: t(`l2.status.${st}`), disabled: st === sel.status, onClick: () => changeStatus(st) }))} />
                    <Button type="submit" className="!h-11 !px-[18px] !font-bold">{internal ? t('l2.addNote') : t('l2.send')}</Button>
                  </div>
                </div>
              </form>
              <div className="mt-3.5 pt-3 border-t border-line text-[12px] text-th">{t('l2.context')} : {Object.values(sel.context).filter(Boolean).join(' · ')}</div>
            </Card>
          ) : null}
        </div>
      </div>
    </>
  );
}
