'use client';
// Helpers shared by the « planning » screens (planning MES/MNT, technician agenda, reports).
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { fmtDate } from '@/lib/format';
import { useRoleCtx } from '@/lib/session';
import '@/mocks/planning';
import '@/mocks/tickets';
import type { TFunction } from 'i18next';

/** « @fx.title » → translated fixture text (namespace `planning`); anything else is free text typed by a user */
export const L = <V>(t: TFunction, v: V, ns = 'planning'): V | string => (typeof v === 'string' && v.startsWith('@') ? t(v.slice(1), { ns }) : v);

export const TODAY = '2026-12-07';
export function useLng() {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage || i18n.language || 'fr').slice(0, 2);
}
/** Monday-based week: 7 plain dates « YYYY-MM-DD » starting at Monday of the week containing `iso` + offset weeks */
export function weekDays(iso: string, offset = 0) {
  const d = dayjs.utc(iso);
  const monday = d.subtract((d.day() + 6) % 7, 'day').add(offset * 7, 'day');
  return Array.from({ length: 7 }, (_, i) => monday.add(i, 'day').format('YYYY-MM-DD'));
}
/** index 0..6 (Monday = 0) */
export const dow = (iso: string) => (dayjs.utc(iso).day() + 6) % 7;
export const dd = (iso: string) => iso.slice(8, 10);
export const ddmm = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
/** « 07 au 13 décembre 2026 » pieces: { from: '07' | '28 novembre', to: '13 décembre 2026' } */
export function weekRange(days: string[], lng: string, withYear = true) {
  const a = fmtDate(days[0], 'D', lng).padStart(2, '0');
  const sameMonth = days[0].slice(5, 7) === days[6].slice(5, 7);
  const from = sameMonth ? a : `${a} ${fmtDate(days[0], 'MMMM', lng)}`;
  const to = `${fmtDate(days[6], 'DD', lng)} ${fmtDate(days[6], 'MMMM', lng)}${withYear ? ` ${fmtDate(days[6], 'YYYY', lng)}` : ''}`;
  return { from, to };
}
/** 90 → « 1 h 30 » · 60 → « 1 h » */
export function useDur() {
  const { t } = useTranslation('planning');
  return (min: number) => { const h = Math.floor(min / 60); const m = min % 60; return m ? t('dur.hm', { h, m }) : t('dur.h', { h }); };
}
export const pad2 = (n: number) => String(n).padStart(2, '0');
export const addMinutes = (hm: string, min: number) => { const [h, m] = hm.split(':').map(Number); const t = h * 60 + m + min; return `${pad2(Math.floor(t / 60) % 24)}:${pad2(t % 60)}`; };

export function useScopedSites() {
  return useRoleCtx().perimeter;
}
