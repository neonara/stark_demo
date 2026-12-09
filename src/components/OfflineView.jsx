'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { LogoMark } from '@/components/shell/Brand';

/** /offline — precached; shown by the service worker when a page cannot be fetched. */
export default function OfflineView() {
  const { t } = useTranslation();
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="glass max-w-[480px] w-full p-10 text-center flex flex-col items-center gap-3">
        <LogoMark />
        <span aria-hidden="true" className="w-14 h-14 rounded-full bg-warn-soft text-warn-ink flex items-center justify-center text-[26px]">⏻</span>
        <h1 className="m-0 text-[24px] font-bold">{t('offline.title')}</h1>
        <p className="m-0 text-[14px] text-ink-2">{t('offline.body')}</p>
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>{t('offline.retry')}</button>
          <Link href="/login" className="btn btn-secondary">{t('offline.login')}</Link>
        </div>
      </div>
    </main>
  );
}
