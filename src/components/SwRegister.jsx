'use client';
import { useEffect } from 'react';

/**
 * Registers the Serwist service worker (production only) and swallows a failed registration:
 * @serwist/window throws "reading 'waiting'" when the browser refuses the worker (private mode,
 * service workers disabled by policy…). The app must keep working without it.
 * <SerwistProvider register={false}> creates window.serwist; this component calls register() safely.
 */
export default function SwRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    try {
      const done = window.serwist?.register?.();
      if (done && typeof done.catch === 'function') done.catch(() => { /* offline mode unavailable, nothing to do */ });
    } catch { /* ignore */ }
  }, []);
  return null;
}
