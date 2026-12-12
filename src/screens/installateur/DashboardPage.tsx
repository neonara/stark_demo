'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Card, KPI, Badge } from '@/components/ui';
import { Title, primaryLinkCls, SectionHead } from '../_shared/opsui';
import { useRoleCtx } from '@/lib/session';
import { hrefFor } from '@/config/roles';
import { useSlice } from '@/mocks/store';
import '@/mocks/installateur';
import { fmtDate, fmtKwh } from '@/lib/format';

const link = (slug: string) => hrefFor('installateur', slug);
const STATUS: Record<string, string[]> = { ok: ['ok', 'inService'], fault: ['danger', 'fault'], offline: ['muted', 'offline'], commissioning: ['yellow', 'mes'] };
const DONE = '#168760';

/** installateur:/ — « Bonjour Anis, » : KPI, MES in progress with its timeline, quick actions, my sites */
export default function DashboardPage() {
  const { t, i18n } = useTranslation('installateur');
  const lng = i18n.language;
  const ctx = useRoleCtx();
  const [clients] = useSlice('instClients');
  const [board] = useSlice('mesBoard');
  const sites = ctx.perimeter;
  const count = (st: string) => sites.filter((s) => s.status === st).length;
  const waiting = board.filter((c) => c.status === 'toValidate');
  const mes = waiting[0];
  const inactive = clients.filter((c) => c.access === 'invited').length;
  const first = (ctx.user.name || '').split(' ')[0];
  const d = (iso: string | undefined) => (iso ? fmtDate(iso, 'DD/MM', lng) : '—');
  const tl = mes?.timeline || {};
  const steps = mes ? [
    { k: 'created', when: d(tl.created), done: true },
    { k: 'equipment', when: d(tl.equipment), done: true },
    { k: 'installed', when: d(tl.installed), done: true },
    { k: 'sent', when: d(tl.sent || mes.whenDate), done: true },
    { k: 'validation', when: t('dash.mes.waiting'), done: false, current: true },
    { k: 'inService', when: '—', done: false },
  ] : [];
  // 6 tiles as in the design — the most recently created sites come first
  // design order: alerts first, then the commissioning site; other seeded sites follow; newly created sites come first
  const ORDER = ['villa-hammamet', 'maison-korba', 'dar-kelibia', 'atelier-menzel-temime', 'kiosque-soliman', 'ferme-grombalia'];
  const rank = (x: { id: string }) => { const i = ORDER.indexOf(x.id); return i < 0 ? 99 : i; };
  const mySites = [...sites.filter((x) => x.createdAt).reverse(), ...sites.filter((x) => !x.createdAt).sort((a, b) => rank(a) - rank(b))].slice(0, 6);

  return (
    <>
      <Title size="lg" title={t('dash.hello', { name: first })} sub={t('dash.sub', { clients: clients.length, sites: sites.length, count: waiting.length })}
        actions={<Link href={link('clients')} className={primaryLinkCls}>{t('dash.newClient')}</Link>} />

      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        <KPI icon="users" color="#3f65ae" soft="#edf3ff" label={t('dash.kpi.clients')} value={String(clients.length)} sub={t('dash.kpi.clientsSub', { count: inactive })} href={link('clients')} />
        <KPI icon="panel" color="#168760" soft="#e9f8f2" label={t('dash.kpi.sites')} value={String(sites.length)} sub={t('dash.kpi.sitesSub', { ok: count('ok'), mes: count('commissioning') })} href={link('sites')} />
        <KPI icon="check" color="#7a5a00" soft="#fff7dc" label={t('dash.kpi.mes')} tag="P2" value={String(waiting.length)} sub={t('dash.kpi.mesSub')} href={link('mise-en-service')} />
        <KPI icon="ticket" color="#c3454e" soft="#fff0f1" label={t('dash.kpi.tickets')} tag="P2" value="2" sub={t('dash.kpi.ticketsSub')} href={link('tickets')} />
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[2_1_520px] min-w-0 flex flex-col gap-3.5">
          <SectionHead title={t('dash.mes.title')} href={link('mise-en-service')} link={t('dash.mes.link')} />
          {mes ? (
            <>
              <div className="flex flex-wrap justify-between items-center gap-3 px-4 py-3 rounded-[16px] bg-white/45 border border-line">
                <div className="leading-[1.35]"><div className="font-bold text-[16px]">{mes.site} · {mes.kwc} kWc</div><div className="text-[12px] text-muted">{t('dash.mes.client', { client: mes.client, phase: t(`phase.${mes.phase}`) })}</div></div>
                <Badge tone="yellow" dot className="font-bold">{t('dash.mes.status')}</Badge>
              </div>
              <ol className="list-none m-0 p-0 grid gap-x-3 gap-y-3.5 grid-cols-[repeat(auto-fit,minmax(120px,1fr))]">
                {steps.map((s) => (
                  <li key={s.k} className="flex flex-col gap-1.5" aria-current={s.current ? 'step' : undefined}>
                    <span aria-hidden="true" className="h-1.5 rounded-[3px]" style={{ background: s.done ? DONE : s.current ? '#f6c344' : '#e3e8f1' }} />
                    <span className="text-[13px] font-semibold">{t(`dash.mes.step.${s.k}`)}</span>
                    <span className="text-[12px] text-muted"><bdi>{s.when}</bdi></span>
                  </li>
                ))}
              </ol>
            </>
          ) : <p className="m-0 text-[13px] text-muted">{t('dash.mes.none')}</p>}
        </Card>

        <Card tone="dark" className="flex-[1_1_300px] flex flex-col gap-3 !p-[22px] !border-white/[.18]" style={{ background: 'linear-gradient(135deg,rgba(21,38,74,.94),rgba(63,101,174,.82))' }}>
          <h2 className="m-0 text-[17px] font-bold text-white">{t('dash.quick.title')}</h2>
          <Link href={link('clients') + '?etat=creer-acces-vide'} className="h-12 px-4 rounded-field bg-brand text-white font-semibold no-underline flex items-center border border-white/20">{t('dash.quick.access')}</Link>
          <Link href={link('sites/nouveau')} className="h-12 px-4 rounded-field bg-white/[.15] text-white font-semibold no-underline flex items-center border border-white/20">{t('dash.quick.site')}</Link>
          <Link href={link('mise-en-service') + '?etat=planifier'} className="h-12 px-4 rounded-field bg-white/[.15] text-white font-semibold no-underline flex items-center gap-2 border border-white/20">{t('dash.quick.plan')} <span className="text-[11px] opacity-70">P2</span></Link>
        </Card>
      </div>

      <Card className="flex flex-col gap-3.5">
        <SectionHead title={t('dash.sites.title')} href={link('sites')} link={t('dash.sites.link')} />
        <div className="grid gap-3.5 grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
          {mySites.map((s) => {
            const [tone, key] = STATUS[s.status] || STATUS.ok;
            return (
              <Link key={s.id} href={link(`sites/${s.id}`)} className="rounded-[16px] bg-white/45 border border-line p-3.5 no-underline text-ink flex flex-col gap-1 hover:bg-white/70">
                <span className="flex justify-between items-start gap-2"><span className="font-bold">{s.name}</span><Badge tone={tone} className="!text-[11px] !px-2 !py-0.5 font-bold">{t(`dash.sites.status.${key}`)}</Badge></span>
                <span className="text-[12px] text-muted">{s.client} · <bdi>{s.kwc} kWc</bdi></span>
                <span className="text-[13px]"><strong><bdi>{s.prod == null ? '—' : fmtKwh(s.prod, 1, lng)}</bdi></strong> <span className="text-muted">{t('dash.sites.today')}</span></span>
              </Link>
            );
          })}
        </div>
      </Card>
    </>
  );
}
