'use client';
// Tiny global store for mock data: named slices, subscribe/notify, no dependency.
//   defineSlice('tickets', seed)           // once, at module load (idempotent)
//   const [tickets, setTickets] = useSlice('tickets');
//   setTickets((list) => list.map(…))      // or setTickets(newValue)
//   update('tickets', fn) / read('tickets') // outside React (actions)
import { useSyncExternalStore } from 'react';

let state = {};
const seeds = {};
const subs = new Set();
const emit = () => subs.forEach((f) => f());
const clone = (v) => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));

export function defineSlice(name, seed) {
  if (!(name in state)) { state = { ...state, [name]: clone(seed) }; seeds[name] = clone(seed); }
  return name;
}
export const read = (name) => state[name];
export function update(name, fnOrValue) {
  const next = typeof fnOrValue === 'function' ? fnOrValue(state[name]) : fnOrValue;
  state = { ...state, [name]: next };
  emit();
  return next;
}
const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export function useSlice(name) {
  const value = useSyncExternalStore(subscribe, () => state[name], () => state[name]);
  return [value, (v) => update(name, v)];
}
export const useStore = (selector) => useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
/** « Réinitialiser les données d’exemple »: every slice goes back to its seed */
export function resetAll() { state = clone(seeds); emit(); }
