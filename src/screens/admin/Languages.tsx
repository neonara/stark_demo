'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Icon, notify } from '@/components/ui';
import { useLanguage } from '@/components/I18nProvider';
import { LANGS } from '@/lib/i18n';
import { RTL_PREVIEW_BARS } from '@/mocks/admin';
import type { Lang } from '@/types/common';

const RULES = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'];
const NAMES: Record<Lang, string> = { fr: 'Français', ar: 'العربية', en: 'English' };

/**
 * Admin client › Langues et sens d'écriture — spec page reproduced from the design.
 * The language selector demos are live (they switch the real UI language); the Arabic preview is REAL RTL
 * (dir="rtl" lang="ar", logical properties, chart axis kept LTR, units isolated).
 */
export default function Languages() {
  const { t } = useTranslation('admin');
  const ar = (k: string) => t(`lang.preview.${k}`, { lng: 'ar' });
  const { lng, setLanguage } = useLanguage();
  const [open, setOpen] = useState(true);
  const pick = (code: Lang) => { setLanguage(code); notify.success(t('lang.pick', { lang: NAMES[code] })); };
  const hint: Record<Lang, string | null> = { fr: null, ar: t('lang.arabicRtl'), en: t('lang.english') };
  const kpis = [['prod', '#3f65ae', '211,0'], ['self', '#168760', '84,6'], ['inj', '#7f64c5', '126,4'], ['steg', '#c3454e', '54,6']];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="m-0 text-[34px] leading-[42px] font-extrabold">{t('lang.title')}</h1>
        <p className="mt-1.5 mb-0 text-[16px] text-ink-2 max-w-[820px]">{t('lang.intro')}</p>
      </div>
      <div className="flex flex-wrap gap-5 items-start">
        <Card className="flex-[1_1_360px] !p-6 flex flex-col gap-4">
          <h2 className="m-0 text-[17px] font-bold">{t('lang.switcher')} <code className="text-[14px]">LanguageSwitcher</code></h2>
          <div className="text-[12px] text-th">{t('lang.desktopBar')}</div>
          <div className="flex flex-col items-start gap-2">
            <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="h-10 px-3 border-2 border-brand rounded-field bg-white text-[13px] font-semibold flex items-center gap-1.5">
              <Icon name="globe" size={16} />{LANGS.find((l) => l.code === lng)?.short} <span aria-hidden="true">{open ? '▴' : '▾'}</span>
            </button>
            {open ? (
              <div role="listbox" aria-label={t('lang.listLabel')} className="w-60 bg-white/[.92] backdrop-blur-[24px] border border-white/80 rounded-2xl shadow-[0_18px_55px_rgba(22,42,82,.16)] p-1.5 flex flex-col">
                {(['fr', 'ar', 'en'] satisfies Lang[]).map((c) => (
                  <button key={c} type="button" role="option" lang={c} aria-selected={lng === c} onClick={() => pick(c)}
                    className={`flex justify-between items-center px-3 py-2.5 rounded-chip text-start min-h-[44px] ${lng === c ? 'bg-brand-soft text-brand-dark font-bold' : ''}`}>
                    <span>{NAMES[c]}</span>{lng === c ? <span aria-hidden="true">✓</span> : <span className="text-[11px] text-muted-design font-normal">{hint[c]}</span>}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="text-[12px] text-th">{t('lang.mobileLogin')}</div>
          <div role="group" aria-label={t('lang.listLabel')} className="flex gap-1 p-1 rounded-2xl bg-navy-2 self-start">
            {(['fr', 'ar', 'en'] satisfies Lang[]).map((c) => (
              <button key={c} type="button" lang={c} aria-pressed={lng === c} onClick={() => pick(c)} className={`h-9 px-3.5 rounded-chip text-[13px] flex items-center min-w-touch ${lng === c ? 'bg-white text-navy-2 font-bold' : 'text-white'}`}>{NAMES[c]}</button>
            ))}
          </div>
          <p className="m-0 text-[12px] leading-[18px] text-th">{t('lang.ownLanguage')}</p>
        </Card>

        {/* ───── real RTL preview (always Arabic, whatever the UI language) ───── */}
        <section dir="rtl" lang="ar" aria-label={t('lang.previewLabel')} className="flex-[2_1_640px] min-w-0 rounded-card overflow-hidden shadow-[0_18px_55px_rgba(22,42,82,.11)] border border-white/70 flex flex-wrap bg-white/40" style={{ fontFamily: '"Noto Sans Arabic", Inter, sans-serif' }}>
          <nav aria-label={ar('nav')} className="flex-[0_0_200px] text-white px-2.5 py-[18px] flex flex-col gap-1" style={{ background: 'linear-gradient(rgba(13,24,50,.92), rgba(21,38,74,.84))' }}>
            <div dir="ltr" className="font-extrabold text-[20px] px-2.5 pb-3.5 text-end">STARK</div>
            {['dashboard', 'energy', 'sites', 'users', 'org'].map((k, i) => (
              <span key={k} className={`h-[38px] px-3 rounded-chip flex items-center ${i === 0 ? 'bg-brand font-bold' : 'text-white/[.82]'}`}>{ar(k)}</span>
            ))}
          </nav>
          <div className="flex-[1_1_380px] min-w-0 p-5 flex flex-col gap-3.5">
            <div className="flex justify-between items-center gap-2.5">
              <h3 className="m-0 text-[22px] font-extrabold">{ar('hello')}</h3>
              <span className="h-[34px] px-3 rounded-chip bg-white/70 border border-ink/10 flex items-center text-[12px] font-bold">{ar('langName')}</span>
            </div>
            <div className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
              {kpis.map(([k, c, v]) => (
                <div key={k} className="bg-white/70 rounded-2xl p-3 border-t-[3px]" style={{ borderTopColor: c }}>
                  <div className="text-[12px] text-ink-2">{ar(k)}</div>
                  <div className="text-[20px] font-extrabold"><span dir="ltr">{v} kWh</span></div>
                </div>
              ))}
            </div>
            <div className="bg-white/70 rounded-2xl p-3.5 flex flex-col gap-2">
              <div className="flex justify-between text-[13px] font-bold"><span>{ar('chartTitle')}</span><span className="text-brand rtl-flip-none">{ar('chartLink')}</span></div>
              <div dir="ltr" role="img" aria-label={ar('chartTitle')} className="flex items-end gap-2.5 h-[110px] border-b border-ink/10">
                {RTL_PREVIEW_BARS.map(([p, c], i) => (
                  <div key={i} className="flex-1 h-full flex items-end gap-[3px]"><span className="flex-1 rounded-t-[3px] bg-brand" style={{ height: `${p}%` }} /><span className="flex-1 rounded-t-[3px] bg-sun" style={{ height: `${c}%` }} /></div>
                ))}
              </div>
              <div dir="ltr" className="flex justify-between text-[10px] text-muted-design"><span>01/12</span><span>04/12</span><span>07/12</span></div>
            </div>
          </div>
        </section>
      </div>
      <Card className="!p-6">
        <h2 className="m-0 mb-3.5 text-[17px] font-bold">{t('lang.rulesTitle')}</h2>
        <ol className="m-0 p-0 list-none grid gap-x-7 gap-y-3 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {RULES.map((r, i) => (
            <li key={r} className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-brand-soft text-brand font-extrabold text-[12px] flex items-center justify-center flex-none">{i + 1}</span>
              <span className="leading-[1.45]"><strong className="block">{t(`lang.rules.${r}.t`)}</strong><span className="text-[13px] text-ink-2">{t(`lang.rules.${r}.d`)}</span></span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
