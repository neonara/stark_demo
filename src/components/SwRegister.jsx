'use client';
import { useEffect } from 'react';

/**
 * Registers the Serwist service worker (production only; in dev it removes any stale one) and swallows a failed registration:
 * @serwist/window throws "reading 'waiting'" when the browser refuses the worker (private mode,
 * service workers disabled by policy…). The app must keep working without it.
 * <SerwistProvider register={false}> creates window.serwist; this component calls register() safely.
 */
export default function SwRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    if (process.env.NODE_ENV !== 'production') {
      // dev: a worker left by an earlier production build on this origin keeps serving old JS chunks
      // (→ « Hydration failed » against the fresh server HTML). Drop it and its caches; reload once if it was in control.
      const controlled = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .then(() => ('caches' in window ? caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))) : null))
        .then(() => { if (controlled) window.location.reload(); })
        .catch(() => { /* ignore */ });
      return;
    }
    try {
      const done = window.serwist?.register?.();
      if (done && typeof done.catch === 'function') done.catch(() => { /* offline mode unavailable, nothing to do */ });
    } catch { /* ignore */ }
  }, []);
  return null;
}
