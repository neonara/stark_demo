import { notFound } from 'next/navigation';
import { allStaticParams, resolve } from '@/screens/registry';
import ScreenHost from '@/screens/ScreenHost';
import fr from '@/locales/fr/common.json';

// unknown page → real 404
export const dynamicParams = false;
export function generateStaticParams() { return allStaticParams(); }

const lookup = (key) => key.split('.').reduce((o, k) => (o ? o[k] : undefined), fr);

export async function generateMetadata({ params }) {
  const { role, slug = [] } = await params;
  const r = resolve(role, slug);
  return { title: r ? lookup(r.entry.title) || 'STARK' : 'Page introuvable' };
}

export default async function Page({ params }) {
  const { role, slug = [] } = await params; // Next 16: params is a Promise
  const r = resolve(role, slug);
  if (!r) notFound();
  // a (dynamic) screen component cannot be passed as a prop to a client component: render it here
  const Screen = r.Component;
  if (Screen) return <Screen role={role} params={r.params} />;
  return <ScreenHost role={role} path={r.entry.path} title={r.entry.title} params={r.params} />;
}
