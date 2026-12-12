'use client';
// Tiny global store for mock data: named slices, subscribe/notify, no dependency.
//   defineSlice('tickets', seed)           // once, at module load (idempotent)
//   const [tickets, setTickets] = useSlice('tickets');
//   setTickets((list) => list.map(…))      // or setTickets(newValue)
//   update('tickets', fn) / read('tickets') // outside React (actions)
import { useSyncExternalStore } from 'react';
import type { SliceName, SliceValue } from '@/types/store';
import type { Updater } from '@/types/common';

let state: Partial<{ [N in SliceName]: SliceValue<N> }> = {};
const seeds: Partial<{ [N in SliceName]: SliceValue<N> }> = {};
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const clone = <T>(v: T): T => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));

export function defineSlice<N extends SliceName>(name: N, seed: SliceValue<N>): N {
  if (!(name in state)) { state = { ...state, [name]: clone(seed) }; seeds[name] = clone(seed); }
  return name;
}
export const read = <N extends SliceName>(name: N): SliceValue<N> => state[name] as SliceValue<N>;
export function update<N extends SliceName>(name: N, fnOrValue: Updater<SliceValue<N>>): SliceValue<N> {
  const next = typeof fnOrValue === 'function' ? (fnOrValue as (prev: SliceValue<N>) => SliceValue<N>)(state[name] as SliceValue<N>) : fnOrValue;
  state = { ...state, [name]: next };
  emit();
  return next;
}
const subscribe = (f: () => void) => { subs.add(f); return () => subs.delete(f); };
export function useSlice<N extends SliceName>(name: N): [SliceValue<N>, (v: Updater<SliceValue<N>>) => SliceValue<N>] {
  const value = useSyncExternalStore(subscribe, () => state[name] as SliceValue<N>, () => state[name] as SliceValue<N>);
  return [value, (v) => update(name, v)];
}
export const useStore = <R>(selector: (s: typeof state) => R): R => useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
/** « Réinitialiser les données d’exemple »: every slice goes back to its seed */
export function resetAll() { state = clone(seeds); emit(); }
