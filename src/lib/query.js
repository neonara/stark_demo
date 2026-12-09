'use client';
// Tiny URL-query state (no Suspense needed, SSR-safe): ?etat=vide, ?vue=carte, ?onglet=…
import { useCallback, useSyncExternalStore } from 'react';

const EVT = 'stark:query';
const subscribe = (cb) => {
  window.addEventListener('popstate', cb);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener('popstate', cb); window.removeEventListener(EVT, cb); };
};
const snap = () => window.location.search;

export function useQuery() {
  return useSyncExternalStore(subscribe, snap, () => '');
}
/** [value, setValue] for one query param; value is '' when absent */
export function useQueryParam(name, fallback = '') {
  const search = useQuery();
  const value = new URLSearchParams(search).get(name) ?? fallback;
  const set = useCallback((v) => {
    const u = new URL(window.location.href);
    if (v === null || v === undefined || v === '' || v === fallback) u.searchParams.delete(name); else u.searchParams.set(name, v);
    window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash);
    window.dispatchEvent(new Event(EVT));
  }, [name, fallback]);
  return [value, set];
}
