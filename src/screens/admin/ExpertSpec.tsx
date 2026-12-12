'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Card, Icon, Toggle, notify } from '@/components/ui';
import { useSlice } from '@/mocks/store';

const RULES = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'];
const PHASES = [['225,4', '1,13', '0,25', '0,96'], ['227,5', '1,05', '0,23', '0,95'], ['229,1', '1,07', '0,23', '0,94']];
const BETA = 'bg-brand-soft text-violet text-[10px] font-extrabold px-[7px] py-0.5 rounded-[10px]';
const SEC = 'm-0 text-[17px] font-bold';

function Beta() { const { t } = useTranslation('common'); return <span className={BETA}>{t('header.beta')}</span>; }

/**
 * Admin client › Mode expert — composants et règles (spec page of the design).
 * Switch demos are live (violet « expert » colour), the first-activation card really enables expert mode, the feedback form is interactive.
 */
export default function ExpertSpec() {
  const { t } = useTranslation('admin');
  const { t: tc } = useTranslation();
  const [prefs, setPrefs] = useSlice('prefs');
  const [demoOn, setDemoOn] = useState(true);
  const [phoneOn, setPhoneOn] = useState(false);
  const [text, setText] = useState(t('expert.fbSample'));
  const [thanks, setThanks] = useState(true);
  const [err, setErr] = useState(false);
  const violet = '!bg-violet';
  const enable = () => { setPrefs({ ...prefs, expert: true }); notify.info(tc('header.expertOnToast')); };
  const stay = () => { setPrefs({ ...prefs, expert: false }); notify.info(tc('header.expertOffToast')); };
  const send = () => {
    if (!text.trim()) { setErr(true); setThanks(false); return; }
    setErr(false); setThanks(true); notify.success(t('expert.fbThanks').replace('✓ ', ''));
  };

  return (
    <div className="flex flex-col gap-[22px]">
      <div>
        <h1 className="m-0 text-[34px] leading-[42px] font-extrabold flex items-center gap-3">{t('expert.title')} <span className="bg-brand-soft text-violet text-[12px] font-extrabold tracking-[.06em] px-2.5 py-1 rounded-chip">{tc('header.beta')}</span></h1>
        <p className="mt-1.5 mb-0 text-[16px] text-ink-2 max-w-[860px]">{t('expert.intro')}</p>
      </div>
      <div className="flex flex-wrap gap-5 items-start">
        <Card className="flex-[1_1_400px] !p-[22px] flex flex-col gap-4">
          <h2 className={SEC}>{t('expert.s1')}</h2>
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center bg-white rounded-field px-3.5 py-3"><span className="text-[12px] text-muted-design">{t('expert.off')}</span>
              <span className="flex items-center gap-2 text-[13px] font-semibold">{tc('header.expertMode')} <Beta /><Toggle checked={false} onChange={() => notify.info(t('expert.off'))} label={tc('header.expertEnable')} /></span></div>
            <div className="flex justify-between items-center bg-white rounded-field px-3.5 py-3"><span className="text-[12px] text-muted-design">{t('expert.on')}</span>
              <span className="flex items-center gap-2 text-[13px] font-semibold">{tc('header.expertMode')} <Beta /><Toggle checked={demoOn} onChange={setDemoOn} label={t('expert.onLabel')} className={demoOn ? violet : ''} /></span></div>
            <div className="bg-white rounded-field overflow-hidden"><div className="text-[12px] text-muted-design px-3.5 pt-2.5">{t('expert.phone')}</div>
              <div className="flex justify-between items-center px-3.5 py-2.5 border-t border-line mt-2"><span className="font-semibold text-[13px]">{tc('header.expertMode')} <Beta /></span><Toggle checked={phoneOn} onChange={setPhoneOn} label={tc('header.expertEnable')} className={phoneOn ? violet : ''} /></div></div>
          </div>
          <a href="#avis" className="block border-t-2 border-violet bg-brand-soft/80 rounded-b-chip px-3.5 py-2 text-end text-[12px] font-bold text-violet no-underline" onClick={() => document.getElementById('avis-text')?.focus()}>{t('expert.feedbackLink')}</a>
          <p className="m-0 text-[12px] text-th leading-[18px]">{t('expert.violetLine')}</p>
        </Card>

        <section className="flex-[1_1_420px] flex flex-col gap-3.5">
          <h2 className={SEC}>{t('expert.s2')}</h2>
          <div role="group" aria-label={t('expert.title')} className="bg-white/[.92] backdrop-blur-[24px] border border-white/80 rounded-[26px] p-6 shadow-[0_18px_55px_rgba(22,42,82,.16)] flex flex-col gap-3">
            <div className="flex items-center gap-3"><span className="w-11 h-11 rounded-full bg-brand-soft text-violet flex items-center justify-center"><Icon d="M22 12h-4l-3 9L9 3l-3 9H2" /></span><strong className="text-[18px]">{t('expert.title')}</strong><Beta /></div>
            <p className="m-0 leading-[22px]">{t('expert.dlgBody1')}</p>
            <p className="m-0 leading-[22px] text-th">{t('expert.dlgBody2')}</p>
            <div className="flex justify-end gap-2 flex-wrap">
              <button type="button" onClick={stay} className="h-[42px] px-4 rounded-field border border-line bg-white font-semibold whitespace-nowrap">{t('expert.stay')}</button>
              <Link href="/v2/admin/explorateur" onClick={enable} className="h-[42px] px-4 rounded-field bg-brand !text-white font-bold inline-flex items-center no-underline whitespace-nowrap">{t('expert.enable')}</Link>
            </div>
          </div>
          <h2 className={`${SEC} mt-1.5`}>{t('expert.s3')}</h2>
          <form id="avis" onSubmit={(e) => { e.preventDefault(); send(); }} className="bg-white/[.92] border border-white/80 rounded-[26px] p-[22px] shadow-[0_18px_55px_rgba(22,42,82,.12)] flex flex-col gap-2.5">
            <strong className="text-[16px]">{t('expert.fbTitle')}</strong>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold">{t('expert.fbLabel')}
              <textarea id="avis-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} aria-invalid={err || undefined} className="field !font-normal" />
            </label>
            {err ? <div role="alert" className="text-[12px] font-semibold text-danger">{t('expert.fbEmpty')}</div> : null}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => { setText(''); setThanks(false); setErr(false); }} className="h-10 px-3.5 rounded-field border border-line bg-white font-semibold">{t('expert.fbCancel')}</button>
              <button type="submit" className="h-10 px-3.5 rounded-field bg-brand text-white font-bold">{t('expert.fbSend')}</button>
            </div>
            {thanks ? <span role="status" className="self-start bg-ok-soft text-[#11684a] text-[12px] font-bold px-3 py-1.5 rounded-chip">{t('expert.fbThanks')}</span> : null}
          </form>
        </section>

        <section className="flex-[1_1_420px] flex flex-col gap-3.5">
          <h2 className={SEC}>{t('expert.s4')}</h2>
          <div className="bg-white/70 border border-violet/[.35] rounded-card p-[18px] shadow-card flex flex-col gap-2.5">
            <div className="flex justify-between items-center gap-2 flex-wrap"><strong className="flex items-center gap-2">{t('expert.techDetails')} <Beta /></strong>
              <Link href="/v2/admin/explorateur" className="text-[13px] font-bold !text-violet no-underline">{t('expert.openExplorer')}</Link></div>
            <span className="text-[12px] text-muted-design">{t('expert.lastMeasure')}</span>
            <div className="flex gap-6 text-[13px]"><span><span className="block text-[11px] text-muted-design">{t('expert.pProduced')}</span><strong><bdi>5,03 kW</bdi></strong></span><span><span className="block text-[11px] text-muted-design">{t('expert.pConsumed')}</span><strong><bdi>0,71 kW</bdi></strong></span></div>
            <table className="w-full border-collapse text-[13px]">
              <thead><tr className="text-[11px] text-muted-design text-start">{['thPhase', 'thVoltage', 'thCurrent', 'thActive', 'thPf'].map((k) => <th key={k} scope="col" className="py-1 text-start font-normal">{t(`expert.${k}`)}</th>)}</tr></thead>
              <tbody>{PHASES.map((p, i) => (
                <tr key={i} className="border-t border-line"><td className="py-1.5">{t('expert.phase', { n: i + 1 })}</td><td><bdi>{p[0]} V</bdi></td><td><bdi>{p[1]} A</bdi></td><td><bdi>{p[2]} kW</bdi></td><td><bdi>{p[3]}</bdi></td></tr>
              ))}</tbody>
            </table>
          </div>
          <h2 className={`${SEC} mt-1.5`}>{t('expert.s5')}</h2>
          <div className="rounded-card p-3 flex flex-col gap-1 text-white max-w-[280px]" style={{ background: 'linear-gradient(rgba(13,24,50,.92), rgba(21,38,74,.84))' }}>
            <span className="h-10 px-3 flex items-center text-white/80">{t('expert.menuOrg')}</span>
            <span className="h-10 px-3 flex items-center gap-2.5 rounded-chip bg-brand font-bold"><Icon name="data" size={18} />{t('expert.menuExplorer')}<span className="ms-auto text-[10px] opacity-70">β</span></span>
          </div>
          <p className="m-0 text-[12px] text-th">{t('expert.menuNote')}</p>
        </section>
      </div>
      <Card className="!p-[22px]">
        <h2 className="m-0 mb-3.5 text-[17px] font-bold">{t('expert.rulesTitle')}</h2>
        <ol className="m-0 p-0 list-none grid gap-x-7 gap-y-3 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {RULES.map((r, i) => (
            <li key={r} className="flex gap-3"><span className="w-7 h-7 rounded-full bg-brand-soft text-violet font-extrabold text-[12px] flex items-center justify-center flex-none">{i + 1}</span>
              <span className="leading-[1.45]"><strong className="block">{t(`expert.rules.${r}.t`)}</strong><span className="text-[13px] text-ink-2">{t(`expert.rules.${r}.d`)}</span></span></li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
