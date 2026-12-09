'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import '@/mocks/technicien';
import { Button, EmptyState, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { NOW_ISO } from '@/lib/clock';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { startTask } from '@/mocks/technicien';
import { fmtDayDate } from '../_shared/phoneFormat';
import TechHeader from './TechHeader';

const SEV = {
  critical: { bar: '#c3454e', bg: '#fff0f1', fg: '#c3454e' },
  major: { bar: '#d78a24', bg: '#fff5e6', fg: '#8a5414' },
  done: { bar: '#168760', bg: '#e9f8f2', fg: '#168760' },
};

/** Technicien — Mes tâches du jour: today's interventions of the active organisation, within the technician's perimeter. */
export default function TasksPage() {
  const { t, i18n } = useTranslation('technicien');
  const lng = i18n.language?.slice(0, 2) || 'fr';
  const router = useRouter();
  const { org, perimeter } = useRoleCtx();
  const [data] = useSlice('technicien');
  const siteIds = new Set(perimeter.map((s) => s.id));
  const tasks = data.tasks
    .filter((x) => x.orgId === org?.id && siteIds.has(x.siteId))
    .sort((a, b) => (a.status === 'done') - (b.status === 'done') || a.time.localeCompare(b.time));
  const doneCount = tasks.filter((x) => x.status === 'done').length;
  const criticalCount = tasks.filter((x) => x.severity === 'critical' && x.status !== 'done').length;

  const start = (task) => { startTask(task.id); router.push(`/v2/technicien/interventions/${task.id}`); };
  const route = (site, address) => notify.info(t('tasks.routeToast', { site: site.name, address }));

  const stat = (n, key, red) => (
    <div className={cx('flex-1 rounded-[14px] p-2.5', red ? 'bg-danger' : 'bg-white/10')}>
      <div className="text-[20px] font-extrabold"><bdi>{n}</bdi></div>
      <div className={cx('text-[11px]', !red && 'text-[#c8d3ea]')}>{t(`tasks.stats.${key}`, { count: n })}</div>
    </div>
  );

  return (
    <>
      <TechHeader kicker={fmtDayDate(NOW_ISO, lng, { cap: false })} title={t('tasks.title')}>
        <div className="flex gap-2">
          {stat(tasks.length, 'interventions')}
          {stat(doneCount, 'done')}
          {stat(criticalCount, 'critical', criticalCount > 0)}
        </div>
      </TechHeader>

      <div className="p-4 flex flex-col gap-3">
        {tasks.length === 0 ? <EmptyState icon="cal" title={t('tasks.emptyTitle')}>{t('tasks.emptyText', { org: org?.name })}</EmptyState> : null}
        {tasks.map((task) => {
          const site = perimeter.find((s) => s.id === task.siteId);
          const sev = SEV[task.status === 'done' ? 'done' : task.severity];
          const done = task.status === 'done';
          return (
            <article key={task.id} className={cx('glass relative !rounded-[20px] p-4 flex flex-col gap-2.5', done && 'opacity-70')} style={{ borderTop: `4px solid ${sev.bar}` }}>
              <div className="flex justify-between items-center">
                <span className="text-[22px] font-extrabold"><bdi>{task.time}</bdi></span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl" style={{ background: sev.bg, color: sev.fg }}>{t(`tasks.severity.${done ? 'done' : task.severity}`)}</span>
              </div>
              <Link href={`/v2/technicien/interventions/${task.id}`} className="font-bold text-[16px] !text-ink no-underline after:absolute after:inset-0 after:content-['']">{t(task.titleKey)}</Link>
              <div className="text-[13px] text-ink-2 leading-[19px]">
                {site.name} · <bdi>{site.kwc} kWc</bdi><br />
                <span className="text-muted">{done ? t('tasks.doneAt', { time: task.doneAt }) : t(task.addressKey)}</span>
              </div>
              {!done ? (
                task.severity === 'critical' || task.status === 'inprogress'
                  ? <Button write className="relative z-10 !h-12 w-full font-bold" onClick={() => start(task)}>{t(task.status === 'inprogress' ? 'tasks.resume' : 'tasks.start')}</Button>
                  : <Button className="relative z-10 !h-12 w-full font-bold" onClick={() => route(site, t(task.addressKey))}>{t('tasks.route')}</Button>
              ) : null}
            </article>
          );
        })}
      </div>
    </>
  );
}
