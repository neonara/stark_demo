import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SerwistProvider } from '@serwist/turbopack/react';
import Providers from '@/components/Providers';
import SwRegister from '@/components/SwRegister';
import { langBootScript } from '@/components/I18nProvider';

const APP = 'STARK Renewable Energy';

// dev only, inline so it runs before any chunk: drop a service worker (and its caches) left by an earlier production
// build on this origin — it keeps serving old JS and causes « Hydration failed ». Reloads once if it was in control.
const devCleanScript = `(function(){var n=navigator;if(!n.serviceWorker)return;var c=!!n.serviceWorker.controller;n.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister();}));}).then(function(){return window.caches?caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}):0;}).then(function(){if(c)location.reload();}).catch(function(){});})();`;

export const metadata: Metadata = {
  applicationName: 'STARK',
  title: { default: APP, template: '%s · STARK' },
  description: 'Pilotez vos installations solaires en toute clarté.',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'STARK' },
  formatDetection: { telephone: false },
  icons: { icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }] },
  other: { 'mobile-web-app-capable': 'yes' },
};
export const viewport: Viewport = { themeColor: '#15264a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
        {process.env.NODE_ENV !== 'production' ? <script dangerouslySetInnerHTML={{ __html: devCleanScript }} /> : null}
      </head>
      <body>
        <SerwistProvider swUrl="/serwist/sw.js" register={false} disable={process.env.NODE_ENV !== 'production'}>
          <SwRegister />
          <Providers>{children}</Providers>
        </SerwistProvider>
      </body>
    </html>
  );
}
