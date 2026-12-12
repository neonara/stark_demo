'use client';
// Tiny URL-query state (no Suspense needed, SSR-safe): ?etat=vide, ?vue=carte, ?onglet=…
import { useCallback, useSyncExternalStore } from 'react';

const EVT = 'stark:query';
// Next's router navigates with history.pushState/replaceState (no popstate): notify subscribers too,
// so a <Link> to the same route with another ?query (e.g. the « Plus » tab while ?etat=organisation) re-renders.
let patched = false;
function patchHistory() {
  if (patched || typeof window === 'undefined') return;
  patched = true;
  for (const m of ['pushState', 'replaceState'] satisfies (keyof History)[]) {
    const orig = window.history[m];
    window.history[m] = function patchedState(this: History, ...a: Parameters<History['pushState']>) { const r = orig.apply(this, a); setTimeout(() => window.dispatchEvent(new Event(EVT)), 0); return r; }; // async: Next calls pushState inside useInsertionEffect (no updates allowed there)
  }
}
const subscribe = (cb: () => void) => {
  patchHistory();
  window.addEventListener('popstate', cb);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener('popstate', cb); window.removeEventListener(EVT, cb); };
};
const snap = () => window.location.search;

export function useQuery(): string {
  return useSyncExternalStore(subscribe, snap, () => '');
}
/** [value, setValue] for one query param; value is '' when absent */
export function useQueryParam(name: string, fallback = ''): [string, (v: string | null | undefined) => void] {
  const search = useQuery();
  const value = new URLSearchParams(search).get(name) ?? fallback;
  const set = useCallback((v: string | null | undefined) => {
    const u = new URL(window.location.href);
    if (v === null || v === undefined || v === '' || v === fallback) u.searchParams.delete(name); else u.searchParams.set(name, v);
    window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash);
    window.dispatchEvent(new Event(EVT));
  }, [name, fallback]);
  return [value, set];
}
