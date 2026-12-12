'use client';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, DataTable, EmptyState, ExportMenu, FilterSelect, SearchInput } from '@/components/ui';
import { ACCESS_ADMIN, ACCESS_EXPLOITANT, ACCESS_KPIS_SA, ACCESS_SA, fmtLocal, inPeriod } from '@/mocks/logs';
import { PageHead, Pill, TopTile } from './parts';
import type { AccessEntry, AccessResult } from '@/types/logs';
import type { RoleId } from '@/types/roles';
import type { ColumnDef } from '@tanstack/react-table';
import type { CsvData } from '@/lib/csv';

const RESULT_TONE: Record<AccessResult, string> = { success: 'ok', failed: 'danger', blocked: 'warn', refused: 'danger' };
const ALL = 'all';

/**
 * Historique d’accès — ONE component for « super-admin », « admin » and « exploitant » (prop `role`).
 *   super-admin : every login attempt of the platform (organisation + location columns, KPI tiles)
 *   admin       : the users of his organisation (90 days) · exploitant : his team (technicians + installers)
 * Sortable / paginated / filterable table, real CSV, Excel/PDF = « prepared by the server » toast.
 */
export default function AccessHistory({ role }: { role: RoleId }) {
  const { t } = useTranslation('logs');
  const { t: tc } = useTranslation();
  const sa = role === 'super-admin';
  const rows = sa ? ACCESS_SA : role === 'admin' ? ACCESS_ADMIN : ACCESS_EXPLOITANT;
  const refTs = useMemo(() => rows.reduce((m, r) => (r.ts > m ? r.ts : m), '0'), [rows]);

  const [q, setQ] = useState('');
  const [period, setPeriod] = useState(sa ? 'h24' : 'd7');
  const [org, setOrg] = useState(ALL);
  const [user, setUser] = useState(ALL);
  const [roleF, setRoleF] = useState(ALL);
  const [result, setResult] = useState(ALL);

  const userName = (r: AccessEntry) => r.name || (sa ? t('common.unknownLower') : t('common.unknown'));
  const roleKey = (x: RoleId) => (x === 'super-admin' ? 'superAdmin' : x);
  const roleLabel = (r: AccessEntry) => (r.role ? tc(`roles.${roleKey(r.role)}`) : null);
  const device = (r: AccessEntry) => r.dev.map((d) => (d === '@app' ? t('access.app') : d)).join(' · ');

  const filtered = useMemo(() => rows.filter((r) => inPeriod(r.ts, period, refTs)
    && (org === ALL || r.org === org)
    && (user === ALL || r.email === user)
    && (roleF === ALL || r.role === roleF)
    && (result === ALL || r.result === result)), [rows, period, refTs, org, user, roleF, result]);
  const dirty = q || org !== ALL || user !== ALL || roleF !== ALL || result !== ALL;
  const reset = () => { setQ(''); setOrg(ALL); setUser(ALL); setRoleF(ALL); setResult(ALL); };

  const resultPill = (r: AccessEntry) => (
    <>
      <Pill tone={RESULT_TONE[r.result]} dot>{t(`access.result.${r.result}`)}</Pill>
      {r.repeated ? <> <span className="text-[11px] font-bold text-warn-ink">{t('access.repeated')}</span></> : null}
    </>
  );
  const userCell = (r: AccessEntry) => (
    <><strong>{userName(r)}</strong><br /><span className="text-muted-design text-[12px]">{r.email}</span></>
  );

  const columns = useMemo(() => {
    const at: ColumnDef<AccessEntry, unknown> = { id: 'at', header: t('access.col.at'), accessorFn: (r) => r.ts, cell: ({ row }) => fmtLocal(row.original.ts) };
    const usr: ColumnDef<AccessEntry, unknown> = { id: 'user', header: t('access.col.user'), accessorFn: (r) => `${r.name || ''} ${r.email}`, cell: ({ row }) => userCell(row.original) };
    const rol: ColumnDef<AccessEntry, unknown> = { id: 'role', header: t('access.col.role'), accessorFn: (r) => r.role || '', cell: ({ row }) => roleLabel(row.original) || '—' };
    const orgC: ColumnDef<AccessEntry, unknown> = { id: 'org', header: t('access.col.org'), accessorFn: (r) => r.org };
    const res: ColumnDef<AccessEntry, unknown> = { id: 'result', header: t('access.col.result'), accessorFn: (r) => r.result, cell: ({ row }) => resultPill(row.original) };
    const ip: ColumnDef<AccessEntry, unknown> = { id: 'ip', header: t('access.col.ip'), accessorFn: (r) => r.ip, cell: ({ row }) => <bdi dir="ltr">{row.original.ip}</bdi> };
    const dev: ColumnDef<AccessEntry, unknown> = { id: 'dev', header: t('access.col.device'), accessorFn: (r) => device(r), cell: ({ row }) => device(row.original) };
    const loc: ColumnDef<AccessEntry, unknown> = { id: 'loc', header: t('access.col.location'), accessorFn: (r) => r.loc };
    return sa ? [at, usr, rol, res, ip, dev, loc] : [at, usr, rol, dev, ip, res];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, tc, sa]);

  const getCsv = (): CsvData<AccessEntry> => ({
    columns: [
      { label: t('access.col.at'), value: (r) => fmtLocal(r.ts) }, { label: t('access.col.user'), value: userName }, { label: 'E-mail', value: (r) => r.email },
      { label: t('access.col.role'), value: (r) => roleLabel(r) },
      { label: t('access.col.result'), value: (r) => t(`access.result.${r.result}`) }, { label: t('access.col.ip'), value: (r) => r.ip },
      { label: t('access.col.device'), value: device }, ...(sa ? [{ label: t('access.col.location'), value: (r: AccessEntry) => r.loc }] : []),
    ],
    rows: filtered,
  });

  // filter options built from the rows of the scope
  const uniq = (get: (r: AccessEntry) => unknown) => [...new Map(rows.map((r) => [get(r), r])).values()];
  const periodOpts = (sa ? ['h24', 'd7', 'd30', 'd90'] : ['d7', 'd30', 'd90']).map((p) => ({ value: p, label: sa ? t(`common.period.${p}`) : t(`common.last.${p}`) }));
  const periodLabel = periodOpts.find((o) => o.value === period)?.label;
  const userOpts = [{ value: ALL, label: t('common.allValue') }, ...uniq((r) => r.email).map((r) => ({ value: r.email, label: userName(r) }))];
  const roleOpts = [{ value: ALL, label: t('common.allValue') }, ...[...new Set(rows.map((r) => r.role).filter((x): x is RoleId => Boolean(x)))].map((r) => ({ value: r, label: tc(`roles.${roleKey(r)}`) }))];
  const resultOpts = [{ value: ALL, label: t('common.allValue') }, ...['success', 'failed', 'blocked', 'refused'].filter((x) => rows.some((r) => r.result === x)).map((x) => ({ value: x, label: t(`access.result.${x}`) }))];

  const kpis = sa ? [
    { color: '#168760', label: t('access.kpi.ok'), value: ACCESS_KPIS_SA.ok, sub: t('access.kpi.okSub') },
    { color: '#d78a24', label: t('access.kpi.failed'), value: ACCESS_KPIS_SA.failed, sub: t('access.kpi.failedSub') },
    { color: '#c3454e', label: t('access.kpi.blocked'), value: ACCESS_KPIS_SA.blocked, sub: t('access.kpi.blockedSub') },
  ] : [];

  return (
    <>
      <PageHead
        title={tc(`nav.${role}.access`)} tag={sa ? 'P1' : undefined}
        sub={sa ? t('access.subSa') : role === 'admin' ? t('access.subAdmin') : t('access.subExploitant')}
        actions={<ExportMenu filename={t('access.csvName')} formats={['xlsx', 'csv']} getCsv={getCsv} entity={tc(`nav.${role}.access`)} excelHint={t('common.excelHint')} />}
      />
      {sa ? (
        <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
          {kpis.map((k) => <TopTile key={k.label} {...k} />)}
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} label={sa ? t('access.searchSa') : t('access.searchTeam')} placeholder={sa ? t('access.searchSa') : t('access.searchTeam')} className="!h-11 !flex-[1_1_260px]" />
        {sa ? <FilterSelect label={`${t('common.periodLabel')}`} showValue value={period} onChange={setPeriod} options={periodOpts} allValue="__none" />
          : <FilterSelect label={periodLabel!} value={period} allValue={period} onChange={setPeriod} options={periodOpts} />}
        {sa ? null : <FilterSelect label={t('common.userLabel')} value={user} onChange={setUser} options={userOpts} allValue={ALL} />}
        <FilterSelect label={t('common.roleLabel')} value={roleF} onChange={setRoleF} options={roleOpts} allValue={ALL} />
        <FilterSelect label={t('common.resultLabel')} value={result} onChange={setResult} options={resultOpts} allValue={ALL} />
      </div>
      <DataTable
        columns={columns} data={filtered} pageSize={sa ? 50 : 10} globalFilter={q} initialSort={{ id: 'at', desc: true }} getRowId={(r) => r.id}
        caption={tc(`nav.${role}.access`)}
        footerExtra={<span className="text-muted-design">{sa ? t('access.footerSa', { per: 50 }) : t('access.footerTeam')}</span>}
        empty={<EmptyState icon="search" title={t('common.emptyTitle')} action={dirty ? <Button variant="secondary" size="sm" onClick={reset}>{t('common.resetFilters')}</Button> : null}>{t('common.emptyHint')}</EmptyState>}
      />
    </>
  );
}
