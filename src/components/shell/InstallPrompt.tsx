'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '@/components/ui/Icon';
import { LogoMark } from './Brand';

const KEY = 'stark.install.dismissed';

// Chromium's install prompt event (not in lib.dom)
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

/**
 * « Installer l’application » prompt — only in the two phone apps (Technicien, Client).
 * Android/Chrome: uses the captured beforeinstallprompt. iOS Safari: shows the Share → Add to Home Screen hint.
 * Hidden when already installed (display-mode: standalone) or dismissed.
 */
export default function InstallPrompt({ tone = 'light' }: { tone?: string }) {
  const { t } = useTranslation();
  const [evt, setEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as Navigator & { standalone?: boolean }).standalone;
    const dismissed = window.localStorage.getItem(KEY) === '1';
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as Window & { MSStream?: unknown }).MSStream;
    setIos(isIos);
    setHidden(!!standalone || dismissed);
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as BeforeInstallPromptEvent); if (!standalone && !dismissed) setHidden(false); };
    const onInstalled = () => setHidden(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  if (hidden || (!evt && !ios)) return null;
  const dark = tone === 'dark';
  const install = async () => { if (!evt) return; evt.prompt(); await evt.userChoice; setEvt(null); setHidden(true); };
  const later = () => { window.localStorage.setItem(KEY, '1'); setHidden(true); };
  return (
    <section aria-label={t('pwa.title')} className={`mx-3 mt-3 rounded-[18px] p-3.5 flex gap-3 items-center ${dark ? 'glass-dark' : 'glass'}`}>
      <LogoMark width={36} height={28} className="flex-none" />
      <div className="flex-1 min-w-0 leading-snug">
        <strong className="block text-[14px]">{t('pwa.title')}</strong>
        <span className={`text-[12px] ${dark ? 'text-white/75' : 'text-muted'}`}>{ios && !evt ? t('pwa.ios') : t('pwa.body')}</span>
        <div className="flex gap-2 mt-2">
          {evt ? <button type="button" onClick={install} className="btn btn-primary btn-sm !min-h-[44px]">{t('pwa.install')}</button> : null}
          <button type="button" onClick={later} className={`btn btn-sm !min-h-[44px] ${dark ? '!bg-white/10 !text-white' : 'btn-secondary'}`}>{t('pwa.later')}</button>
        </div>
      </div>
      <button type="button" onClick={later} aria-label={t('actions.close')} className="min-w-touch min-h-touch flex items-center justify-center self-start"><Icon name="close" size={16} /></button>
    </section>
  );
}
