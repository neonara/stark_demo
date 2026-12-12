'use client';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Sidebar from './Sidebar';
import Header from './Header';
import OrgBanner from './OrgBanner';

/** Desktop shell: sidebar + (header, organisation banner, main). Same flex layout as the design. */
export default function DesktopShell({ children }: { children?: ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="relative flex flex-wrap min-h-screen">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-[80] focus:bg-white focus:p-3 focus:rounded-lg">{t('nav.skip')}</a>
      <Sidebar />
      <div className="flex-[999_1_560px] min-w-0 flex flex-col">
        <Header />
        <OrgBanner />
        <main id="contenu" className="px-8 pt-6 pb-8 flex flex-col gap-5 max-w-page box-border w-full min-w-0 [&>*]:min-w-0" tabIndex={-1}>{children}</main>
      </div>
    </div>
  );
}
