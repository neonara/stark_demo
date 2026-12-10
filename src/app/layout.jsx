import './globals.css';
import { SerwistProvider } from '@serwist/turbopack/react';
import Providers from '@/components/Providers';
import SwRegister from '@/components/SwRegister';
import { langBootScript } from '@/components/I18nProvider';

const APP = 'STARK Renewable Energy';

export const metadata = {
  applicationName: 'STARK',
  title: { default: APP, template: '%s · STARK' },
  description: 'Pilotez vos installations solaires en toute clarté.',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'STARK' },
  formatDetection: { telephone: false },
  icons: { icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }] },
  other: { 'mobile-web-app-capable': 'yes' },
};
export const viewport = { themeColor: '#15264a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: langBootScript }} /></head>
      <body>
        <SerwistProvider swUrl="/serwist/sw.js" register={false} disable={process.env.NODE_ENV !== 'production'}>
          <SwRegister />
          <Providers>{children}</Providers>
        </SerwistProvider>
      </body>
    </html>
  );
}
