import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import RoleShell from '@/components/shell/RoleShell';
import { ROLE_IDS, isRole } from '@/config/roles';

// unknown role → real 404 (no dynamic rendering)
export const dynamicParams = false;
export function generateStaticParams() { return ROLE_IDS.map((role) => ({ role })); }

export default async function RoleLayout({ children, params }: { children: ReactNode; params: Promise<{ role: string }> }) {
  const { role } = await params; // Next 16: params is a Promise
  if (!isRole(role)) notFound();
  return <RoleShell role={role}>{children}</RoleShell>;
}
