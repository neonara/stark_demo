'use client';
import { SessionProvider, useSession } from '@/lib/session';
import { ROLES } from '@/config/roles';
import DesktopShell from './DesktopShell';
import PhoneShell from './PhoneShell';

/** Picks the shell for a role and provides the session (user, org, read-only flag, perimeter). */
export default function RoleShell({ role, children }) {
  const session = useSession(role);
  const Shell = ROLES[role].shell === 'desktop' ? DesktopShell : PhoneShell;
  return <SessionProvider value={session}><Shell>{children}</Shell></SessionProvider>;
}
