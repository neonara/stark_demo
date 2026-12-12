'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ColumnDef } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { Button, DataTable, EmptyState, ExportMenu, FilterSelect, Notice, PageHeader, SearchInput, Segmented, Skeleton, StatusBadge, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { useQueryParam } from '@/lib/query';
import { useRoleCtx } from '@/lib/session';
import { fmtNum } from '@/lib/format';
import type { CsvData } from '@/lib/csv';
import { QUALITY_COLOR, EXPLOITANTS } from '@/mocks/sites-data';
import { reactivateSite } from '@/mocks/sites';
import { useSlice } from '@/mocks/store';
import type { RowMenu } from '@/components/ui/DropMenu';
import type { RoleId } from '@/types/roles';
import { AssignModal, DisableModal, EditSiteModal } from './SiteModals';
import SitesMap from './SitesMap';
import { filterRows, phaseKey, prodOf, roleHref, rowsOf, siteHref } from './siteModel';
import type { SiteRow } from './siteModel';

/** one entry of the « ⋯ » row menu */
type RowMenuItem = Parameters<typeof RowMenu>[0]['items'][number];

/**
 * « Sites » — ONE page for admin, exploitant and installateur (the role changes the actions, never the layout).
 * ?vue=carte → map view · ?etat=vide|chargement|erreur → empty / loading / error states.
 */
type SitesPageProps = { role: RoleId };
export default function SitesPage({ role }: SitesPageProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const { lng } = useLanguage();
  const ctx = useRoleCtx();
  const router = useRouter();
  const [vue, setVue] = useQueryParam('vue', 'liste');
  const [etat] = useQueryParam('etat');
  const [q, setQ] = useState('');
  const [f, setF] = useState({ status: 'all', client: 'all', phase: 'all', exploitant: 'all' });
  const [mq] = useQueryParam('modal'); // ?modal=modifier|affecter|desactiver|creer opens that dialog on first load (Maison Korba, as in the design)
  const [modal, setModal] = useState(() => (({ modifier: 'edit', affecter: 'assign', desactiver: 'off' })[mq] ? { kind: ({ modifier: 'edit', affecter: 'assign', desactiver: 'off' })[mq], id: 'maison-korba' } : null)); // { kind, id }
  // « + Ajouter un site » is the shared « Créer un site » form (sites/nouveau); the old ?modal=creer deep link leads there
  useEffect(() => { if (mq === 'creer') router.replace(roleHref(role, 'sites/nouveau')); }, [mq, role, router]);
  const [all] = useSlice('sites');
  const perimeter = ctx.perimeter;
  const rows = useMemo(() => rowsOf(perimeter), [perimeter]);
  const shown = useMemo(() => filterRows(rows, { q, ...f }), [rows, q, f]);
  const isMap = vue === 'carte';
  const target = modal ? all.find((s) => s.id === modal.id) : null;

  const set = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  const opt = (v: string, label: string) => ({ value: v, label });
  const statusOptions = [opt('all', t('filters.all')), ...['ok', 'fault', 'offline', 'commissioning', 'disabled'].map((k) => opt(k, t(`status.${k}`)))];
  const clientOptions = [opt('all', t('filters.all')), ...[...new Set(rows.map((r) => r.client))].map((c) => opt(c, c))];
  const phaseOptions = [opt('all', t('filters.all')), ...['Monophasé', 'Triphasé'].map((p) => opt(p, t(`phase.${phaseKey(p)}`)))];
  const exploitantOptions = [opt('all', t('filters.all')), ...EXPLOITANTS.filter((e) => rows.some((r) => r.exploitantId === e.id)).map((e) => opt(e.id, e.name))];

  const rowActions = (r: SiteRow) => {
    const items: RowMenuItem[] = [
      { label: t('menu.open'), href: siteHref(role, r.id) },
      { label: t('menu.energy'), href: roleHref(role, 'energie', `?site=${r.id}`) },
      { label: t('menu.tickets'), href: roleHref(role, 'tickets', `?site=${r.id}`) },
      { label: t('menu.sources'), href: siteHref(role, r.id, '?verification=ouvert') },
      { separator: true },
      { label: t(role === 'exploitant' ? 'menu.editInfo' : 'menu.edit'), write: true, onClick: () => setModal({ kind: 'edit', id: r.id }) },
    ];
    if (role === 'admin') {
      items.push({ label: t('menu.assignExploitant'), write: true, onClick: () => setModal({ kind: 'assign', id: r.id }) }, { separator: true });
      items.push(r.status === 'disabled'
        ? { label: t('menu.reactivate'), write: true, onClick: () => { reactivateSite(ctx, r.id); notify.success(t('menu.reactivated', { name: r.name })); } }
        : { label: t('menu.disable'), danger: true, write: true, onClick: () => setModal({ kind: 'off', id: r.id }) });
    } else {
      items.push({ label: t(role === 'exploitant' ? 'menu.assignTechnician' : 'menu.requestIntervention'), write: true, onClick: () => setModal({ kind: 'assign', id: r.id }) });
    }
    return items;
  };

  const columns = useMemo((): ColumnDef<SiteRow, unknown>[] => [
    { id: 'name', header: t('list.cols.site'), accessorFn: (r) => r.name,
      cell: ({ row: { original: r } }) => (<><Link href={siteHref(role, r.id)} className="font-semibold text-ink no-underline hover:underline">{r.name}</Link><div className="text-[12px] text-muted">{r.city}</div></>) },
    { id: 'client', header: t('list.cols.client'), accessorFn: (r) => r.client },
    { id: 'kwc', header: t('list.cols.power'), accessorFn: (r) => r.kwc, cell: ({ row: { original: r } }) => <bdi>{fmtNum(r.kwc, 0, lng)} kWc</bdi> },
    { id: 'phase', header: t('list.cols.phase'), accessorFn: (r) => r.phase, cell: ({ row: { original: r } }) => t(`phase.${phaseKey(r.phase)}`) },
    { id: 'status', header: t('list.cols.status'), accessorFn: (r) => t(`status.${r.status}`),
      cell: ({ row: { original: r } }) => <StatusBadge status={r.status}>{t(`status.${r.status}`)}</StatusBadge> },
    { id: 'prod', header: t('list.cols.prod'), meta: { num: true }, accessorFn: (r) => prodOf(r),
      cell: ({ row: { original: r } }) => (prodOf(r) === null ? '—' : <bdi>{fmtNum(prodOf(r), 1, lng)} kWh</bdi>) },
    { id: 'last', header: t('list.cols.last'), accessorFn: (r) => r.last, cell: ({ row: { original: r } }) => <bdi>{r.last}</bdi> },
    { id: 'quality', header: t('list.cols.quality'), accessorFn: (r) => t(`quality.${r.quality}`),
      cell: ({ row: { original: r } }) => <span className="text-[12px] font-semibold" style={{ color: QUALITY_COLOR[r.quality] }}>{t(`quality.${r.quality}`)}</span> },
  ], [t, role, lng]);

  const getCsv = (): CsvData<SiteRow> => ({
    columns: [
      { label: t('list.cols.site'), value: (r) => r.name }, { label: t('csv.city'), value: (r) => r.city }, { label: t('list.cols.client'), value: (r) => r.client },
      { label: t('csv.kwc'), value: (r) => r.kwc }, { label: t('list.cols.phase'), value: (r) => t(`phase.${phaseKey(r.phase)}`) }, { label: t('list.cols.status'), value: (r) => t(`status.${r.status}`) },
      { label: t('csv.prod'), value: (r) => prodOf(r) }, { label: t('list.cols.last'), value: (r) => r.last }, { label: t('list.cols.quality'), value: (r) => t(`quality.${r.quality}`) },
    ],
    rows: shown,
  });

  // admin · exploitant · installateur: the SAME « Créer un site » form
  const add = <Button write href={roleHref(role, 'sites/nouveau')}>{t(role === 'installateur' ? 'list.create' : 'list.add')}</Button>;

  let body;
  if (etat === 'chargement') body = <div className="glass p-6"><Skeleton lines={6} label={tc('states.loading')} /></div>;
  else if (etat === 'erreur') {
    body = <Notice tone="danger" action={<Button variant="secondary" size="sm" onClick={() => window.location.assign(window.location.pathname)}>{tc('actions.retry')}</Button>}>{t('list.error')}</Notice>;
  } else if (etat === 'vide' || !rows.length) {
    body = <div className="glass"><EmptyState icon="panel" title={t('list.emptyTitle')} action={add}>{t(role === 'installateur' ? 'list.emptyInstaller' : 'list.emptyHint')}</EmptyState></div>;
  } else if (isMap) body = shown.length ? <SitesMap rows={shown} role={role} /> : <div className="glass"><EmptyState icon="search" title={tc('table.empty')}>{tc('table.emptyHint')}</EmptyState></div>;
  else body = <DataTable columns={columns} data={shown} getRowId={(r) => r.id} pageSize={10} rowActions={rowActions} rowName={(r) => r.name} actionsHeader={t('list.actionsCol')} caption={t('list.title')} />;

  return (
    <>
      <PageHeader title={t('list.title')} count={rows.length}
        actions={(
          <>
            <Segmented label={t('view.label')} value={isMap ? 'carte' : 'liste'} onChange={(v) => setVue(v === 'carte' ? 'carte' : '')} options={[{ value: 'liste', label: t('view.list') }, { value: 'carte', label: t('view.map') }]} />
            <ExportMenu filename="sites" formats={['xlsx', 'csv']} entity="Sites" getCsv={getCsv} excelHint={t('list.excelHint')} />
            {add}
          </>
        )} />
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} label={t('list.searchLabel')} placeholder={t('list.searchPlaceholder')} />
        <FilterSelect label={t('filters.status')} showValue value={f.status} onChange={set('status')} options={statusOptions} />
        <FilterSelect label={t('filters.client')} value={f.client} onChange={set('client')} options={clientOptions} />
        <FilterSelect label={t('filters.phase')} value={f.phase} onChange={set('phase')} options={phaseOptions} />
        <FilterSelect label={t('filters.exploitant')} value={f.exploitant} onChange={set('exploitant')} options={exploitantOptions} />
      </div>
      {body}
      {modal?.kind === 'edit' && target ? <EditSiteModal key={modal.id} site={target} onClose={() => setModal(null)} /> : null}
      {modal?.kind === 'assign' && target ? <AssignModal key={modal.id} site={target} role={role} onClose={() => setModal(null)} /> : null}
      {modal?.kind === 'off' && target ? <DisableModal key={modal.id} site={target} onClose={() => setModal(null)} /> : null}
    </>
  );
}
