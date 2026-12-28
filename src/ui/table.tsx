import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type TableProps = { columns: readonly ReactNode[]; /** One cell for each column. */ rows: readonly (readonly ReactNode[])[]; className?: string };

// The first and the last column keep the sides of the page.
const CELL = 'border-b border-in-line px-in-4 py-in-2 part-first:pl-in-6 part-last:pr-in-6 max-md:part-first:pl-in-4 max-md:part-last:pr-in-4';

export function Table({ columns, rows, className }: TableProps) {
  return <div data-slot="in-table-wrap" className={cx('in-table-wrap w-full overflow-x-auto', className)}><table data-slot="in-table" className="in-table w-full border-collapse text-in-text">
    <thead data-slot="in-table-head"><tr data-slot="in-table-row">{columns.map((c, i) => <th key={i} scope="col" data-slot="in-table-name" className={cx(CELL, 'whitespace-nowrap bg-in-band text-left text-in-tiny font-medium text-in-ink-soft')}>{c}</th>)}</tr></thead>
    <tbody data-slot="in-table-body">{rows.map((r, i) => <tr key={i} data-slot="in-table-row">{r.map((c, j) => <td key={j} data-slot="in-table-cell" className={cx(CELL, 'align-top')}>{c}</td>)}</tr>)}</tbody>
  </table></div>;
}
