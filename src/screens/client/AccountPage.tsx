'use client';
import { useState } from 'react';
import type { ClientState } from '@/types/client';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Modal, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useLanguage } from '@/components/I18nProvider';
import { LANGS } from '@/lib/i18n';
import { logAudit } from '@/mocks/audit';
import { NOW_ISO } from '@/lib/clock';
import { LanguageModal, PasswordModal, ProfileModal, SessionsModal } from '../_shared/phone/PhoneModals';
import { downloadText } from '../_shared/phone/download';
import { AssistantFab, Chev, DarkButton, DarkSwitch, useClient } from './ui';

const glass = 'bg-white/10 border border-white/[.18] backdrop-blur-[18px]';
const NOTIFS: [keyof ClientState['notifPrefs'], string][] = [['alerts', 'account.notifAlerts'], ['bill', 'account.notifBill'], ['monthly', 'account.notifMonthly']];
/** a part of the personal data export */
type ExportPart = 'measures' | 'requests' | 'profile';
const EXPORTS: ExportPart[] = ['measures', 'requests', 'profile'];

/** Client — Mon compte et mes données (W7): AI refusal, notification consents, data export, sessions, password, language. */
export default function AccountPage() {
  const { t } = useTranslation('client');
  const { t: tc } = useTranslation('common');
  const router = useRouter();
  const { lng } = useLanguage();
  const { c, setC, active } = useClient();
  const { profile } = c;
  const [modal, setModal] = useState<string | null>(null); // 'lang' | 'profile' | 'password' | 'sessions' | 'data' | 'ai'
  const [picked, setPicked] = useState<Record<ExportPart, boolean>>({ measures: true, requests: true, profile: true });
  const close = () => setModal(null);
  const langName = LANGS.find((l) => l.code === lng)?.label;

  const setAi = (on: boolean) => {
    setC((s) => ({ ...s, aiEnabled: on }));
    logAudit({ actor: profile.name, role: 'client', action: on ? 'Assistant IA activé' : 'Assistant IA refusé', target: active.name, detail: 'Consentement' });
    notify.success(t(on ? 'account.aiOnToast' : 'account.aiOffToast'));
  };
  const setNotif = (k: string, on: boolean) => { setC((s) => ({ ...s, notifPrefs: { ...s.notifPrefs, [k]: on } })); notify.success(tc('actions.saved')); };

  const exportData = () => {
    const out: { exportedAt: string; account?: ClientState['profile']; measures?: unknown[]; requests?: unknown[] } = { exportedAt: NOW_ISO, account: picked.profile ? profile : undefined };
    if (picked.measures) out.measures = c.installations.map((i) => ({ installation: i.name, today: { ...i.live }, estimatedBill: i.bill }));
    if (picked.requests) out.requests = c.requests.map((r) => ({ id: r.id, installation: r.installationId, status: r.status, opened: r.openedOn, title: r.titleKey ? t(r.titleKey) : r.title }));
    downloadText('mes-donnees-stark.json', JSON.stringify(out, null, 2), 'application/json;charset=utf-8');
    logAudit({ actor: profile.name, role: 'client', action: 'Export de données personnelles', target: active.name, detail: (Object.keys(picked) as ExportPart[]).filter((k) => picked[k]).join(', ') });
    setC((s) => ({ ...s, exports: [...s.exports, { at: NOW_ISO, parts: (Object.keys(picked) as ExportPart[]).filter((k) => picked[k]) }] }));
    notify.success(t('account.exportDone'));
    close();
  };

  const rows = [
    { key: 'lang', label: `${t('account.language')} · ${langName}` },
    { key: 'profile', label: t('account.info') },
    { key: 'password', label: t('account.password') },
    { key: 'sessions', label: t('account.sessions') },
    { key: 'data', label: t('account.download') },
    { key: 'logout', label: t('account.logout'), danger: true },
  ];
  const act = (k: string) => {
    if (k === 'logout') { notify.success(tc('header.signedOut')); router.push('/login'); return; }
    setModal(k);
  };

  return (
    <>
      <div className="flex items-center gap-3.5 pt-2.5 px-1 pb-1">
        <span className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-sun to-[#e9a91c] text-navy-2 flex items-center justify-center font-extrabold text-[20px] flex-none">{profile.initials}</span>
        <span className="leading-[1.3] min-w-0">
          <h1 className="m-0 text-[24px] font-extrabold">{profile.name}</h1>
          <span className="text-[13px] text-white/80"><bdi dir="ltr">{profile.email}</bdi> · {t('account.installations', { count: c.installations.length })}</span>
        </span>
      </div>

      <section className={cx('rounded-[24px] p-[18px] flex flex-col gap-3', glass)}>
        <div className="flex justify-between items-center">
          <h2 className="m-0 text-[17px] font-extrabold">{t('account.ai')}</h2>
          <span className="text-[10px] font-bold px-2 py-[3px] rounded-[10px] bg-white/[.15]">W7</span>
        </div>
        <div className="flex gap-3.5 items-center justify-between min-h-[44px]">
          <span id="ai-label" className="leading-[1.35]">
            <span className="block font-bold">{t('account.aiUse')}</span>
            <span className="text-[12px] text-white/75">{t('account.aiUseSub')}</span>
          </span>
          <DarkSwitch checked={c.aiEnabled} onChange={setAi} label={t('account.aiUse')} />
        </div>
        <p className="m-0 text-[12px] leading-[18px] text-white/75">{t('account.aiNote')}</p>
        <button type="button" onClick={() => setModal('ai')} className="self-start min-h-[44px] text-[13px] font-bold text-sun inline-flex items-center gap-1 text-start">
          {t('account.aiMore')} <span aria-hidden="true" className="rtl-flip">›</span>
        </button>
      </section>

      <section className={cx('rounded-[24px] p-[18px] flex flex-col gap-1', glass)}>
        <h2 className="m-0 mb-1.5 text-[17px] font-extrabold">{t('account.notifications')}</h2>
        {NOTIFS.map(([k, label]) => (
          <div key={k} className="flex justify-between items-center gap-3 min-h-[52px] border-t border-white/[.12]">
            <span>{t(label)}</span>
            <DarkSwitch checked={c.notifPrefs[k]} onChange={(v) => setNotif(k, v)} label={t(label)} write />
          </div>
        ))}
      </section>

      <nav aria-label={t('account.nav')} className={cx('rounded-[24px] flex flex-col', glass)}>
        {rows.map((r) => (
          <button key={r.key} type="button" onClick={() => act(r.key)}
            className={cx('flex justify-between items-center px-[18px] min-h-[54px] border-b border-white/10 last:border-b-0 font-semibold text-start w-full', r.danger ? 'text-[#ff9aa1]' : 'text-white')}>
            <span>{r.label}</span><Chev />
          </button>
        ))}
      </nav>

      <AssistantFab />

      <LanguageModal open={modal === 'lang'} onClose={close} tone="dark" />
      <PasswordModal open={modal === 'password'} onClose={close} tone="dark" />
      <ProfileModal open={modal === 'profile'} onClose={close} tone="dark" title={t('account.info')} profile={profile}
        onSave={(v) => setC((s) => ({ ...s, profile: { ...s.profile, ...v, firstName: v.name.split(' ')[0], initials: v.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase() } }))} />
      <SessionsModal open={modal === 'sessions'} onClose={close} tone="dark" sessions={c.sessions}
        onRevoke={(id) => setC((s) => ({ ...s, sessions: s.sessions.filter((x) => x.id !== id) }))}
        onRevokeOthers={() => setC((s) => ({ ...s, sessions: s.sessions.filter((x) => x.current) }))} />

      <Modal open={modal === 'data'} onClose={close} tone="dark" size="sm" title={t('account.download')}
        footer={<>
          <DarkButton variant="outline" onClick={close}>{tc('actions.cancel')}</DarkButton>
          <DarkButton variant="sun" disabled={!Object.values(picked).some(Boolean)} onClick={exportData}>{t('account.exportBtn')}</DarkButton>
        </>}>
        <div className="flex flex-col gap-3">
          <p className="m-0 text-[13px] text-white/80 leading-5">{t('account.exportHelp')}</p>
          <fieldset className="border-0 p-0 m-0 flex flex-col gap-1">
            <legend className="sr-only">{t('account.exportWhat')}</legend>
            {EXPORTS.map((k) => (
              <label key={k} className="flex gap-3 items-center min-h-[44px]">
                <input type="checkbox" className="w-[20px] h-[20px] accent-[#f6c344]" checked={picked[k]} onChange={(e) => setPicked((p) => ({ ...p, [k]: e.target.checked }))} />
                <span>{t(`account.exportParts.${k}`)}</span>
              </label>
            ))}
          </fieldset>
          <p className="m-0 text-[12px] text-white/65">{t('account.exportAudit')}</p>
        </div>
      </Modal>

      <Modal open={modal === 'ai'} onClose={close} tone="dark" size="sm" title={t('account.aiMoreTitle')}
        footer={<DarkButton variant="outline" onClick={close}>{tc('actions.close')}</DarkButton>}>
        <div className="flex flex-col gap-3 text-[14px] leading-[1.45]">
          <p className="m-0">{t('account.aiNote')}</p>
          <ul className="m-0 ps-5 flex flex-col gap-1.5 text-white/90">
            {[1, 2, 3, 4].map((n) => <li key={n}>{t(`account.aiFacts.${n}`)}</li>)}
          </ul>
          <div className="flex gap-3.5 items-center justify-between min-h-[44px] border-t border-white/[.12] pt-3">
            <span className="font-bold">{t('account.aiUse')}</span>
            <DarkSwitch checked={c.aiEnabled} onChange={setAi} label={t('account.aiUse')} />
          </div>
          <DarkButton variant="glass" onClick={() => setModal('data')}>{t('account.download')}</DarkButton>
        </div>
      </Modal>
    </>
  );
}
