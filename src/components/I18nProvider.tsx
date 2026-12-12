'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n, { LANGS, STORAGE_KEY, dirOf } from '@/lib/i18n';

const LangCtx = createContext<{ lng: string; dir: string; setLanguage: (code: string) => void }>({ lng: 'fr', dir: 'ltr', setLanguage: () => {} });
export const useLanguage = () => useContext(LangCtx);

function apply(lng: string) {
  document.documentElement.lang = lng;
  document.documentElement.dir = dirOf(lng);
  document.body.classList.toggle('rtl', lng === 'ar');
}

/** the chosen language is remembered (localStorage) and can be forced with ?lang=ar (deep links) */
export default function I18nProvider({ children }: { children?: ReactNode }) {
  const [lng, setLng] = useState('fr'); // same as the server render → no hydration mismatch

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    const saved = fromUrl || window.localStorage.getItem(STORAGE_KEY) || 'fr';
    const next = LANGS.some((l) => l.code === saved) ? saved : 'fr';
    if (fromUrl) window.localStorage.setItem(STORAGE_KEY, next);
    i18n.changeLanguage(next).then(() => { setLng(next); apply(next); });
  }, []);

  const setLanguage = useCallback((code: string) => {
    if (!LANGS.some((l) => l.code === code)) return;
    window.localStorage.setItem(STORAGE_KEY, code);
    i18n.changeLanguage(code).then(() => { setLng(code); apply(code); });
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <LangCtx.Provider value={{ lng, dir: dirOf(lng), setLanguage }}>{children}</LangCtx.Provider>
    </I18nextProvider>
  );
}

/** inline script (runs before paint): avoids a flash of LTR for Arabic users */
export const langBootScript = `(function(){try{var q=new URLSearchParams(location.search).get('lang');var l=q||localStorage.getItem('${STORAGE_KEY}')||'fr';if(l==='ar'||l==='en'||l==='fr'){document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';}}catch(e){}})();`;
