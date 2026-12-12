'use client';
import { DialogTitle } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { Button, Drawer, Icon } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import type { RoleId } from '@/types/roles';
import { buildCheck } from './siteChecks';
import type { CheckTone } from './siteChecks';
import { roleHref } from './siteModel';
import type { SiteRow } from './siteModel';

const SUMMARY: Record<CheckTone, string[]> = { ok: ['#e9f8f2', '#11724f'], ko: ['#fff0f1', '#9b2d35'], warn: ['#fff5e6', '#8a5414'] };

/** « Résultat de la vérification » drawer — reads the measurements received, changes nothing. */
/** what is checked: every source, or the source at index `i` */
export type CheckTarget = { kind: 'all' } | { kind: 'source'; i: number };
type VerifyDrawerProps = {
  site: SiteRow;
  role: RoleId;
  target: CheckTarget | null;
  /** number of « Relancer » clicks (changes the check time) */
  run: number;
  onRerun: () => void;
  onClose: () => void;
};
export default function VerifyDrawer({ site, role, target, run, onRerun, onClose }: VerifyDrawerProps) {
  const { t } = useTranslation('sites');
  const { t: tc } = useTranslation('common');
  const { lng } = useLanguage();
  if (!target) return null;
  const chk = buildCheck({ t, lng, site, target, run });
  const [bg, fg] = SUMMARY[chk.tone];
  return (
    <Drawer open onClose={onClose} width={460}
      header={(
        <div className="flex items-start gap-3 px-[22px] pt-[22px] pb-1">
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-bold text-muted">{t('check.eyebrow')}</div>
            <DialogTitle as="h2" className="m-0 text-[20px] font-extrabold leading-7">{chk.title}</DialogTitle>
            <div className="text-[13px] text-th">{chk.sub}</div>
          </div>
          <button type="button" onClick={onClose} aria-label={tc('actions.close')} className="w-10 h-10 min-w-touch rounded-chip border border-line bg-white text-[18px] cursor-pointer"><Icon name="close" size={18} /></button>
        </div>
      )}>
      <div role="region" aria-label={t('check.dialogLabel')} className="flex flex-col gap-3.5 px-[22px] pt-3 pb-[18px]">
        <div role="status" className="flex items-center justify-between gap-2 rounded-field px-3.5 py-3 text-[15px] font-extrabold" style={{ background: bg, color: fg }}>
          {chk.summary}<span className="text-[12px] font-semibold">{t('check.at', { time: chk.time })}</span>
        </div>
        <ul className="m-0 p-0 list-none flex flex-col">
          {chk.items.map((it) => (
            <li key={it.key} className="flex gap-3 py-[11px] border-b border-line-2 last:border-0">
              <span aria-hidden="true" className="w-[26px] h-[26px] rounded-full flex-none flex items-center justify-center text-[13px] font-extrabold" style={{ background: it.bg, color: it.fg }}>{it.icon}</span>
              <span className="flex flex-col gap-0.5"><strong className="text-[14px]">{it.label}</strong><span className="text-[13px] text-ink-2">{it.detail}</span></span>
            </li>
          ))}
        </ul>
        <p className="m-0 text-[12px] text-muted">{t('check.readOnlyNote')}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={onRerun}>{t('check.rerun')}</Button>
          {chk.hasIssue ? <Button href={roleHref(role, 'tickets', `?site=${site.id}`)}>{t('check.createTicket')}</Button> : null}
        </div>
      </div>
    </Drawer>
  );
}
