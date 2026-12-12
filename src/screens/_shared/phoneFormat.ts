// Formatting helpers shared by the two phone apps (Client, Technicien).
// Dates are always rendered in Africa/Tunis with Latin digits (matches the design, also in Arabic).
import { fmtNum, fmtDate } from '@/lib/format';
import { TZ } from '@/lib/clock';

type WeekdayStyle = 'long' | 'short' | 'narrow';

const LOCALE: Record<string, string> = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN-u-nu-latn' };
const loc = (lng: string) => LOCALE[lng] || LOCALE.fr;
const at = (iso: string) => new Date(`${iso.slice(0, 10)}T12:00:00+01:00`);

/** « Mercredi » / « mer. » (cap = capitalise the first letter) */
export function weekdayName(iso: string, lng = 'fr', style: WeekdayStyle = 'long', cap = false) {
  const s = new Intl.DateTimeFormat(loc(lng), { weekday: style, timeZone: TZ }).format(at(iso));
  return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
/** « Mercredi 14/04/2027 » */
export function fmtDayDate(iso: string, lng = 'fr', { style = 'long', cap = true }: { style?: WeekdayStyle; cap?: boolean } = {}) {
  return `${weekdayName(iso, lng, style, cap)} ${fmtDate(at(iso))}`;
}
/** { day: '07', month: 'déc.', year: '26' } for the small date tiles */
export function dateTile(iso: string, lng = 'fr') {
  const d = at(iso);
  const month = new Intl.DateTimeFormat(loc(lng), { month: 'short', timeZone: TZ }).format(d).replace(/\.$/, lng === 'ar' ? '' : '.');
  return { day: fmtDate(d, 'DD'), month, year: fmtDate(d, 'YY') };
}
/** Dinars with 3 decimals: « 92,300 DT » (« 92,300 د.ت » in Arabic) */
export function fmtMoney(n: number | null | undefined, lng = 'fr') {
  if (n == null || Number.isNaN(n)) return '—';
  return `${fmtNum(n, 3, lng)} ${lng === 'ar' ? 'د.ت' : 'DT'}`;
}
export const fmtDec = (n: number | null | undefined, lng = 'fr', digits = 1) => fmtNum(n, digits, lng);
export const dmy = (iso: string) => fmtDate(at(iso));
