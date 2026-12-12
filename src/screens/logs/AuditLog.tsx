'use client';
import { useMemo, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Button, Card, DataTable, EmptyState, ExportMenu, FilterSelect, Icon, SearchInput } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { AUDIT_ADMIN, AUDIT_SA, fmtLocal, inPeriod, useLiveAudit } from '@/mocks/logs';
import { PageHead, Pill } from './parts';
import type { TFunction } from 'i18next';
import type { RoleId } from '@/types/roles';
import type { AdminAuditDetail, AuditChange, SaAuditEntry } from '@/types/logs';
import type { ColumnDef } from '@tanstack/react-table';
import type { CsvData } from '@/lib/csv';

/**
 * A normalised audit-table row. Super Admin rows fill author / org / cat / action / obj / reason / ip / src,
 * admin rows fill user / type / objKind / objText / detail; both share id, ts, sortKey, live and detailText.
 */
type AuditRow = {
  id: string;
  ts: string;
  sortKey: string;
  live: boolean;
  detailText?: string;
  // Super Admin
  author?: string;
  authorSub?: string;
  org?: string | null;
  cat?: string;
  catLabel?: string;
  action?: string;
  actionText?: string;
  obj?: string;
  reason?: string | null;
  reasonText?: string | null;
  ip?: string | null;
  src?: SaAuditEntry | null;
  tone?: string;
  // admin
  user?: string;
  type?: string;
  typeLabel?: string;
  objKind?: string;
  objText?: string;
  detail?: AdminAuditDetail | null;
};

const ALL = 'all';
const SA_CAT_TONE = 'info';
const TYPE_TONE: Record<string, string> = { modification: 'info', affectation: 'violet', invitation: 'ok', validation: 'ok', parametre: 'yellow', statut: 'warn', creation: 'info', automatique: 'muted', export: 'info', autre: 'muted' };
const B = { b: <strong /> };

/**
 * Journal d’audit — ONE component for « super-admin » (platform: author, organisation, category, reason, IP + detail panel)
 * and « admin » (his organisation: user, action type, object, detail).
 * Besides the design rows, every entry written by logAudit() (exports, invitations, AI settings…) shows up on top.
 */
export default function AuditLog({ role }: { role: RoleId }) {
  const { t } = useTranslation('logs');
  const { t: tc } = useTranslation();
  const sa = role === 'super-admin';
  const live = useLiveAudit();
  const orgName = useRoleCtx()?.org?.name || null;

  const [q, setQ] = useState('');
  const [period, setPeriod] = useState(sa ? 'd7' : 'd30');
  const [touched, setTouched] = useState(false); // SA: the default « 7 jours » shows every design row until a period is picked
  const [f1, setF1] = useState(ALL); // SA: organisation · admin: user
  const [f2, setF2] = useState(ALL); // SA: author · admin: action type
  const [f3, setF3] = useState(ALL); // SA: category · admin: object
  const [f4, setF4] = useState(ALL); // SA: action
  const [sel, setSel] = useState<string | null>(sa ? 'sa-1' : null);

  /* ───────── normalised rows ───────── */
  const roleName = (r: RoleId | null | undefined) => (r === 'super-admin' ? tc('roles.superAdmin') : r ? tc(`roles.${r}`) : '');
  const saRows = useMemo((): AuditRow[] => {
    if (!sa) return [];
    const design = AUDIT_SA.map((r) => ({
      id: r.id, ts: r.ts, sortKey: r.ts, live: false,
      author: r.author || t('common.system'), authorSub: r.authorKind === 'sa' ? t('audit.superAdminRole') : r.authorKind === 'admin' ? tc('roles.admin') : r.authorKind === 'exploitant' ? tc('roles.exploitant') : '',
      org: r.org, cat: r.cat, catLabel: t(`audit.cat.${r.cat}`), action: r.action, actionText: t(`audit.act.${r.action}`), obj: r.obj,
      reason: r.reason, reasonText: r.reason ? t(`audit.reasons.${r.reason}`) : null, ip: r.ip, src: r, tone: SA_CAT_TONE,
    }));
    const liveRows = live.filter((e) => e.role === 'super-admin').map((e) => ({
      id: e.id, ts: e.ts, sortKey: e.sortKey, live: true, author: e.actor, authorSub: roleName(e.role), org: null,
      cat: e.type === 'export' ? 'export' : e.type === 'invitation' ? 'user' : 'other', catLabel: t(`audit.cat.${e.type === 'export' ? 'export' : e.type === 'invitation' ? 'user' : 'other'}`),
      action: e.type, actionText: e.actionText || t(`audit.type.${e.type}`), obj: e.target, reason: null, reasonText: null, ip: null, detailText: e.detail, src: null,
    }));
    return [...liveRows, ...design];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sa, live, t, tc, orgName]);

  const detailNode = (d: AdminAuditDetail) => {
    if (d.k === 'change') {
      const tok = (v: string) => (typeof v === 'string' && v.startsWith('@') ? t(`audit.det.${v.slice(1)}`) : v);
      return <>{t(`audit.det.${d.label === 'power' ? 'power' : d.label === 'technician' ? 'technician' : d.label === 'installers' ? 'installers' : 'trialEnd'}`)} <s className="text-[#9aa5ba]">{tok(d.from)}</s> <span className="rtl-flip inline-block" aria-hidden="true">→</span> <strong>{tok(d.to)}</strong></>;
    }
    return t(`audit.det.${d.key}`, { email: d.email, role: d.roleKey ? tc(`roles.${d.roleKey}`) : '' });
  };
  const detailPlain = (d: AdminAuditDetail) => {
    if (d.k === 'change') {
      const tok = (v: string) => (typeof v === 'string' && v.startsWith('@') ? t(`audit.det.${v.slice(1)}`) : v);
      return `${t(`audit.det.${d.label === 'power' ? 'power' : d.label === 'technician' ? 'technician' : d.label === 'installers' ? 'installers' : 'trialEnd'}`)} ${tok(d.from)} → ${tok(d.to)}`;
    }
    return t(`audit.det.${d.key}`, { email: d.email, role: d.roleKey ? tc(`roles.${d.roleKey}`) : '' });
  };
  const adminRows = useMemo((): AuditRow[] => {
    if (sa) return [];
    const objText = (kind: string, name: string | null) => { const k = t(`audit.obj.${kind}`); return name ? (kind === 'ticket' ? `${k} ${name}` : `${k} · ${name}`) : k; };
    const design = AUDIT_ADMIN.map((r) => ({
      id: r.id, ts: r.ts, sortKey: r.ts, live: false, user: r.user === '@stark' ? 'STARK' : r.user === '@system' ? t('common.system') : r.user,
      type: r.type, typeLabel: t(`audit.type.${r.type}`), objKind: r.objKind, objText: objText(r.objKind, r.objName), detail: r.detail, detailText: detailPlain(r.detail),
    }));
    const liveRows = live.filter((e) => e.role !== 'super-admin').map((e) => ({
      id: e.id, ts: e.ts, sortKey: e.sortKey, live: true, user: e.actor, type: e.type, typeLabel: t(`audit.type.${e.type}`), objKind: e.type === 'export' ? 'export' : 'other', objText: e.target || '—',
      detail: null, detailText: e.detail || e.actionText || '',
    }));
    return [...liveRows, ...design];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sa, live, t, tc]);

  const rows = sa ? saRows : adminRows;
  const refTs = useMemo(() => (sa ? AUDIT_SA : AUDIT_ADMIN).reduce((m, r) => (r.ts > m ? r.ts : m), '0'), [sa]);
  const periodActive = sa ? touched : true;

  const filtered = useMemo(() => rows.filter((r) => {
    if (!r.live && periodActive && !inPeriod(r.ts, period, refTs)) return false;
    if (sa) return (f1 === ALL || r.org === f1) && (f2 === ALL || r.author === f2) && (f3 === ALL || r.cat === f3) && (f4 === ALL || r.action === f4);
    return (f1 === ALL || r.user === f1) && (f2 === ALL || r.type === f2) && (f3 === ALL || r.objKind === f3);
  }), [rows, sa, period, periodActive, refTs, f1, f2, f3, f4]);
  const dirty = q || f1 !== ALL || f2 !== ALL || f3 !== ALL || f4 !== ALL;
  const reset = () => { setQ(''); setF1(ALL); setF2(ALL); setF3(ALL); setF4(ALL); };

  /* ───────── columns ───────── */
  const selectBtn = (r: AuditRow) => (
    <button type="button" onClick={() => setSel(r.id)} aria-pressed={sel === r.id} className="bg-transparent border-0 p-0 text-inherit cursor-pointer text-start">
      {fmtLocal(r.ts)}{r.live ? <> <Pill tone="ok" compact>{t('audit.live')}</Pill></> : null}
    </button>
  );
  const columns = useMemo((): ColumnDef<AuditRow, unknown>[] => {
    const at: ColumnDef<AuditRow, unknown> = { id: 'at', header: t('audit.col.at'), accessorFn: (r) => r.sortKey, cell: ({ row }) => (sa ? selectBtn(row.original) : <>{fmtLocal(row.original.ts)}{row.original.live ? <> <Pill tone="ok" compact>{t('audit.live')}</Pill></> : null}</>) };
    if (sa) {
      return [at,
        { id: 'author', header: t('audit.col.author'), accessorFn: (r) => r.author, cell: ({ row }) => <><strong>{row.original.author}</strong>{row.original.authorSub ? <><br /><span className="text-muted-design text-[12px]">{row.original.authorSub}</span></> : null}</> },
        { id: 'org', header: t('audit.col.org'), accessorFn: (r) => r.org || '', cell: ({ row }) => row.original.org || '—' },
        { id: 'cat', header: t('audit.col.category'), accessorFn: (r) => r.catLabel, cell: ({ row }) => <Pill tone="info" compact>{row.original.catLabel}</Pill> },
        { id: 'action', header: t('audit.col.action'), accessorFn: (r) => r.actionText },
        { id: 'obj', header: t('audit.col.object'), accessorFn: (r) => r.obj || '', cell: ({ row }) => row.original.obj || '—' },
        { id: 'reason', header: t('audit.col.reason'), accessorFn: (r) => r.reasonText || '', cell: ({ row }) => row.original.reasonText || '—' },
        { id: 'ip', header: t('audit.col.ip'), accessorFn: (r) => r.ip || '', cell: ({ row }) => (row.original.ip ? <bdi dir="ltr">{row.original.ip}</bdi> : '—') },
      ];
    }
    return [at,
      { id: 'user', header: t('audit.col.user'), accessorFn: (r) => r.user },
      { id: 'type', header: t('audit.col.action'), accessorFn: (r) => r.typeLabel, cell: ({ row }) => <Pill tone={TYPE_TONE[row.original.type!] || 'muted'}>{row.original.typeLabel}</Pill> },
      { id: 'obj', header: t('audit.col.object'), accessorFn: (r) => r.objText },
      { id: 'detail', header: t('audit.col.detail'), accessorFn: (r) => r.detailText, cell: ({ row }) => (row.original.detail ? detailNode(row.original.detail) : row.original.detailText || '—') },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, tc, sa, sel]);

  const getCsv = (): CsvData<AuditRow> => (sa
    ? { columns: [
      { label: t('audit.col.at'), value: (r) => fmtLocal(r.ts) }, { label: t('audit.col.author'), value: (r) => r.author }, { label: t('audit.col.org'), value: (r) => r.org },
      { label: t('audit.col.category'), value: (r) => r.catLabel }, { label: t('audit.col.action'), value: (r) => r.actionText }, { label: t('audit.col.object'), value: (r) => r.obj },
      { label: t('audit.col.reason'), value: (r) => r.reasonText }, { label: t('audit.col.ip'), value: (r) => r.ip },
    ], rows: filtered }
    : { columns: [
      { label: t('audit.col.at'), value: (r) => fmtLocal(r.ts) }, { label: t('audit.col.user'), value: (r) => r.user }, { label: t('audit.col.action'), value: (r) => r.typeLabel },
      { label: t('audit.col.object'), value: (r) => r.objText }, { label: t('audit.col.detail'), value: (r) => r.detailText },
    ], rows: filtered });

  /* ───────── filters ───────── */
  const uniq = (arr: (string | null | undefined)[]): string[] => [...new Set(arr.filter((x): x is string => Boolean(x)))];
  const allOpt = { value: ALL, label: t('common.allValue') };
  const periodOpts = (sa ? ['d7', 'd30', 'd90', 'y1'] : ['d7', 'd30', 'd90', 'y1']).map((p) => ({ value: p, label: sa ? t(`common.period.${p}`) : t(`common.last.${p}`) }));
  const periodLabel = periodOpts.find((o) => o.value === period)?.label;
  const pickPeriod = (v: string) => { setPeriod(v); setTouched(true); };

  const filters = sa ? (
    <>
      <FilterSelect label={t('common.periodLabel')} showValue value={period} onChange={pickPeriod} options={periodOpts} allValue="__none" />
      <FilterSelect label={t('audit.filter.org')} value={f1} onChange={setF1} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.org)).map((o) => ({ value: o, label: o }))]} />
      <FilterSelect label={t('audit.filter.author')} value={f2} onChange={setF2} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.author)).map((o) => ({ value: o, label: o }))]} />
      <FilterSelect label={t('audit.filter.category')} value={f3} onChange={setF3} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.cat)).map((o) => ({ value: o, label: t(`audit.cat.${o}`) }))]} />
      <FilterSelect label={t('audit.filter.action')} value={f4} onChange={setF4} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.action)).map((o) => ({ value: o, label: rows.find((r) => r.action === o)!.actionText }))]} />
    </>
  ) : (
    <>
      <FilterSelect label={t('audit.filter.user')} value={f1} onChange={setF1} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.user)).map((o) => ({ value: o, label: o }))]} />
      <FilterSelect label={t('audit.filter.type')} value={f2} onChange={setF2} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.type)).map((o) => ({ value: o, label: t(`audit.type.${o}`) }))]} />
      <FilterSelect label={t('audit.filter.object')} value={f3} onChange={setF3} allValue={ALL} options={[allOpt, ...uniq(rows.map((r) => r.objKind)).map((o) => ({ value: o, label: t(`audit.obj.${o}`, { defaultValue: t('audit.cat.other') }) }))]} />
      <FilterSelect label={periodLabel!} value={period} allValue={period} onChange={pickPeriod} options={periodOpts} />
    </>
  );

  const selected = sa ? filtered.find((r) => r.id === sel) || filtered[0] : null;
  const title = tc(`nav.${role}.audit`);
  const search = sa ? t('audit.searchSa') : t('audit.searchAdmin');
  const empty = <EmptyState icon="search" title={t('common.emptyTitle')} action={dirty ? <Button variant="secondary" size="sm" onClick={reset}>{t('common.resetFilters')}</Button> : null}>{t('common.emptyHint')}</EmptyState>;

  return (
    <>
      <PageHead title={title} tag={sa ? 'P1' : undefined} sub={sa ? t('audit.subSa') : t('audit.subAdmin')}
        actions={<ExportMenu filename={t('audit.csvName')} formats={['xlsx', 'csv']} getCsv={getCsv} entity={title} excelHint={t('common.excelHint')} />} />
      <div className="flex flex-wrap gap-2.5">
        <SearchInput value={q} onChange={setQ} label={search} placeholder={search} className="!h-11 !flex-[1_1_260px]" />
        {filters}
      </div>
      {sa ? (
        <div className="flex flex-wrap gap-5 items-start">
          <div className="flex-[3_1_640px] min-w-0">
            <DataTable columns={columns} data={filtered} pageSize={10} globalFilter={q} initialSort={{ id: 'at', desc: true }} getRowId={(r) => r.id} caption={title}
              onRowClick={(r) => setSel(r.id)} rowClassName={(r) => (selected && r.id === selected.id ? 'bg-[rgba(237,243,255,.7)]' : '')}
              footerExtra={<span className="text-muted-design">{t('audit.footerSa')}</span>} empty={empty} />
          </div>
          <div className="flex-[1_1_340px] min-w-0">
            <DetailPanel row={selected} t={t} tc={tc} />
          </div>
        </div>
      ) : (
        <DataTable columns={columns} data={filtered} pageSize={10} globalFilter={q} initialSort={{ id: 'at', desc: true }} getRowId={(r) => r.id} caption={title} empty={empty} />
      )}
    </>
  );
}

/** « Détail de l’action » panel (Super Admin): sentence, before/after, reason, source, request id, IP */
function DetailPanel({ row, t }: { row: AuditRow | null; t: TFunction<'logs'>; tc?: TFunction }) {
  const head = (
    <div className="flex flex-wrap justify-between items-center gap-2.5 mb-3">
      <h2 className="m-0 text-[17px] font-bold">{t('audit.detail.title')}</h2>
      <span className="text-[12px] text-muted-design"><Icon name="lock" d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" size={13} className="inline align-[-2px]" /> {t('audit.detail.immutable')}</span>
    </div>
  );
  if (!row) return <Card className="!p-[22px]">{head}<p className="m-0 text-[13px] text-muted">{t('audit.detail.pick')}</p></Card>;
  const src = row.src;
  const line = (x: AuditChange) => (x.k === 'endTrial' ? t('audit.detail.endTrial', { date: x.date }) : t(`audit.detail.${x.k}`));
  const sentenceKey = src ? src.sentence : 'generic';
  const sentence = (
    <Trans t={t} i18nKey={`audit.detail.${sentenceKey}`} values={{ author: row.author, org: row.org, obj: row.obj, action: row.actionText }} components={B} />
  );
  return (
    <Card className="!p-[22px]">
      {head}
      <p className="m-0 mb-2.5 text-[14px]" data-testid="audit-sentence">{sentence}</p>
      {row.detailText ? <p className="m-0 mb-2.5 text-[13px]">{row.detailText}</p> : null}
      {src?.before ? (
        <div className="grid grid-cols-2 gap-2.5 text-[13px]">
          <div className="bg-danger-soft rounded-chip p-2.5"><div className="text-[11px] font-bold text-[#b23a43]">{t('audit.detail.before')}</div>{src.before.map((x, i) => <div key={i}>{line(x)}</div>)}</div>
          <div className="bg-ok-soft rounded-chip p-2.5"><div className="text-[11px] font-bold text-[#11684a]">{t('audit.detail.after')}</div>{src.after!.map((x, i) => <div key={i}>{line(x)}</div>)}</div>
        </div>
      ) : null}
      <dl className="mt-3 mb-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[12px]">
        <dt className="text-muted-design">{t('audit.detail.reason')}</dt><dd className="m-0">{row.reasonText || '—'}</dd>
        <dt className="text-muted-design">{t('audit.detail.source')}</dt><dd className="m-0">{row.ip || row.live ? t('audit.detail.web') : t('audit.detail.system')}</dd>
        <dt className="text-muted-design">{t('audit.detail.request')}</dt><dd className="m-0"><bdi dir="ltr">{src?.req || '—'}</bdi></dd>
        <dt className="text-muted-design">{t('audit.detail.ip')}</dt><dd className="m-0"><bdi dir="ltr">{row.ip || '—'}</bdi></dd>
      </dl>
    </Card>
  );
}
