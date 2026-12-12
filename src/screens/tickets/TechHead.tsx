'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { LogoMark } from '@/components/shell/Brand';
import { useRoleCtx } from '@/lib/session';

/** Technician hero header (logo · organisation picker · avatar) — « tech-head » of the design */
type TechHeadProps = { children?: ReactNode; className?: string };
export default function TechHead({ children, className = '' }: TechHeadProps) {
  const { t } = useTranslation('tickets');
  const ctx = useRoleCtx();
  return (
    <header className={`tech-head text-white px-4 pt-5 pb-[18px] flex flex-col gap-3.5 ${className}`}>
      <div className="flex items-center gap-2.5">
        <LogoMark width={36} height={28} className="flex-none" />
        <Link href="/v2/technicien/plus?etat=organisation"
          className="flex-1 flex items-center gap-1.5 !text-white no-underline bg-white/10 rounded-chip px-3 py-2 text-[13px] font-semibold min-h-touch">
          {ctx.org?.name} <span className="opacity-70" aria-hidden="true">▾</span>
        </Link>
        <span aria-hidden="true" className="w-10 h-10 rounded-full bg-sun text-navy-2 flex items-center justify-center font-extrabold flex-none">{ctx.user?.initials}</span>
      </div>
      {children}
    </header>
  );
}
