import type { Metadata } from 'next';
import OfflineView from '@/components/OfflineView';

export const metadata: Metadata = { title: 'Hors connexion' };
export default function Page() { return <OfflineView />; }
