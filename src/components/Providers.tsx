'use client';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import I18nProvider from './I18nProvider';
import '@/mocks';

export default function Providers({ children }: { children?: ReactNode }) {
  return (
    <I18nProvider>
      {children}
      <Toaster position="top-center" gutter={8} containerStyle={{ top: 16 }}
        toastOptions={{ duration: 4000, style: { background: '#fff', color: '#18233b', border: '1px solid #e3e8f1', borderRadius: 14, boxShadow: '0 18px 44px rgba(22,42,82,.18)', fontSize: 13, fontWeight: 600, maxWidth: 440 }, success: { iconTheme: { primary: '#168760', secondary: '#fff' } }, error: { iconTheme: { primary: '#c3454e', secondary: '#fff' } } }} />
    </I18nProvider>
  );
}
