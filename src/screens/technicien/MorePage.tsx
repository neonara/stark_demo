'use client';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import '@/mocks/technicien';
import { Button, EmptyState, Icon, Modal, Toggle, notify } from '@/components/ui';
import { cx } from '@/components/ui/cx';
import { useLanguage } from '@/components/I18nProvider';
import { LANGS } from '@/lib/i18n';
import { NOW_ISO } from '@/lib/clock';
import { sitesInPerimeter, useRoleCtx } from '@/lib/session';
import { update, useSlice } from '@/mocks/store';
import { acceptInvitation, declineInvitation, switchOrg, techAnswer, TECH_ID, TECH_ORGS } from '@/mocks/technicien';
import { useQueryParam } from '@/lib/query';
import AssistantChat from '../_shared/phone/AssistantChat';
import { LanguageModal, PBtn, PField, PasswordModal, ProfileModal, SessionsModal } from '../_shared/phone/PhoneModals';
import { downloadText } from '../_shared/phone/download';
import { dmy } from '../_shared/phoneFormat';
import type { TechInvitation, TechnicienState } from '@/types/technicien';
import TechHeader from './TechHeader';

const P = {
  org: 'M4 21V3h10v18M14 9h6v12M3 21h18', done: 'M9 11l3 3L22 4M21 12v7H3V5h11', cal: 'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4', doc: 'M14 3H6v18h12V7zM14 3v4h4',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', lang: 'M3 5h12M9 3v2M5 9c1.5 4 4.5 7 9 8M12 9c-1 4-4 7-8 8M14 21l4-9 4 9M15.5 18h5',
  down: 'M12 3v12M7 10l5 5 5-5M5 20h14', chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', shield: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z', out: 'M15 3h4v18h-4M10 17l5-5-5-5M15 12H3',
};
const card = 'bg-white/[.62] border border-white/75 rounded-[18px] shadow-[0_8px_24px_rgba(22,42,82,.07)]';
const ddmm = (iso: string) => dmy(iso).slice(0, 5);

/* eslint-disable @next/next/no-img-element */
type RowProps = {
  icon?: string;
  /** SVG path of the icon */
  d?: string;
  /** image shown instead of the icon */
  img?: string;
  title: ReactNode;
  sub?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  chevron?: boolean;
  pressed?: boolean;
};
function Row({ icon, d, img, title, sub, trailing, onClick, danger = false, chevron = true, pressed }: RowProps) {
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} className={cx('w-full flex items-center gap-3 px-3.5 py-[13px] min-h-[44px] text-start border-b border-ink/[.07] last:border-b-0', danger ? 'text-danger' : 'text-ink')}>
      <span className="w-9 h-9 rounded-[11px] bg-brand-soft flex items-center justify-center flex-none text-brand">
        {img ? <img src={img} alt="" className="w-[30px] mt-1.5" /> : <Icon d={d} size={18} className={danger ? 'text-danger' : ''} />}
      </span>
      <span className="flex-1 min-w-0">
        <strong className="block text-[15px] font-semibold">{title}</strong>
        {sub ? <span className="text-[12px] text-muted">{sub}</span> : null}
      </span>
      {trailing}
      {chevron ? <span aria-hidden="true" className="rtl-flip inline-block text-[13px] text-[#9aa5ba] flex-none">›</span> : null}
    </button>
  );
}
const Group = ({ title, children }: { title: ReactNode; children?: ReactNode }) => (
  <div>
    <div className="text-[12px] font-bold text-muted uppercase tracking-[.05em] mx-1 mb-1.5">{title}</div>
    <div className={cx(card, 'overflow-hidden')}>{children}</div>
  </div>
);

/** Technicien — Plus (account & settings) and — Changer d'organisation (?etat=organisation). */
export default function MorePage() {
  const { t } = useTranslation('technicien');
  const { t: tc } = useTranslation('common');
  const { lng } = useLanguage();
  const router = useRouter();
  const ctx = useRoleCtx();
  const [etat, setEtat] = useQueryParam('etat');
  const [data, setData] = useSlice('technicien');
  const [people] = useSlice('people');
  const [sites] = useSlice('sites');
  const me = people.find((p) => p.id === TECH_ID)!;
  const orgIds = me.orgIds || [me.orgId!];
  const [modal, setModal] = useState<string | null>(null); // profile | done | avail | docs | notif | lang | assistant | privacy | sessions | password
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);
  const close = () => setModal(null);
  const langName = LANGS.find((l) => l.code === lng);
  const orgName = (id: string) => ctx.orgs.find((o) => o.id === id)?.name || id;
  const nextAbsence = [...data.absences].sort((a, b) => a.date.localeCompare(b.date)).find((a) => a.date >= NOW_ISO.slice(0, 10));
  const logout = () => { notify.success(tc('header.signedOut')); router.push('/login'); };
  const human = () => notify.success(tc('ai.humanDone'));
  const setPref = (k: string, v: boolean) => { setData((s) => ({ ...s, prefs: { ...s.prefs, [k]: v } })); notify.success(tc('actions.saved')); };

  /* ───────────── ?etat=organisation : « Changer d'organisation » ───────────── */
  if (etat === 'organisation') {
    const info = orgIds.map((id) => {
      const mine = sitesInPerimeter('technicien', sites, people, TECH_ID, id).map((s) => s.id);
      const tasks = data.tasks.filter((x) => x.orgId === id && mine.includes(x.siteId));
      return { id, pending: tasks.filter((x) => x.status !== 'done').length, critical: tasks.filter((x) => x.severity === 'critical' && x.status !== 'done').length };
    });
    const choose = (id: string) => { if (id === ctx.org?.id) return; switchOrg(id); notify.success(t('org.switched', { name: orgName(id) })); };
    const join = () => { const o = acceptInvitation(); if (o) notify.success(t('org.joined', { name: o.name })); };
    const refuse = () => { const o = declineInvitation() as TechInvitation | null; if (o) notify.info(t('org.declined', { name: o.name })); };
    const rows: [key: string, label: string, danger?: boolean][] = [
      ['lang', `${t('more.language')} · ${langName?.label}`], ['profile', t('org.account')], ['notif', t('more.notifications')], ['sessions', t('org.sessions')], ['logout', t('org.logout'), true],
    ];
    return (
      <>
        <header className="tech-head text-white px-4 py-[22px] flex items-center gap-3">
          <span className="w-[52px] h-[52px] rounded-full bg-sun text-navy-2 flex items-center justify-center font-extrabold text-[18px] flex-none">{ctx.user.initials}</span>
          <div className="leading-[1.3]">
            <div className="font-extrabold text-[18px]">{ctx.user.name}</div>
            <div className="text-[13px] text-[#c8d3ea]">{t('org.sub', { count: orgIds.length })}</div>
          </div>
        </header>
        <div className="p-4 flex flex-col gap-3.5">
          <section className="glass p-4 flex flex-col gap-2.5">
            <h1 className="m-0 text-[17px] font-extrabold">{t('org.title')}</h1>
            <p className="m-0 text-[13px] text-muted leading-[19px]">{t('org.lead')}</p>
            <div role="radiogroup" aria-label={t('org.title')} className="flex flex-col gap-2.5">
              {info.map((o) => {
                const on = o.id === ctx.org?.id;
                return (
                  <label key={o.id} className={cx('flex gap-3 items-center rounded-2xl p-3.5 min-h-[44px] cursor-pointer', on ? 'border-2 border-brand bg-brand-soft' : 'border border-line bg-white')}>
                    <input type="radio" name="org" checked={on} onChange={() => choose(o.id)} className="w-[22px] h-[22px] m-0 accent-[#3f65ae]" />
                    <span className="flex-1 leading-[1.35]">
                      <span className="block font-bold">{orgName(o.id)}</span>
                      <span className="block text-[12px] text-ink-2">{t('org.exploitant')} : {TECH_ORGS[o.id]?.exploitant}</span>
                      <span className="block text-[12px] text-muted">{o.pending ? t('org.today', { count: o.pending }) : t('org.noTask')}</span>
                    </span>
                    {' '}{o.critical ? <span className="bg-danger text-white text-[11px] font-bold rounded-[10px] px-2 py-0.5">{t('org.critical', { count: o.critical })}</span> : null}
                  </label>
                );
              })}
            </div>
            {data.invitation ? (
              <>
                <div role="status" className="flex gap-2.5 items-start bg-brand-soft text-brand-dark rounded-[14px] p-3 text-[13px] leading-[19px]">
                  <span className="font-extrabold" aria-hidden="true">i</span>
                  <span><Trans t={t} i18nKey="org.invite" values={{ name: data.invitation.name }} components={{ b: <strong /> }} /></span>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={refuse} className="flex-1 h-11 rounded-[14px] border border-line bg-white font-semibold">{t('org.refuse')}</button>
                  <button type="button" onClick={join} className="flex-1 h-11 rounded-[14px] bg-brand text-white font-bold">{t('org.accept')}</button>
                </div>
              </>
            ) : null}
          </section>

          <nav aria-label={t('org.nav')} className="glass flex flex-col">
            {rows.map(([k, label, danger]) => (
              <button key={k} type="button" onClick={() => (k === 'logout' ? logout() : setModal(k))}
                className={cx('flex justify-between items-center px-4 min-h-[52px] border-b border-line last:border-b-0 font-semibold text-start w-full', danger ? 'text-danger' : 'text-ink')}>
                <span>{label}</span><span aria-hidden="true" className="rtl-flip inline-block text-muted">›</span>
              </button>
            ))}
          </nav>
          <button type="button" onClick={() => setEtat('')} className="self-center min-h-[44px] px-3 text-[13px] font-semibold text-brand">{t('org.back')}</button>
        </div>
        {renderModals()}
      </>
    );
  }

  /* ───────────── Plus ───────────── */
  return (
    <>
      <TechHeader kicker={t('more.kicker')} title={t('more.title')} />
      <div className="p-4 flex flex-col gap-3.5">
        <button type="button" onClick={() => setModal('profile')} className={cx(card, 'p-4 flex gap-3.5 items-center text-start w-full')}>
          <span className="w-14 h-14 rounded-full bg-sun text-navy-2 flex items-center justify-center font-extrabold text-[20px] flex-none">{ctx.user.initials}</span>
          <span className="flex-1 min-w-0">
            <strong className="text-[17px]">{data.profile.name}</strong>
            <span className="block text-[13px] text-muted">{tc('roles.technicien')} · <bdi dir="ltr">{data.profile.email}</bdi></span>
          </span>
          <span aria-hidden="true" className="rtl-flip inline-block text-[#9aa5ba]">›</span>
        </button>

        <Group title={t('more.work')}>
          <Row d={P.org} title={t('more.myOrg')} sub={`${ctx.org?.name} · ${t('more.change')}`} onClick={() => setEtat('organisation')} />
          <Row d={P.done} title={t('more.done')} sub={t('more.doneSub', { count: data.doneCount })} onClick={() => setModal('done')} />
          <Row d={P.cal} title={t('more.availability')} sub={nextAbsence ? t('more.absent', { date: ddmm(nextAbsence.date) }) : t('more.noAbsence')} onClick={() => setModal('avail')} />
          <Row d={P.doc} title={t('more.docs')} sub={t('more.docsSub')} onClick={() => setModal('docs')} />
        </Group>

        <Group title={t('more.app')}>
          <Row d={P.bell} title={t('more.notifications')} sub={t('more.notificationsSub')} onClick={() => setModal('notif')} />
          <Row d={P.lang} title={t('more.language')} sub={langName?.label} trailing={<span className="text-[13px] text-muted">{langName?.short} ›</span>} chevron={false} onClick={() => setModal('lang')} />
          <Row d={P.down} title={t('more.offline')} sub={t('more.offlineSub', { time: data.prefs.offlineAt })} pressed={data.prefs.offline} chevron={false} onClick={() => setPref('offline', !data.prefs.offline)}
            trailing={<span aria-hidden="true" className={cx('relative inline-flex flex-none w-[44px] h-[26px] rounded-[13px] transition-colors', data.prefs.offline ? 'bg-ok' : 'bg-[#d5dcea]')}><span className={cx('absolute top-[3px] w-5 h-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.2)] transition-all', data.prefs.offline ? 'start-[21px]' : 'start-[3px]')} /></span>} />
        </Group>

        <Group title={t('more.help')}>
          <Row img="/img/assistant-mascot.svg" title={t('more.assistant')} sub={t('more.assistantSub')} onClick={() => setModal('assistant')} />
          <Row d={P.chat} title={t('more.human')} sub={t('more.humanSub')} onClick={human} />
          <Row d={P.shield} title={t('more.privacy')} onClick={() => setModal('privacy')} />
        </Group>

        <div className={cx(card, 'overflow-hidden')}><Row d={P.out} title={t('more.logout')} danger chevron={false} onClick={logout} /></div>
        <div className="text-center text-[12px] text-muted">{t('more.version', { version: '1.4.0' })}</div>
      </div>
      {renderModals()}
    </>
  );

  /* modals shared by both views */
  function renderModals() {
    return (
      <>
        <LanguageModal open={modal === 'lang'} onClose={close} />
        <PasswordModal open={modal === 'password'} onClose={close} />
        <ProfileModal open={modal === 'profile'} onClose={close} profile={data.profile} title={t('org.account')} onPassword={() => setModal('password')}
          onSave={(v) => setData((s) => ({ ...s, profile: { ...s.profile, ...v } }))} />
        <SessionsModal open={modal === 'sessions'} onClose={close} sessions={data.sessions}
          onRevoke={(id) => setData((s) => ({ ...s, sessions: s.sessions.filter((x) => x.id !== id) }))}
          onRevokeOthers={() => setData((s) => ({ ...s, sessions: s.sessions.filter((x) => x.current) }))} />

        <Modal open={modal === 'done'} onClose={close} size="sm" title={t('more.done')} subtitle={t('more.doneSub', { count: data.doneCount })} footer={<PBtn onClick={close}>{tc('actions.close')}</PBtn>}>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {data.doneThisMonth.map((d) => (
              <li key={d.id} className="flex items-center gap-3 bg-white border border-line rounded-[14px] px-3.5 py-3">
                <span className="flex-1 leading-[1.35]">
                  <span className="block font-bold text-[14px]">{t(d.titleKey)}</span>
                  <span className="text-[12px] text-muted">{sites.find((s) => s.id === d.siteId)?.name} · <bdi>{dmy(d.date)}</bdi></span>
                </span>
                <span className="text-ok font-bold" aria-hidden="true">✓</span>
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-muted mt-3 mb-0">{t('more.doneMore', { shown: data.doneThisMonth.length, count: data.doneCount })}</p>
        </Modal>

        <AvailabilityModal open={modal === 'avail'} onClose={close} />

        <Modal open={modal === 'docs'} onClose={close} size="sm" title={t('more.docs')} footer={<PBtn onClick={close}>{tc('actions.close')}</PBtn>}>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {data.docs.map((d) => (
              <li key={d.id} className="flex items-center gap-3 bg-white border border-line rounded-[14px] px-3.5 py-3">
                <Icon d={P.doc} size={20} className="text-brand flex-none" />
                <span className="flex-1 leading-[1.35]"><span className="block font-bold text-[14px]">{t(d.titleKey)}</span><span className="text-[12px] text-muted"><bdi>{d.size}</bdi></span></span>
                <Button variant="secondary" size="sm" className="!min-h-[44px]" onClick={() => { downloadText(`${d.id}.txt`, `${t(d.titleKey)}\n\n${t('docs.placeholder')}`); notify.success(t('docs.downloaded', { name: t(d.titleKey) })); }}>{t('docs.download')}</Button>
              </li>
            ))}
          </ul>
        </Modal>

        <Modal open={modal === 'notif'} onClose={close} size="sm" title={t('more.notifications')} footer={<PBtn onClick={close}>{tc('actions.close')}</PBtn>}>
          <div className="flex flex-col">
            {([['notifCritical', 'notif.critical'], ['notifTasks', 'notif.tasks']] satisfies [keyof TechnicienState['prefs'], string][]).map(([k, key]) => (
              <div key={k} className="flex items-center justify-between gap-3 min-h-[52px] border-b border-line last:border-b-0">
                <span className="leading-[1.35]"><span className="block font-semibold text-[14px]">{t(`${key}.title`)}</span><span className="text-[12px] text-muted">{t(`${key}.sub`)}</span></span>
                <Toggle checked={data.prefs[k]} onChange={(v) => setPref(k, v)} label={t(`${key}.title`)} />
              </div>
            ))}
          </div>
        </Modal>

        <Modal open={modal === 'assistant'} onClose={close} size="sm" title={t('more.assistant')} footer={<PBtn onClick={close}>{tc('actions.close')}</PBtn>}>
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[13px] text-muted">{tc('ai.noAction')}</p>
            <PBtn onClick={human}>{tc('ai.human')}</PBtn>
            <AssistantChat tone="light" pending={pending} onSend={sendChat} suggestions={[t('assistant.suggest1'), t('assistant.suggest2')]}
              messages={data.chat.map((m) => ({ id: m.id!, from: m.from, node: m.key ? t(m.key) : m.text }))}
              labels={{ question: t('assistant.question'), placeholder: t('assistant.placeholder'), send: t('assistant.send'), typing: t('assistant.typing'), log: t('assistant.log'), suggestions: t('assistant.suggestions') }} />
          </div>
        </Modal>

        <Modal open={modal === 'privacy'} onClose={close} size="sm" title={t('more.privacy')} footer={<PBtn onClick={close}>{tc('actions.close')}</PBtn>}>
          <div className="flex flex-col gap-3 text-[14px] leading-[1.45]">
            {[1, 2, 3].map((n) => <p key={n} className="m-0">{t(`privacy.p${n}`)}</p>)}
          </div>
        </Modal>
      </>
    );
  }

  function sendChat(text: string) {
    const id = `tm${Date.now()}`;
    update('technicien', (s) => ({ ...s, chat: [...s.chat, { id, from: 'user', text }] }));
    setPending(true);
    timer.current = setTimeout(() => {
      update('technicien', (s) => ({ ...s, chat: [...s.chat, { id: `${id}a`, from: 'ai', ...techAnswer(text) }] }));
      setPending(false);
    }, 600);
  }
}

/** « Mes disponibilités » : planned absences, add / remove */
function AvailabilityModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation('technicien');
  const { t: tc } = useTranslation('common');
  const [data, setData] = useSlice('technicien');
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { date: '', reason: 'leave' } });
  const today = NOW_ISO.slice(0, 10);
  const list = [...data.absences].sort((a, b) => a.date.localeCompare(b.date));
  const add = ({ date, reason }: { date: string; reason: string }) => {
    setData((s) => ({ ...s, absences: [...s.absences, { id: `a${Date.now()}`, date, reasonKey: `availability.reasons.${reason}` }] }));
    notify.success(t('availability.added', { date: ddmm(date) }));
    reset({ date: '', reason });
  };
  return (
    <Modal open={open} onClose={onClose} size="sm" title={t('more.availability')} footer={<PBtn onClick={onClose}>{tc('actions.close')}</PBtn>}>
      <div className="flex flex-col gap-3.5">
        {list.length === 0 ? <EmptyState icon="cal" title={t('availability.none')} className="!py-4" /> : (
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {list.map((a) => (
              <li key={a.id} className="flex items-center gap-3 bg-white border border-line rounded-[14px] px-3.5 py-2.5">
                <span className="flex-1 leading-[1.35]"><span className="block font-bold text-[14px]">{t('more.absent', { date: ddmm(a.date) })}</span><span className="text-[12px] text-muted">{t(a.reasonKey)}</span></span>
                <button type="button" className="min-h-[44px] px-2 text-[13px] font-bold text-danger" aria-label={t('availability.removeAria', { date: ddmm(a.date) })}
                  onClick={() => { setData((s) => ({ ...s, absences: s.absences.filter((x) => x.id !== a.id) })); notify.success(t('availability.removed')); }}>{t('availability.remove')}</button>
              </li>
            ))}
          </ul>
        )}
        <form noValidate onSubmit={handleSubmit(add)} className="flex flex-col gap-3 border-t border-line pt-3.5">
          <PField label={t('availability.date')} error={errors.date?.message}>
            {(p) => <input type="date" min={today} className="field" {...p} {...register('date', { required: tc('form.required'), validate: (v) => v >= today || t('availability.past') })} />}
          </PField>
          <PField label={t('availability.reason')}>
            {(p) => <select className="field" {...p} {...register('reason')}>{['leave', 'training', 'other'].map((k) => <option key={k} value={k}>{t(`availability.reasons.${k}`)}</option>)}</select>}
          </PField>
          <Button type="submit" write>{t('availability.add')}</Button>
        </form>
      </div>
    </Modal>
  );
}
