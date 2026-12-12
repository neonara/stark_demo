import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allStaticParams, resolve } from '@/screens/registry';
import ScreenHost from '@/screens/ScreenHost';
import fr from '@/locales/fr/common.json';
import type { RoleId } from '@/types/roles';

type PageParams = { params: Promise<{ role: string; slug?: string[] }> };

// unknown page → real 404
export const dynamicParams = false;
export function generateStaticParams() { return allStaticParams(); }

const lookup = (key: string): string | undefined => key.split('.').reduce<any>((o, k) => (o ? o[k] : undefined), fr);

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { role, slug = [] } = await params;
  const r = resolve(role as RoleId, slug);
  return { title: r ? lookup(r.entry.title) || 'STARK' : 'Page introuvable' };
}

export default async function Page({ params }: PageParams) {
  const { role, slug = [] } = await params; // Next 16: params is a Promise
  const r = resolve(role as RoleId, slug);
  if (!r) notFound();
  // a (dynamic) screen component cannot be passed as a prop to a client component: render it here
  const Screen = r.Component;
  if (Screen) return <Screen role={role as RoleId} params={r.params} />;
  return <ScreenHost role={role as RoleId} path={r.entry.path} title={r.entry.title} params={r.params} />;
}
