// Estimate computation for display. The credit / net / REPORT-to-transfer rule comes ONLY from
// estimateBill() (@/lib/bill); this file just prices the net energy with the example grid and formats.
import { estimateBill, r3 } from '@/lib/bill';
import { GRID } from '@/mocks/billGrid';
import { fmtDate, fmtNum } from '@/lib/format';
import type { BillEstimate } from '@/types/bills';
import type { ConfigType } from 'dayjs';

/** « 2026-11-01 » → « 01/11/2026 » in Africa/Tunis (noon avoids any day shift) */
export const fmtDay = (day: string | null | undefined, lng = 'fr') => fmtDate(`${day}T12:00:00+01:00`, 'DD/MM/YYYY', lng);
export const fmtDayTime = (iso: ConfigType, lng = 'fr') => fmtDate(iso, 'DD/MM/YYYY HH:mm', lng);
export const fmtHour = (iso: string, lng = 'fr') => fmtDate(iso, 'HH:mm', lng);
export const periodLabel = (row: { start: string; end: string }, lng = 'fr') => `${fmtDay(row.start, lng)} – ${fmtDay(row.end, lng)}`;
export const kwh = (v: number | null | undefined, lng = 'fr') => (v === null || v === undefined ? '—' : `${fmtNum(Math.round(v), 0, lng)} kWh`);

/**
 * Returns null when the estimate cannot be calculated (missing measures): NEVER an amount built with zeros.
 * `report` = the validated REPORT (kWh) counted in the credit.
 */
export function computeEstimate(row: Pick<BillEstimate, 'complete' | 'imp' | 'inj'>, report: number | null) {
  const b = estimateBill({ importValue: row.complete ? row.imp : null, injection: row.complete ? row.inj : null, reportValidated: report });
  if (b.incomplete) return null;
  let left = b.net!;
  const tranches = GRID.tranches.map((t, i) => {
    const size = t.to === null ? Infinity : t.to - t.from;
    const used = Math.max(Math.min(left, size), 0);
    left -= used;
    return { n: i + 1, from: t.from, to: t.to, price: t.price, kwh: used, amount: r3(used * t.price) };
  });
  const energy = tranches.reduce((s, x) => s + x.amount, 0);
  const tax = r3(b.net! * GRID.localTaxPerKwh);
  const subtotal = r3(energy + GRID.fixedFee + GRID.meterRental + tax);
  const vat = r3(subtotal * GRID.vatRate);
  return { credit: b.credit, net: b.net, transfer: b.report, tranches, fixedFee: GRID.fixedFee, meterRental: GRID.meterRental, tax, subtotal, vat, total: r3(subtotal + vat) };
}

/** « jj/mm/aaaa » → « aaaa-mm-jj » (null when it is not a real calendar date) */
export function parseFrDate(s: string | null | undefined): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((s || '').trim());
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const d = new Date(Date.UTC(+yyyy, +mm - 1, +dd));
  if (d.getUTCFullYear() !== +yyyy || d.getUTCMonth() !== +mm - 1 || d.getUTCDate() !== +dd) return null;
  return `${yyyy}-${mm}-${dd}`;
}
/** « 26,5 » or « 26.5 » → 26.5 (NaN when not a number) */
export const parseNum = (s: string | number | null | undefined): number => (typeof s === 'number' ? s : Number(String(s ?? '').trim().replace(/\s/g, '').replace(',', '.')));

/** the bill period just before an estimate period (where the REPORT of that estimate is written) */
export function prevPeriod(row: { start: string }) {
  const s = new Date(`${row.start}T12:00:00Z`);
  const end = new Date(s); end.setUTCDate(end.getUTCDate() - 1);
  const start = new Date(s); start.setUTCMonth(start.getUTCMonth() - 2);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return { start: iso(start), end: iso(end) };
}
