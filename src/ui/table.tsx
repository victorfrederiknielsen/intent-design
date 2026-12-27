import type { ReactNode } from 'react';

export type TableProps = { columns: readonly ReactNode[]; /** One cell for each column. */ rows: readonly (readonly ReactNode[])[] };

export function Table({ columns, rows }: TableProps) {
  return <div className="in-table-wrap"><table className="in-table">
    <thead><tr>{columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
  </table></div>;
}
