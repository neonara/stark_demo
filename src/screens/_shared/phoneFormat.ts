// Formatting helpers shared by the two phone apps (Client, Technicien).
// Dates are always rendered in Africa/Tunis with Latin digits (matches the design, also in Arabic).
import { fmtNum, fmtDate } from '@/lib/format';
import { TZ } from '@/lib/clock';

const LOCALE = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN-u-nu-latn' };
const loc = (lng) => LOCALE[lng] || LOCALE.fr;
const at = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00+01:00`);

/** « Mercredi » / « mer. » (cap = capitalise the first letter) */
export function weekdayName(iso, lng = 'fr', style = 'long', cap = false) {
  const s = new Intl.DateTimeFormat(loc(lng), { weekday: style, timeZone: TZ }).format(at(iso));
  return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
/** « Mercredi 14/04/2027 » */
export function fmtDayDate(iso, lng = 'fr', { style = 'long', cap = true } = {}) {
  return `${weekdayName(iso, lng, style, cap)} ${fmtDate(at(iso))}`;
}
/** { day: '07', month: 'déc.', year: '26' } for the small date tiles */
export function dateTile(iso, lng = 'fr') {
  const d = at(iso);
  const month = new Intl.DateTimeFormat(loc(lng), { month: 'short', timeZone: TZ }).format(d).replace(/\.$/, lng === 'ar' ? '' : '.');
  return { day: fmtDate(d, 'DD'), month, year: fmtDate(d, 'YY') };
}
/** Dinars with 3 decimals: « 92,300 DT » (« 92,300 د.ت » in Arabic) */
export function fmtMoney(n, lng = 'fr') {
  if (n == null || Number.isNaN(n)) return '—';
  return `${fmtNum(n, 3, lng)} ${lng === 'ar' ? 'د.ت' : 'DT'}`;
}
export const fmtDec = (n, lng = 'fr', digits = 1) => fmtNum(n, digits, lng);
export const dmy = (iso) => fmtDate(at(iso));
