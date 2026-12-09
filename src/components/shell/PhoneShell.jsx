'use client';
import { useRoleCtx } from '@/lib/session';
import { ROLES } from '@/config/roles';
import BottomTabs from './BottomTabs';
import InstallPrompt from './InstallPrompt';
import { cx } from '@/components/ui/cx';

/**
 * Phone shell (Technicien: light glass · Client: dark glass). max-width 440 px, bottom tabs,
 * install prompt. Pages provide their own hero/header (see PhoneHeader) inside <children>.
 */
export default function PhoneShell({ children }) {
  const ctx = useRoleCtx();
  const dark = ROLES[ctx.role].theme === 'dark';
  return (
    <div className={cx('relative mx-auto max-w-phone min-h-screen overflow-x-clip', dark ? 'app-dark client-bg text-white shadow-dock' : 'tech-bg')}>
      <InstallPrompt tone={dark ? 'dark' : 'light'} />
      <main id="contenu" tabIndex={-1} className={cx('flex flex-col', dark ? 'px-4 pt-[22px] pb-[120px] gap-3.5' : 'pb-[96px]')}>{children}</main>
      <BottomTabs />
    </div>
  );
}
