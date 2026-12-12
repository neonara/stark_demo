'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, DataTable, Drawer, EmptyState, ExportMenu, FilterSelect, PageHeader, SearchInput, Skeleton } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import { nameOf } from '@/mocks/tickets';
import type { RoleId } from '@/types/roles';
import type { Ticket } from '@/types/tickets';
import type { ColumnDef } from '@tanstack/react-table';
import type { CsvData } from '@/lib/csv';
import type { ChipTab } from './parts';
import { ChipTabs, FLAT_TABLE, SevBadge, StatusPill, TopKpi } from './parts';
import { CreateTicketModal } from './TicketModals';
import TicketPanel from './TicketPanel';
import { L, SEV_RANK, SEVERITIES, hoursBetween, isOpen, fmtDM, fmtDMHM, minutesSince, useAge, useDuration, useLng, useScopedTickets } from './common';

/** rows with every displayed text already resolved (so the table search sees what the user sees) */
function useRows(tickets: Ticket[]) {
  const { t } = useTranslation('tickets');
  const [sites] = useSlice('sites');
  return useMemo(() => tickets.map((tk) => ({
    ...tk,
    siteName: sites.find((s) => s.id === tk.siteId)?.name ?? '',
    titleText: L(t, tk.title),
    kindText: t(`kind.${tk.kind}`),
    kindExText: t(`kindEx.${tk.kind}`),
    assigneeName: tk.assignee ? nameOf(tk.assignee) : null,
    sevRank: SEV_RANK[tk.severity],
  })), [tickets, sites, t]);
}

type TicketRow = ReturnType<typeof useRows>[number];
type OfficeTab = 'open' | 'unassigned' | 'inProgress' | 'resolved' | 'all';
type ExTab = 'toAssign' | 'assigned' | 'inProgress' | 'waiting' | 'resolved';

type TicketsPageProps = { role: RoleId };
export default function TicketsPage({ role }: TicketsPageProps) {
  const [etat] = useQueryParam('etat');
  if (etat === 'chargement') return <div className="flex flex-col gap-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-40" /><Skeleton className="h-72" /></div>;
  return role === 'exploitant' ? <ExploitantTickets /> : <OfficeTickets role={role} />;
}

/* ───────────────────────── admin client + installateur ───────────────────────── */
function OfficeTickets({ role }: TicketsPageProps) {
  const { t } = useTranslation('tickets');
  const lng = useLng();
  const age = useAge();
  const dur = useDuration();
  const ctx = useRoleCtx();
  const tickets = useScopedTickets();
  const rows = useRows(tickets);
  const [people] = useSlice('people');
  const [tab, setTab] = useState<OfficeTab>('open');
  const [q, setQ] = useState('');
  const [site, setSite] = useState('all');
  const [sev, setSev] = useState('all');
  const [exp, setExp] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const open = rows.filter(isOpen);
  const unassigned = rows.filter((r) => r.status === 'new');
  const inProgress = rows.filter((r) => r.status === 'in_progress');
  const resolved = rows.filter((r) => r.status === 'closed' && minutesSince(r.closedAt!) <= 30 * 1440);
  const inField = rows.filter((r) => r.status === 'in_progress' || r.status === 'planned');
  const oldest = unassigned.reduce((m, r) => Math.max(m, minutesSince(r.openedAt)), 0);
  const avgH = resolved.length ? resolved.reduce((s, r) => s + hoursBetween(r.openedAt, r.closedAt!), 0) / resolved.length : null;

  const exploitants = useMemo(() => {
    const ids = [...new Set<string>(ctx.perimeter.map((s) => s.exploitantId).filter(Boolean))];
    return ids.map((id) => ({ value: id, label: people.find((p) => p.id === id)?.name || id }));
  }, [ctx.perimeter, people]);
  const siteOpts = [{ value: 'all', label: t('filter.allSites') }, ...ctx.perimeter.map((s) => ({ value: s.id, label: s.name }))];
  const sevOpts = [{ value: 'all', label: t('filter.allSeverities') }, ...SEVERITIES.map((s) => ({ value: s, label: t(`severity.${s}`) }))];
  const expOpts = [{ value: 'all', label: t('filter.allExploitants') }, ...exploitants];

  const byTab = { open, unassigned, inProgress, resolved, all: rows }[tab];
  const data = byTab.filter((r) => (site === 'all' || r.siteId === site) && (sev === 'all' || r.severity === sev)
    && (exp === 'all' || ctx.perimeter.find((s) => s.id === r.siteId)?.exploitantId === exp));

  const columns = useMemo((): ColumnDef<TicketRow, unknown>[] => [
    { id: 'severity', header: t('col.severity'), accessorFn: (r) => r.sevRank, cell: ({ row }) => <SevBadge severity={row.original.severity} /> },
    { id: 'ticket', header: t('col.ticket'), accessorFn: (r) => r.titleText, cell: ({ row: { original: r } }) => (
      <><div className="font-bold">{r.titleText}{role === 'installateur' && r.warranty ? ` ${t('warranty')}` : ''}</div><div className="text-[12px] text-muted">{r.ref} · {r.kindText}</div></>) },
    { id: 'site', header: t('col.site'), accessorFn: (r) => r.siteName },
    { id: 'opened', header: t('col.opened'), accessorFn: (r) => r.openedAt, cell: ({ row: { original: r } }) => (
      <>{fmtDMHM(r.openedAt, lng)}{r.status === 'new' ? <><br /><span className="text-danger text-[12px]">{t('ago', { age: age(minutesSince(r.openedAt)) })}</span></> : null}</>) },
    { id: 'status', header: t('col.status'), accessorFn: (r) => r.status, cell: ({ row }) => <StatusPill status={row.original.status} /> },
    { id: 'assignee', header: t('col.assignee'), accessorFn: (r) => r.assigneeName ?? '', cell: ({ row: { original: r } }) => (
      r.assigneeName ? <>{r.assigneeName}{r.status === 'planned' && r.plannedFor ? ` · ${fmtDM(r.plannedFor, lng)}` : ''}</> : '—') },
    { id: 'open', header: '', enableSorting: false, cell: ({ row: { original: r } }) => (
      <button type="button" onClick={() => setOpenId(r.id)} className="font-bold text-[13px] text-brand underline-offset-2 hover:underline min-h-[24px]">{t('openLink')}</button>) },
  ], [t, lng, age, role]);

  const tabs: ChipTab<OfficeTab>[] = [
    { value: 'open', label: t('tab.open'), count: open.length },
    { value: 'unassigned', label: t('tab.unassigned'), count: unassigned.length },
    { value: 'inProgress', label: t('tab.inProgress'), count: inProgress.length },
    { value: 'resolved', label: t('tab.resolved'), count: resolved.length },
    { value: 'all', label: t('tab.all') },
  ];
  const csv = (): CsvData<TicketRow> => ({
    columns: [
      { label: t('col.ticket'), key: 'ref' }, { label: t('col.severity'), value: (r) => t(`severity.${r.severity}`) }, { label: t('csv.title'), key: 'titleText' }, { label: t('col.site'), key: 'siteName' },
      { label: t('col.opened'), value: (r) => fmtDMHM(r.openedAt, lng) }, { label: t('col.status'), value: (r) => t(`status.${r.status}`) }, { label: t('col.assignee'), value: (r) => r.assigneeName },
    ],
    rows: data,
  });
  const current = rows.find((r) => r.id === openId);

  return (
    <>
      <PageHeader title={t('title')} tag="P2" sub={t(role === 'installateur' ? 'sub.installateur' : 'sub.admin')}
        actions={<>
          <ExportMenu filename="tickets" entity="Tickets" formats={['xlsx', 'csv']} getCsv={csv} excelHint={t('excelHint')} />
          <Button write onClick={() => setCreating(true)}>{t('reportBtn')}</Button>
        </>} />
      <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
        <TopKpi color="#c3454e" label={t('kpi.open')} value={open.length} sub={t('kpi.openSub', { count: open.filter((r) => r.severity === 'critical').length })} />
        <TopKpi color="#f6c344" label={t('kpi.unassigned')} value={unassigned.length} sub={unassigned.length ? t('kpi.since', { age: age(oldest) }) : t('kpi.none')} />
        <TopKpi color="#3f65ae" label={t('kpi.inField')} value={inField.length} sub={t('kpi.inFieldSub')} />
        <TopKpi color="#168760" label={t('kpi.resolved')} value={resolved.length} sub={avgH == null ? '—' : t('kpi.avg', { duration: dur(avgH) })} />
      </div>
      <ChipTabs tabs={tabs} value={tab} onChange={setTab} label={t('tabsLabel')} />
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} placeholder={t('search')} className="!flex-[1_1_260px]" />
        <FilterSelect label={t('filter.site')} value={site} onChange={setSite} options={siteOpts} />
        <FilterSelect label={t('filter.severity')} value={sev} onChange={setSev} options={sevOpts} />
        <FilterSelect label={t('filter.exploitant')} value={exp} onChange={setExp} options={expOpts} />
      </div>
      <Card padded={false} className="p-3">
        <DataTable className={FLAT_TABLE} columns={columns} data={data} globalFilter={q} caption={t('title')} getRowId={(r) => r.id} initialSort={{ id: 'severity', desc: false }}
          empty={<EmptyState icon="ticket" title={t('empty.title')}>{t('empty.hint')}</EmptyState>} />
        <p className="m-0 px-1 pt-1 text-[12px] text-muted">{t('aiRule')}</p>
      </Card>
      <Drawer open={!!current} onClose={() => setOpenId(null)} title={t('detail.drawerTitle')} subtitle={current?.ref} width={480}>
        {current ? <div className="p-6"><TicketPanel ticket={current} role={role} onClosed={() => {}} /></div> : null}
      </Drawer>
      <CreateTicketModal open={creating} onClose={() => setCreating(false)} sites={ctx.perimeter} role={role} onCreated={(tk) => { setTab('open'); setQ(''); setOpenId(tk.id); }} />
    </>
  );
}

/* ───────────────────────── exploitant : list + assignment panel ───────────────────────── */
function ExploitantTickets() {
  const { t } = useTranslation('tickets');
  const age = useAge();
  const ctx = useRoleCtx();
  const tickets = useScopedTickets();
  const rows = useRows(tickets);
  // no card selected = every open ticket (the design list shows them all); a card filters, a second click clears
  const [tab, setTab] = useState<ExTab | null>(null);
  const [selId, setSelId] = useState('tk-1042');
  const [creating, setCreating] = useState(false);

  const groups = {
    toAssign: rows.filter((r) => r.status === 'new'),
    assigned: rows.filter((r) => r.status === 'assigned' || r.status === 'planned'),
    inProgress: rows.filter((r) => r.status === 'in_progress'),
    waiting: rows.filter((r) => r.status === 'waiting'),
    resolved: rows.filter((r) => r.status === 'closed' && minutesSince(r.closedAt!) <= 7 * 1440),
  };
  const tabs = (['toAssign', 'assigned', 'inProgress', 'waiting', 'resolved'] satisfies ExTab[]).map((k) => ({ value: k, label: t(`tabEx.${k}`), count: groups[k].length }));
  const data = tab ? groups[tab] : [...groups.toAssign, ...groups.assigned, ...groups.inProgress, ...groups.waiting];
  const sel = rows.find((r) => r.id === selId) || data[0] || null;

  const columns = useMemo((): ColumnDef<TicketRow, unknown>[] => [
    { id: 'severity', header: t('col.severity'), accessorFn: (r) => r.sevRank, cell: ({ row }) => <SevBadge severity={row.original.severity} /> },
    { id: 'ticket', header: t('col.ticket'), accessorFn: (r) => r.titleText, cell: ({ row: { original: r } }) => (
      <><div className="font-bold">{r.titleText}</div><div className="text-[12px] text-muted">{r.ref} · {r.kindExText}</div></>) },
    { id: 'site', header: t('col.site'), accessorFn: (r) => r.siteName },
    { id: 'age', header: t('col.age'), accessorFn: (r) => -minutesSince(r.openedAt), cell: ({ row: { original: r } }) => age(minutesSince(r.openedAt)) },
    { id: 'status', header: t('col.status'), accessorFn: (r) => r.status, cell: ({ row }) => <StatusPill status={row.original.status} view="exploitant" /> },
    { id: 'tech', header: t('col.technician'), accessorFn: (r) => r.assigneeName ?? '', cell: ({ row: { original: r } }) => (
      r.assigneeName ? r.assigneeName : r.status === 'closed' ? '—' : <span className="text-danger font-semibold">{t('toAssignLabel')}</span>) },
    { id: 'select', header: '', enableSorting: false, cell: ({ row: { original: r } }) => (
      <button type="button" onClick={() => setSelId(r.id)} aria-pressed={sel?.id === r.id} className="font-bold text-[13px] text-brand hover:underline min-h-[24px]">{t('openLink')}</button>) },
  ], [t, age, sel?.id]);

  return (
    <>
      <PageHeader title={t('title')} tag="P2" sub={t('sub.exploitant')} actions={<Button write onClick={() => setCreating(true)}>{t('openBtn')}</Button>} />
      <ChipTabs tabs={tabs} value={tab} onChange={(v) => { const next = v === tab ? null : v; setTab(next); const first = next ? groups[next][0] : null; if (first) setSelId(first.id); }} label={t('tabsLabel')} countInline={false} />
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_560px] min-w-0">
          <DataTable columns={columns} data={data} caption={t('title')} getRowId={(r) => r.id} initialSort={{ id: 'severity', desc: false }} onRowClick={(r) => setSelId(r.id)}
            empty={<EmptyState icon="ticket" title={t('empty.title')}>{t('empty.hint')}</EmptyState>} />
        </div>
        <aside aria-label={t('detail.label')} className="flex-[1_1_340px] glass px-6 py-[22px] shadow-[0_18px_55px_rgba(22,42,82,.11)]">
          {sel ? <TicketPanel key={sel.id} ticket={sel} role="exploitant" /> : <EmptyState icon="ticket" title={t('detail.none')} />}
        </aside>
      </div>
      <CreateTicketModal open={creating} onClose={() => setCreating(false)} sites={ctx.perimeter} role="exploitant" onCreated={(tk) => { setTab(null); setSelId(tk.id); }} />
    </>
  );
}
