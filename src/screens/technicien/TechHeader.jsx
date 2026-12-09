'use client';
// Hero header of the Technicien pages (design: .tech-head — logo, organisation pill, avatar, kicker + H1, optional stats).
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useRoleCtx } from '@/lib/session';
import { LogoMark } from '@/components/shell/Brand';

export const ORG_HREF = '/v2/technicien/plus?etat=organisation';

export default function TechHeader({ kicker, title, children }) {
  const { t } = useTranslation('technicien');
  const { org, user } = useRoleCtx();
  return (
    <header className="tech-head text-white px-4 pt-5 pb-[18px] flex flex-col gap-3.5">
      <div className="flex items-center gap-2.5">
        <LogoMark width={34} height={26} className="flex-none" />
        <Link href={ORG_HREF} aria-label={t('header.changeOrg', { name: org?.name })}
          className="flex-1 min-w-0 flex items-center gap-1.5 !text-white no-underline bg-white/10 rounded-xl px-3 py-2 min-h-[44px] text-[13px] font-semibold">
          <span className="truncate">{org?.name}</span> <span className="opacity-70" aria-hidden="true">▾</span>
        </Link>
        <span className="w-10 h-10 rounded-full bg-sun text-navy-2 flex items-center justify-center font-extrabold flex-none" aria-label={user.name}>{user.initials}</span>
      </div>
      <div>
        <div className="text-[13px] text-[#c8d3ea]">{kicker}</div>
        <h1 className="mt-0.5 mb-0 text-[26px] font-extrabold">{title}</h1>
      </div>
      {children}
    </header>
  );
}
