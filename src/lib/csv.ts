// CSV that really downloads (« ; » separator, UTF-8 BOM so Excel reads accents).
// A missing value is an EMPTY cell — never 0.
/** A CSV column: the cell is `value(row)` when given, else `row[key]`. */
export interface CsvColumn<R> {
  label: string;
  key?: keyof R & string;
  value?: (row: R) => unknown;
}
/** Columns and rows of a CSV export (what ExportMenu's `getCsv` returns). */
export interface CsvData<R> {
  columns: CsvColumn<R>[];
  rows: R[];
}

export function toCsv<R extends object>(columns: CsvColumn<NoInfer<R>>[], rows: R[]) {
  const esc = (v: unknown) => {
    if (v === null || v === undefined) return '';
    const s = String(v);
    return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = columns.map((c) => esc(c.label)).join(';');
  const body = rows.map((r) => columns.map((c) => esc(typeof c.value === 'function' ? c.value(r) : r[c.key as keyof R])).join(';')); // no key and no value → undefined → empty cell
  return '﻿' + [head, ...body].join('\r\n');
}
export function downloadCsv<R extends object>(filename: string, columns: CsvColumn<NoInfer<R>>[], rows: R[]) {
  const blob = new Blob([toCsv(columns, rows)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
