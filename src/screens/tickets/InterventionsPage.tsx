'use client';
import { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Card, DataTable, EmptyState, Field, Modal, PageHeader, notify } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { update, useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { ASSIGNABLE, nameOf } from '@/mocks/tickets';
import type { RoleId } from '@/types/roles';
import type { Intervention, InterventionStatus } from '@/types/tickets';
import type { ColumnDef } from '@tanstack/react-table';
import type { TFunction } from 'i18next';
import { ChipTabs, FLAT_TABLE } from './parts';
import type { ChipTab } from './parts';
import { L, fmtDM, useLng, useScopedInterventions } from './common';

const TODAY = '2026-12-07';
const STATUS_TONE: Record<InterventionStatus, string> = { enroute: 'info', planned: 'violet', toPlan: 'warn', done: 'ok' };
const dateLabel = (iso: string, lng: string, t: TFunction) => (iso === TODAY ? t('today') : fmtDM(iso, lng));

function IntStatus({ status }: { status: InterventionStatus }) {
  const { t } = useTranslation('tickets');
  return <Badge tone={STATUS_TONE[status]} dot className="font-bold">{t(`intStatus.${status}`)}</Badge>;
}

type IntTab = 'upcoming' | 'ongoing' | 'done';
type IntRow = Intervention & { siteName: string; motifText: string; techText: string; sortKey: string };

/** Interventions — admin client (read) and exploitant (plans and follows the team) */
type InterventionsPageProps = { role: RoleId };
export default function InterventionsPage({ role }: InterventionsPageProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const lng = useLng();
  const ctx = useRoleCtx();
  const list = useScopedInterventions();
  const [sites] = useSlice('sites');
  const [tab, setTab] = useState<IntTab>('upcoming');
  const [selId, setSelId] = useState<string | null>(null);
  const [photos, setPhotos] = useState(false);
  const [planning, setPlanning] = useState<IntRow | null>(null);

  const siteName = (id: string) => sites.find((s) => s.id === id)?.name ?? '';
  const techName = (x: Intervention) => x.techName || (x.tech ? nameOf(x.tech) : null) || null;
  const rows = useMemo(() => list.map((x): IntRow => ({ ...x, siteName: siteName(x.siteId), motifText: L(t, x.motif), techText: x.techName || (x.tech ? nameOf(x.tech) : null) || t('unassigned'), sortKey: `${x.date} ${x.from || '99:99'}` })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [list, sites, t]);
  const groups = {
    upcoming: rows.filter((r) => r.status === 'planned' || r.status === 'toPlan'),
    ongoing: rows.filter((r) => r.status === 'enroute'),
    done: rows.filter((r) => r.status === 'done'),
  };
  const tabs: ChipTab<IntTab>[] = [
    { value: 'upcoming', label: t('intTab.upcoming'), count: groups.upcoming.length },
    { value: 'ongoing', label: t('intTab.ongoing'), count: groups.ongoing.length },
    { value: 'done', label: t('intTab.done'), count: groups.done.length },
  ];
  const data = groups[tab];
  const lastReport = groups.done.slice().sort((a, b) => (a.date === b.date ? (a.ref < b.ref ? 1 : -1) : a.date < b.date ? 1 : -1))[0] || null;
  const sel = rows.find((r) => r.id === selId) || lastReport;

  const columns = useMemo((): ColumnDef<IntRow, unknown>[] => [
    { id: 'date', header: t('col.date'), accessorFn: (r) => r.sortKey, cell: ({ row: { original: r } }) => (
      <><strong>{dateLabel(r.date, lng, t)}</strong><br /><span className="text-[12px] text-muted">{r.from ? `${r.from} – ${r.to}` : t('toConfirm')}</span></>) },
    { id: 'site', header: t('col.site'), accessorFn: (r) => r.siteName },
    { id: 'motif', header: t('col.reason'), accessorFn: (r) => r.motifText },
    { id: 'tech', header: t('col.technician'), accessorFn: (r) => r.techText },
    { id: 'status', header: t('col.status'), accessorFn: (r) => r.status, cell: ({ row }) => <IntStatus status={row.original.status} /> },
  ], [t, lng]);

  const rowActions = useCallback((r: IntRow) => [
    { label: r.status === 'planned' ? t('plan.replan') : t('plan.plan'), write: true, disabled: r.status === 'done' || r.status === 'enroute', onClick: () => setPlanning(r) },
    { label: t('plan.seeReport'), onClick: () => setSelId(r.id) },
  ], [t]);
  const rowName = useCallback((r: IntRow) => r.ref, []);

  const downloadPdf = (r: IntRow) => {
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'export PDF', target: r.ref });
    notify.info(tc('export.serverPrepared', { format: 'PDF' }));
  };

  return (
    <>
      <PageHeader title={t('intTitle')} tag="P2" sub={t(role === 'exploitant' ? 'intSub.exploitant' : 'intSub.admin')} />
      <ChipTabs tabs={tabs} value={tab} onChange={setTab} label={t('tabsLabel')} />
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_560px] min-w-0">
          <Card padded={false} className="p-3">
            <DataTable key={tab} className={FLAT_TABLE} columns={columns} data={data} caption={t('intTitle')} getRowId={(r) => r.id} initialSort={{ id: 'date', desc: tab === 'done' }}
              onRowClick={(r) => setSelId(r.id)} rowActions={role === 'exploitant' ? rowActions : undefined} rowName={rowName}
              empty={<EmptyState icon="wrench" title={t('intEmpty')}>{t('intEmptyHint')}</EmptyState>} />
          </Card>
        </div>
        <div className="flex-[2_1_340px] min-w-0">
          <Card as="section" aria-label={t('report.title')} className="!p-[22px]">
            {sel ? (
              <>
                <div className="flex flex-wrap justify-between items-center gap-2.5 mb-3">
                  <h2 className="m-0 text-[17px] font-bold">{sel.status === 'done' ? t('report.title') : t('report.detail')}</h2>
                  <IntStatus status={sel.status} />
                </div>
                <div className="text-[13px] text-th mb-2.5">{sel.ref} · {sel.siteName} · {fmtDM(sel.date, lng)} · {sel.techText}</div>
                {sel.status === 'done' && sel.report ? (
                  <dl className="m-0 text-[13px] [&_dt]:font-semibold [&_dd]:m-0 [&_dd]:mb-1 [&_dd]:ms-10">
                    <dt>{t('report.motif')}</dt><dd>{L(t, sel.report.motif)}</dd>
                    <dt>{t('report.finding')}</dt><dd>{L(t, sel.report.finding)}</dd>
                    <dt>{t('report.duration')}</dt><dd><bdi>{sel.report.duration}</bdi></dd>
                    <dt>{t('report.result')}</dt><dd>{L(t, sel.report.result)}</dd>
                  </dl>
                ) : (
                  <dl className="m-0 text-[13px] [&_dt]:font-semibold [&_dd]:m-0 [&_dd]:mb-1 [&_dd]:ms-10">
                    <dt>{t('report.motif')}</dt><dd>{sel.motifText}</dd>
                    <dt>{t('report.slot')}</dt><dd>{sel.from ? `${dateLabel(sel.date, lng, t)} · ${sel.from} – ${sel.to}` : t('toConfirm')}</dd>
                    <dt>{t('report.noReportYet')}</dt><dd>{t('report.noReportHint')}</dd>
                  </dl>
                )}
                {sel.status === 'done' && sel.report ? (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    <Button variant="secondary" size="sm" onClick={() => setPhotos(true)}>{t('report.photos', { count: sel.report.photos })}</Button>
                    <Button variant="secondary" size="sm" onClick={() => downloadPdf(sel)}>{t('report.pdf')}</Button>
                  </div>
                ) : null}
              </>
            ) : <EmptyState icon="wrench" title={t('intEmpty')} />}
          </Card>
        </div>
      </div>

      <Modal open={photos} onClose={() => setPhotos(false)} title={t('report.photosTitle')} subtitle={sel?.ref} size="lg">
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} role="img" aria-label={t('report.photoAlt', { n: i + 1 })} className="aspect-[4/3] rounded-field bg-cover" style={{ backgroundImage: 'url(/img/solar-side.jpg)', backgroundPosition: ['60% 40%', '90% 80%', '20% 30%', '50% 70%'][i] }} />
          ))}
        </div>
      </Modal>
      <PlanModal intervention={planning} onClose={() => setPlanning(null)} />
    </>
  );
}

/** exploitant plans / re-plans an intervention */
type PlanValues = { date: string; from: string; to: string; tech: string };
type PlanModalProps = { intervention: (Intervention & { siteName: string }) | null; onClose: () => void };
function PlanModal({ intervention: it, onClose }: PlanModalProps) {
  const { t } = useTranslation('tickets');
  const { t: tc } = useTranslation('common');
  const ctx = useRoleCtx();
  const { register, handleSubmit, getValues, formState: { errors } } = useForm<PlanValues>({
    values: it ? { date: it.date, from: it.from || '09:00', to: it.to || '11:00', tech: it.tech || ASSIGNABLE[0].id } : undefined,
  });
  if (!it) return <Modal open={false} onClose={onClose} title="" />;
  const submit = (v: PlanValues) => {
    update('interventions', (list) => list.map((x) => (x.id === it.id ? { ...x, date: v.date, from: v.from, to: v.to, tech: v.tech, techName: null, status: 'planned' } : x)));
    logAudit({ actor: ctx.user?.name, role: ctx.role, action: 'Intervention planifiée', target: it.ref, detail: `${v.date} ${v.from}–${v.to}` });
    notify.success(t('plan.done', { ref: it.ref }));
    onClose();
  };
  return (
    <Modal open onClose={onClose} title={t('plan.title')} subtitle={`${it.ref} · ${it.siteName}`} size="sm"
      footer={<><Button variant="secondary" onClick={onClose}>{tc('actions.cancel')}</Button><Button write type="submit" form="plan-form">{t('plan.submit')}</Button></>}>
      <form id="plan-form" noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
        <Field label={t('plan.date')} required error={errors.date?.message}>
          <input type="date" className="field" {...register('date', { required: t('plan.errors.date') })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('plan.from')} required error={errors.from?.message}>
            <input type="time" className="field" {...register('from', { required: t('plan.errors.time') })} />
          </Field>
          <Field label={t('plan.to')} required error={errors.to?.message}>
            <input type="time" className="field" {...register('to', { required: t('plan.errors.time'), validate: (v) => v > getValues('from') || t('plan.errors.order') })} />
          </Field>
        </div>
        <Field label={t('col.technician')} required error={errors.tech?.message}>
          <select className="field" {...register('tech', { required: t('assign.error') })}>
            <option value="">{t('assign.placeholder')}</option>
            {ASSIGNABLE.map((a) => <option key={a.id} value={a.id}>{nameOf(a.id)}</option>)}
          </select>
        </Field>
      </form>
    </Modal>
  );
}
