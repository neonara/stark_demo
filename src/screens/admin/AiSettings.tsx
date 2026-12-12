'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AiAnswer, Badge, Button, Card, Drawer, EmptyState, Toggle, notify, useWriteProps } from '@/components/ui';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { logAudit } from '@/mocks/audit';
import { AI_CONVERSATIONS, AI_STATS } from '@/mocks/admin';
import { fmtNum } from '@/lib/format';
import { PageHead, TopTile } from '@/screens/logs/parts';
import type { RoleId } from '@/types/roles';

const ROLE_ROWS: RoleId[] = ['admin', 'exploitant', 'technicien', 'installateur', 'client'];
const LANGS: [string, string][] = [['fr', 'Français'], ['ar', 'العربية'], ['en', 'English']];
const FIXED = ['generated', 'verify', 'human', 'noAction'];

function LangPill({ code, label, on, onPick }: { code: string; label: string; on: boolean; onPick: (code: string, label: string) => void }) {
  const w = useWriteProps(true);
  return (
    <button type="button" lang={code} aria-pressed={on} onClick={() => onPick(code, label)} {...w}
      className={`min-h-[40px] px-3.5 rounded-field text-[14px] font-semibold border disabled:opacity-50 disabled:cursor-not-allowed ${on ? 'bg-brand text-white border-brand' : 'bg-white text-ink border-line'}`}>{label}</button>
  );
}

/** Admin client › IA de mon organisation (W7): write controls (toggles, language) + fixed rules imposed by STARK (always on, disabled). */
export default function AiSettings() {
  const { t } = useTranslation('admin');
  const { t: tc } = useTranslation();
  const ctx = useRoleCtx();
  const [s, setS] = useSlice('aiSettings');
  const [recent, setRecent] = useState(false);
  const actor = ctx?.user?.name || 'Sana Ferchichi';
  const log = (detail: string) => logAudit({ actor, role: 'admin', action: '#parametre', target: t('ai.audit.object'), detail });
  const onOff = (v: boolean) => t(v ? 'ai.audit.on' : 'ai.audit.off');

  const setMain = (v: boolean) => {
    setS({ ...s, enabled: v });
    notify.success(t(v ? 'ai.toast.on' : 'ai.toast.off', { label: t('ai.access.enabled') }));
    log(t('ai.audit.toggle', { label: t('ai.access.enabled'), from: onOff(!v), to: onOff(v) }));
  };
  const setRole = (r: RoleId, v: boolean) => {
    setS({ ...s, roles: { ...s.roles, [r]: v } });
    notify.success(t(v ? 'ai.toast.on' : 'ai.toast.off', { label: t(`ai.access.${r}`) }));
    log(t('ai.audit.toggle', { label: t(`ai.access.${r}`), from: onOff(!v), to: onOff(v) }));
  };
  const setLang = (code: string, label: string) => {
    if (code === s.lang) return;
    setS({ ...s, lang: code });
    notify.success(t('ai.toast.lang', { lang: label }));
    log(t('ai.audit.lang', { lang: label }));
  };
  const row = 'flex gap-3.5 items-center py-3 border-b border-ink/[.08]';

  return (
    <>
      <PageHead title={tc('nav.admin.ai')} tag="W7" sub={t('ai.sub')} />
      <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
        <TopTile color="#3f65ae" label={t('ai.stats.questions')} value={fmtNum(AI_STATS.questions, 0)} sub={t('ai.stats.questionsSub', { count: AI_STATS.users })} />
        <TopTile color="#f6c344" label={t('ai.stats.handed')} value={AI_STATS.handed} sub={t('ai.stats.handedSub', { pct: AI_STATS.handedPct })} />
        <TopTile color="#7f64c5" label={t('ai.stats.refused')} value={AI_STATS.refusedClients} sub={t('ai.stats.refusedSub', { count: AI_STATS.totalClients })} />
      </div>
      <div className="flex flex-wrap gap-5 items-start">
        <div className="flex-[3_1_560px] min-w-0 flex flex-col gap-5">
          <Card className="!p-[22px]">
            <h2 className="m-0 mb-3 text-[17px] font-bold">{t('ai.access.title')}</h2>
            <div className={row}>
              <div className="flex-1"><div className="font-bold">{t('ai.access.enabled')}</div><div className="text-[12px] text-muted-design">{t('ai.access.enabledSub')}</div></div>
              <Toggle write checked={s.enabled} onChange={setMain} label={t('ai.access.enabled')} />
            </div>
            {ROLE_ROWS.map((r) => (
              <div key={r} className={row}>
                <div className="flex-1"><div className="font-bold">{t(`ai.access.${r}`)}</div><div className="text-[12px] text-muted-design">{t(`ai.access.${r}Sub`)}</div></div>
                <Toggle write disabled={!s.enabled} checked={s.enabled && s.roles[r]} onChange={(v) => setRole(r, v)} label={t(`ai.access.${r}`)} />
              </div>
            ))}
            {!s.enabled ? <p className="m-0 mt-2 text-[12px] text-muted">{t('ai.access.disabledHint')}</p> : null}
          </Card>
          <Card className="!p-[22px]">
            <h2 className="m-0 mb-3 text-[17px] font-bold">{t('ai.fixed.title')}</h2>
            {FIXED.map((k) => (
              <div key={k} className={row}>
                <div className="flex-1"><div className="font-bold">{t(`ai.fixed.${k}`)}</div>{k === 'noAction' ? <div className="text-[12px] text-muted-design">{t('ai.fixed.noActionSub')}</div> : null}</div>
                <span className="text-[11px] text-muted-design">{t('ai.fixed.imposed')}</span>
                <Toggle checked disabled onChange={() => {}} label={t(`ai.fixed.${k}`)} className="!opacity-60" />
              </div>
            ))}
          </Card>
        </div>
        <div className="flex-[2_1_360px] min-w-0 flex flex-col gap-5">
          <Card className="!p-[22px] flex flex-col gap-3.5">
            <div className="flex gap-3.5 items-center">
              <img src="/img/assistant-mascot.svg" alt="" width="76" className="w-[76px] h-auto flex-none" />
              <div><h2 className="m-0 text-[15px] font-bold">{t('ai.reads.title')}</h2><div className="text-[12px] text-muted-design">{t('ai.reads.only')}</div></div>
            </div>
            <ul className="m-0 ps-5 text-[13px] leading-[22px]">{['i1', 'i2', 'i3', 'i4'].map((k) => <li key={k}>{t(`ai.reads.${k}`)}</li>)}</ul>
            <Button variant="secondary" className="self-start" onClick={() => setRecent(true)}>{t('ai.reads.recent')}</Button>
          </Card>
          <Card className="!p-[22px] flex flex-col gap-3">
            <h2 className="m-0 text-[17px] font-bold">{t('ai.lang.title')}</h2>
            <div role="group" aria-label={t('ai.lang.group')} className="flex gap-2">{LANGS.map(([c, l]) => <LangPill key={c} code={c} label={l} on={s.lang === c} onPick={setLang} />)}</div>
            <div className="text-[12px] text-muted-design">{t('ai.lang.hint')}</div>
          </Card>
        </div>
      </div>

      <Drawer open={recent} onClose={() => setRecent(false)} title={t('ai.drawer.title')} subtitle={t('ai.drawer.sub')} width={480}>
        <div className="flex flex-col gap-4 px-6 py-4">
          {AI_CONVERSATIONS.length ? AI_CONVERSATIONS.map((c) => (
            <div key={c.id} className="flex flex-col gap-2">
              <div className="flex justify-between items-center gap-2 flex-wrap">
                <span className="text-[12px] text-muted"><bdi>{t('ai.drawer.by', { name: c.user, when: c.at })}</bdi></span>
                {c.handed ? <Badge tone="warn">{t('ai.drawer.handed')}</Badge> : null}
              </div>
              <div className="text-[14px] font-semibold">{t(`ai.drawer.conv.${c.q}`)}</div>
              <AiAnswer>{t(`ai.drawer.conv.${c.a}`)}</AiAnswer>
            </div>
          )) : <EmptyState title={t('ai.drawer.empty')} />}
        </div>
      </Drawer>
    </>
  );
}
