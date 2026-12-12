import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import 'dayjs/locale/fr';
import 'dayjs/locale/ar';
import 'dayjs/locale/en';
import type { ConfigType } from 'dayjs';
import { TZ } from './clock';

dayjs.extend(utc);
dayjs.extend(timezone);

const LOCALE: Record<string, string> = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN-u-nu-latn' }; // Latin digits in Arabic: matches the design

/** Date in Africa/Tunis — fmt defaults to the design's « 07/12/2026 » */
export function fmtDate(d: ConfigType, fmt = 'DD/MM/YYYY', lng = 'fr') {
  return dayjs(d).tz(TZ).locale(lng).format(fmt);
}
export const fmtDateTime = (d: ConfigType, lng = 'fr') => fmtDate(d, 'DD/MM/YYYY HH:mm', lng);
export const fmtTime = (d: ConfigType, lng = 'fr') => fmtDate(d, 'HH:mm', lng);

/** number with a decimal comma (fr) — 211,0 / 1 284,6 */
export function fmtNum(n: number | null | undefined, digits = 1, lng = 'fr') {
  if (n == null || Number.isNaN(n)) return '—'; // a missing value is NEVER shown as 0
  return new Intl.NumberFormat(LOCALE[lng] || LOCALE.fr, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}
/** Dinars with 3 decimals: « 92,300 DT » */
export function fmtDT(n: number | null | undefined, lng = 'fr') {
  if (n == null || Number.isNaN(n)) return '—';
  return `${fmtNum(n, 3, lng)} DT`;
}
export const fmtKwh = (n: number | null | undefined, digits = 1, lng = 'fr') => (n == null ? '—' : `${fmtNum(n, digits, lng)} kWh`);
export const fmtPct = (n: number | null | undefined, digits = 1, lng = 'fr') => (n == null ? '—' : `${fmtNum(n, digits, lng)} %`);
