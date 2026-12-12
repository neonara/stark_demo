'use client';
import type { ReactNode } from 'react';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { downloadCsv } from '@/lib/csv';
import type { CsvData } from '@/lib/csv';
import { useRoleCtx } from '@/lib/session';
import { logAudit } from '@/mocks/audit';
import Icon from './Icon';
import notify from './notify';
import { cx } from './cx';

const FORMATS = {
  xlsx: { badge: 'XLSX', bg: '#168760', title: 'export.excel', hint: 'export.excelHint' },
  csv: { badge: 'CSV', bg: '#3f65ae', title: 'export.csv', hint: 'export.csvHint' },
  pdf: { badge: 'PDF', bg: '#c3454e', title: 'export.pdf', hint: 'export.pdfHint' },
};

type ExportFormat = keyof typeof FORMATS;
type ExportMenuProps<R extends object> = {
  filename?: string;
  formats?: ExportFormat[];
  getCsv?: () => CsvData<R>;
  entity?: string;
  excelHint?: string;
  pdfHint?: string;
  hideNote?: boolean;
  className?: string;
  label?: ReactNode;
  size?: string;
};
/**
 * Export button + menu. CSV is generated and downloaded for real (« ; » separator, missing values
 * stay EMPTY); Excel and PDF show the « prepared by the server » toast. Every export is audited.
 *   <ExportMenu filename="sites" formats={['xlsx','csv']} getCsv={() => ({ columns, rows })} entity="Sites" />
 * `excelHint` / `pdfHint` override the sub-title under a format (design wording differs per page).
 */
export default function ExportMenu<R extends object>({ filename = 'export', formats = ['xlsx', 'csv'], getCsv, entity = '', excelHint, pdfHint, hideNote = false, className = '', label, size }: ExportMenuProps<R>) {
  const { t } = useTranslation();
  const ctx = useRoleCtx();
  const run = (fmt: ExportFormat) => {
    const who = ctx?.user?.name || '—';
    logAudit({ actor: who, role: ctx?.role, action: `export ${fmt.toUpperCase()}`, target: entity || filename });
    if (fmt === 'csv') {
      const { columns, rows } = getCsv ? getCsv() : { columns: [], rows: [] };
      downloadCsv(filename, columns, rows);
      notify.success(t('export.csvDone', { file: `${filename}.csv` }));
    } else {
      notify.info(t('export.serverPrepared', { format: fmt === 'xlsx' ? 'Excel' : 'PDF' }));
    }
  };
  return (
    <Menu as="div" className={cx('relative inline-block', className)}>
      <MenuButton className={cx('btn btn-secondary', size === 'sm' && 'btn-sm')}>
        <Icon name="download" size={16} />{label || t('actions.export')} <span aria-hidden="true" className="text-muted">▾</span>
      </MenuButton>
      <MenuItems anchor={{ to: 'bottom end', gap: 6, padding: 8 }} className="menu-panel z-[60] w-[300px] !p-1.5 !rounded-[16px] focus:outline-none">
        {formats.map((f) => {
          const F = FORMATS[f];
          const hint = f === 'xlsx' && excelHint ? excelHint : f === 'pdf' && pdfHint ? pdfHint : t(F.hint);
          return (
            <MenuItem key={f}>
              <button type="button" onClick={() => run(f)} className="flex gap-3 items-center w-full px-3 py-2.5 rounded-chip bg-transparent text-start cursor-pointer data-[focus]:bg-brand-soft min-h-[44px]">
                <span className="w-9 h-9 rounded-[10px] text-white text-[11px] font-extrabold flex items-center justify-center flex-none" style={{ background: F.bg }}>{F.badge}</span>
                <span><strong className="block text-[14px]">{t(F.title)}</strong><span className="text-[12px] text-muted">{hint}</span></span>
              </button>
            </MenuItem>
          );
        })}
        {hideNote ? null : <div className="border-t border-line-2 mt-1 px-3 pt-2 pb-1 text-[11px] leading-4 text-muted">{t('export.note')}</div>}
      </MenuItems>
    </Menu>
  );
}
