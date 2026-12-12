'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { LogoMark } from '@/components/shell/Brand';

/** 404 view in the design's style (glass card). The HTTP status is 404 (Next `notFound()`). */
export default function NotFoundView() {
  const { t } = useTranslation();
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="glass max-w-[480px] w-full p-10 text-center flex flex-col items-center gap-3">
        <LogoMark />
        <p className="m-0 text-[48px] font-extrabold text-brand leading-none"><bdi>404</bdi></p>
        <h1 className="m-0 text-[24px] font-bold">{t('notFound.title')}</h1>
        <p className="m-0 text-[14px] text-ink-2">{t('notFound.body')}</p>
        <Link href="/login" className="btn btn-primary mt-2">{t('notFound.home')}</Link>
      </div>
    </main>
  );
}
