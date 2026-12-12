'use client';
import { useMemo, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { cx } from './cx';
import EmptyState from './EmptyState';
import { RowMenu } from './DropMenu';

declare module '@tanstack/react-table' {
  // `meta: { num: true }` right-aligns a numeric column
  interface ColumnMeta<TData, TValue> { num?: boolean }
}

// rows are arbitrary shapes (sites, tickets, users…), typed by each caller's own columns
type Row = any;
type DataTableProps = {
  columns: ColumnDef<Row, any>[];
  data: Row[];
  pageSize?: number;
  globalFilter?: string;
  initialSort?: SortingState[number];
  rowActions?: (row: Row) => Parameters<typeof RowMenu>[0]['items'];
  rowName?: (row: Row) => string;
  caption?: string;
  empty?: ReactNode;
  onRowClick?: (row: Row) => void;
  getRowId?: (row: Row, index: number) => string;
  footerExtra?: ReactNode;
  className?: string;
  dense?: boolean;
  rowClassName?: (row: Row) => string | false | null | undefined;
  rowLabel?: (row: Row) => string;
  actionsHeader?: string;
};

/**
 * Sortable, paginated table (TanStack Table v8) with the design's glass look.
 *   columns : TanStack ColumnDef[]. meta: { num: true } right-aligns numbers; header is the label.
 *             `cell` may return a node; a null/undefined value renders « — » (NEVER 0).
 *   actionsHeader : visually hidden header of the actions column (default « Ouvrir »; lists use « Actions »)
 *   rowActions(row) → DropMenu items → a « ⋯ » column (header is visually hidden but present)
 *   globalFilter : string to filter every column (pass your own search input's value)
 *   rowClassName(rowData) → extra classes for a row (e.g. selected row highlight)
 *   Sorting: header buttons with aria-sort. Pagination: « 1–7 sur 7 » + previous/next when > 1 page.
 */
export default function DataTable({
  columns, data, pageSize = 10, globalFilter = '', initialSort, rowActions, rowName, caption, empty, onRowClick, getRowId, footerExtra, className = '', dense = false, rowClassName, rowLabel, actionsHeader,
}: DataTableProps) {
  const { t } = useTranslation();
  const [sorting, setSorting] = useState<SortingState>(initialSort ? [initialSort] : []);
  const [pageIndex, setPageIndex] = useState(0);
  const cols = useMemo(() => {
    if (!rowActions) return columns;
    return [...columns, { id: '__actions', header: () => <span className="sr-only-abs">{actionsHeader || t('actions.open')}</span>, enableSorting: false, cell: ({ row }) => <div className="text-end"><RowMenu name={rowName ? rowName(row.original) : ''} items={rowActions(row.original)} /></div> }];
  }, [columns, rowActions, rowName, t, actionsHeader]);

  const table = useReactTable({
    data, columns: cols, getRowId,
    state: { sorting, globalFilter, pagination: { pageIndex, pageSize } },
    onSortingChange: setSorting,
    onPaginationChange: (u) => setPageIndex((p) => (typeof u === 'function' ? u({ pageIndex: p, pageSize }).pageIndex : u.pageIndex)),
    globalFilterFn: (row, _id, v) => JSON.stringify(row.original).toLowerCase().includes(String(v).toLowerCase()),
    getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(), getPaginationRowModel: getPaginationRowModel(),
    autoResetPageIndex: true,
  });
  const total = table.getFilteredRowModel().rows.length;
  const pages = table.getPageCount();
  const from = total ? pageIndex * pageSize + 1 : 0;
  const to = Math.min(total, (pageIndex + 1) * pageSize);

  return (
    <div className={cx('glass overflow-visible min-w-0 max-w-full', className)}>
      <div className="relative overflow-x-auto">
        <table className="tbl">
          {caption ? <caption className="sr-only-abs">{caption}</caption> : null}
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => {
                  const sortable = h.column.getCanSort();
                  const dir = h.column.getIsSorted();
                  return (
                    <th key={h.id} scope="col" className={cx(h.column.columnDef.meta?.num && 'num')} aria-sort={dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : sortable ? 'none' : undefined}>
                      {h.isPlaceholder ? null : sortable ? (
                        <button type="button" onClick={h.column.getToggleSortingHandler()} title={t('table.sortBy', { col: typeof h.column.columnDef.header === 'string' ? h.column.columnDef.header : h.column.id })} className="inline-flex items-center gap-1 bg-transparent border-0 p-0 font-semibold text-th cursor-pointer min-h-[24px]">
                          {flexRender(h.column.columnDef.header, h.getContext())}
                          <span aria-hidden="true" className="text-[10px]">{dir === 'asc' ? '▲' : dir === 'desc' ? '▼' : '↕'}</span>
                        </button>
                      ) : flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} onClick={onRowClick ? () => onRowClick(row.original) : undefined} {...(onRowClick && rowLabel ? { tabIndex: 0, 'aria-label': rowLabel(row.original), onKeyDown: (e: KeyboardEvent<HTMLTableRowElement>) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onRowClick(row.original); } } } : {})} className={cx(onRowClick && 'cursor-pointer', rowClassName?.(row.original)) || undefined}>
                {row.getVisibleCells().map((cell) => {
                  const v = cell.getValue();
                  const custom = cell.column.columnDef.cell;
                  return (
                    <td key={cell.id} className={cx(cell.column.columnDef.meta?.num && 'num', dense && '!py-2')}>
                      {custom && typeof custom !== 'string' ? flexRender(custom, cell.getContext()) : v === null || v === undefined || v === '' ? '—' : String(v)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!total ? (empty || <EmptyState icon="search" title={t('table.empty')}>{t('table.emptyHint')}</EmptyState>) : null}
      <div className="px-4 py-3.5 text-[13px] text-muted flex flex-wrap items-center justify-between gap-3">
        <span><bdi>{t('table.rows', { from, to, total })}</bdi></span>
        {footerExtra}
        {pages > 1 ? (
          <nav aria-label="Pagination" className="flex items-center gap-1.5">
            <button type="button" className="btn btn-secondary btn-sm" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()} aria-label={t('table.prevPage')}><span aria-hidden="true" className="rtl-flip">‹</span></button>
            <span aria-live="polite">{t('table.page', { n: pageIndex + 1 })} / {pages}</span>
            <button type="button" className="btn btn-secondary btn-sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()} aria-label={t('table.nextPage')}><span aria-hidden="true" className="rtl-flip">›</span></button>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
