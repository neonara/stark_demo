'use client';
import { SaField } from './shared';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Button, Card, Icon, Modal, Toggle, notify } from '@/components/ui';
import { fmtNum } from '@/lib/format';
import { useSlice } from '@/mocks/store';
import { AI_FEATURES, patchAi, setAiFeature, setAiOrg } from '@/mocks/saAi';
import type { SaAiState } from '@/types/sa';

const LOCK = 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z';

function KillModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('sa');
  const id = useId();
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { reason: '' } });
  const go = ({ reason }: { reason: string }) => {
    patchAi({ platform: false }, 'IA plateforme désactivée', 'IA', reason.trim());
    notify.success(t('ai.cfg.offDone'));
    onClose();
  };
  return (
    <Modal open onClose={onClose} title={t('ai.cfg.offTitle')} description={t('ai.cfg.offDesc')}
      footer={<><Button variant="secondary" onClick={onClose}>{t('modal.cancel')}</Button><Button type="submit" form={id} variant="danger" write>{t('ai.cfg.offSubmit')}</Button></>}>
      <form id={id} noValidate onSubmit={handleSubmit(go)} className="mt-2">
        <SaField label={t('modal.reason')} required error={errors.reason?.message}>
          <textarea rows={3} className="field" {...register('reason', { validate: (v) => v.trim().length >= 10 || t('modal.reasonMin') })} />
        </SaField>
      </form>
    </Modal>
  );
}

export default function ConfigTab() {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [ai] = useSlice('saAi');
  const [orgs] = useSlice('saOrgs');
  const [asking, setAsking] = useState(false);
  const name = (id: string) => orgs.find((o) => o.id === id)?.name || id;
  const max = Math.max(...ai.usage.map((u) => u.n));
  const on = ai.platform;

  const setting = (key: keyof SaAiState & ('retention' | 'humanTo' | 'language'), label: string, options: string[]) => (
    <SaField select label={label} className="flex-[1_1_240px] min-w-0">
      <select className="field font-semibold" value={ai[key]} onChange={(e) => { patchAi({ [key]: e.target.value }, 'Réglage IA modifié', key, e.target.value); notify.success(t('ai.cfg.settingSaved')); }}>
        {options.map((o) => <option key={o} value={o}>{t(`ai.cfg.opt.${key}.${o}`)}</option>)}
      </select>
    </SaField>
  );

  return (
    <div className="flex flex-wrap gap-5 items-start">
      <div className="flex-[1_1_420px] min-w-0 flex flex-col gap-5">
        <Card as="section" aria-labelledby="ai-feat">
          <h2 id="ai-feat" className="m-0 mb-1 text-[17px] font-bold">{t('ai.cfg.features')}</h2>
          <ul className="list-none m-0 p-0">
            <li className="flex justify-between items-center gap-4 py-3 border-t border-line-2">
              <div><div className="font-semibold text-[14px]">{t('ai.cfg.f.platform')}</div><div className="text-[12px] text-muted">{t('ai.cfg.f.platformSub')}</div></div>
              <Toggle checked={on} label={t('ai.cfg.f.platform')} write onChange={(v) => { if (v) { patchAi({ platform: true }, 'IA plateforme activée', 'IA'); notify.success(t('ai.cfg.onDone')); } else setAsking(true); }} />
            </li>
            {AI_FEATURES.map((k) => (
              <li key={k} className="flex justify-between items-center gap-4 py-3 border-t border-line-2">
                <div><div className="font-semibold text-[14px]">{t(`ai.cfg.f.${k}`)}</div><div className="text-[12px] text-muted">{t(`ai.cfg.f.${k}Sub`)}</div></div>
                <Toggle checked={on && ai.features[k]} label={t(`ai.cfg.f.${k}`)} write disabled={!on} onChange={(v) => { setAiFeature(k, v); notify.success(t('ai.cfg.settingSaved')); }} />
              </li>
            ))}
          </ul>
        </Card>
        <Card as="section" aria-labelledby="ai-guard">
          <h2 id="ai-guard" className="m-0 mb-3 text-[17px] font-bold">{t('ai.cfg.guard')} <span className="text-[12px] font-semibold text-muted">{t('ai.cfg.guardSub')}</span></h2>
          <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
            {['badge', 'human', 'refuse', 'noAction', 'noClose'].map((k) => (
              <li key={k} className="flex gap-2.5 text-[13px] text-ink-2"><Icon d={LOCK} size={14} className="flex-none mt-0.5 text-muted" /><span>{t(`ai.cfg.g.${k}`)}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-5">
        <Card as="section" aria-labelledby="ai-set">
          <h2 id="ai-set" className="m-0 mb-3 text-[17px] font-bold">{t('ai.cfg.settings')}</h2>
          <div className="flex flex-wrap gap-3.5">
            {setting('retention', t('ai.cfg.retention'), ['30', '90', '180', '365'])}
            {setting('humanTo', t('ai.cfg.humanTo'), ['org-then-n2', 'n2'])}
            <div className="flex-[1_1_100%]">{setting('language', t('ai.cfg.language'), ['user', 'fr', 'ar', 'en'])}</div>
          </div>
        </Card>
        <Card as="section" aria-labelledby="ai-orgs">
          <h2 id="ai-orgs" className="m-0 mb-3 text-[17px] font-bold">{t('ai.cfg.byOrg')}</h2>
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead><tr>{['org', 'allowed', 'active', 'refused', 'limit'].map((k) => <th key={k} scope="col">{t(`ai.cfg.cols.${k}`)}</th>)}</tr></thead>
              <tbody>
                {ai.orgs.map((o) => (
                  <tr key={o.id}>
                    <td>{name(o.id)}</td>
                    <td><Toggle checked={o.allowed && on} label={t('ai.cfg.allowedFor', { name: name(o.id) })} write disabled={!on} onChange={(v) => { setAiOrg(o.id, v); notify.success(t('ai.cfg.settingSaved')); }} /></td>
                    <td>{o.allowed ? `${o.active} / 4` : '—'}</td>
                    <td>{o.refused ?? '—'}</td>
                    <td>{o.allowed && o.limit ? t('ai.cfg.messages', { n: fmtNum(o.limit, 0, lng) }) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card as="section" aria-labelledby="ai-use">
          <div className="flex flex-wrap justify-between gap-2 items-baseline mb-4">
            <h2 id="ai-use" className="m-0 text-[17px] font-bold">{t('ai.cfg.usage')}</h2>
            <span className="text-[12px] text-muted">{t('ai.cfg.usageSub', { n: fmtNum(ai.novemberMessages, 0, lng), rate: fmtNum(ai.humanRate, 1, lng) })}</span>
          </div>
          <div role="img" aria-label={t('ai.cfg.usageAria')} className="flex items-end gap-4 h-[130px]" dir="ltr">
            {ai.usage.map((u) => (
              <div key={u.d} className="flex-1 flex flex-col items-center gap-1.5 justify-end h-full">
                <div className="w-full rounded-t-[4px] bg-brand" style={{ height: `${(u.n / max) * 100}%` }} title={t('ai.cfg.usageDay', { d: u.d, n: u.n })} />
                <span className="text-[11px] text-muted">{u.d}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      {asking ? <KillModal onClose={() => setAsking(false)} /> : null}
    </div>
  );
}
