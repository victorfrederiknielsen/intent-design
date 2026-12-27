import { isValidElement, useId, useMemo, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { Icon } from './icon';
import { Popover } from './popover';

/** Nothing is read as “none”. What is not known shows a question mark that says why. */
export type BreakdownCell = string | number | ReactElement | { unknown: string } | null | undefined | false;

export type BreakdownRow = {
  /** What is open goes by it, so one that stands under two rows opens in both. */
  id: string | number;
  title: ReactNode;
  /** Quiet words after the title. */
  meta?: ReactNode;
  href?: string;
  onClick?: Follow;
  /** One for each column after the first. */
  cells?: readonly BreakdownCell[];
  /** The level below. */
  rows?: readonly BreakdownRow[];
};

export type BreakdownColumn = {
  label: string;
  /** A word over the columns beside each other that share it. */
  group?: string;
  /** The number you look for first. */
  strong?: boolean;
  /** It holds words, such as names of models, so it starts at the left. */
  words?: boolean;
};

export type BreakdownProps = {
  /** What it shows, read out. */
  label: string;
  /** The first names the row, the others hold numbers. */
  columns: readonly (string | BreakdownColumn)[];
  rows: readonly BreakdownRow[];
  /** The ids that are open at first. After that the table keeps what you opened, also when `rows` are new. */
  defaultOpen?: Iterable<string | number>;
};

function cell(c: BreakdownCell) {
  if (c === null || c === undefined || c === false || c === '') return <><span aria-hidden>–</span><span className="in-heard">none</span></>;
  if (typeof c === 'string' || typeof c === 'number' && !isNaN(c) || isValidElement(c)) return c as ReactNode;
  // Whatever else comes is not known. One wrong cell never takes the page with it.
  const said = (c as { unknown?: unknown }).unknown, why = typeof said === 'string' && said || 'Nothing says why';
  return <Popover label="Not known" align="end" trigger={<button type="button" className="in-breakdown-unknown" aria-label={`Not known: ${why}`}>?</button>}><p>{why}</p></Popover>;
}

/** A table whose rows open into the level below, as deep as it goes. An empty one is for the page to say. */
export function Breakdown({ label, columns: given, rows, defaultOpen }: BreakdownProps) {
  const [open, setOpen] = useState(() => new Set(defaultOpen)), id = useId(), lines: ReactNode[] = [];
  const columns = given.map((c): BreakdownColumn => typeof c === 'object' ? c : { label: c }), grouped = columns.some((c) => c.group);
  // Columns beside each other with one group stand under one head. Every other column is a run of its own.
  const runs: { group?: string; at: number; many: number }[] = [];
  columns.forEach((c, at) => { const last = runs[runs.length - 1]; if (c.group && last && last.group === c.group) last.many++; else runs.push({ group: c.group, at, many: 1 }); });
  // Each column is as wide as the widest text at any level, also where it is closed, so that nothing moves sideways when a row opens.
  const texts = useMemo(() => {
    const l = given.map(() => new Set<string | number>());
    (function walk(rows: readonly BreakdownRow[]) { rows.forEach((r) => { (r.cells || []).forEach((c, i) => { if (typeof c === 'string' || typeof c === 'number') l[i + 1]?.add(c); }); if (r.rows) walk(r.rows); }); })(rows);
    return l.map((x) => Array.from(x).join('\n'));
  }, [rows, given]);
  function turn(r: BreakdownRow) { setOpen((was) => { const now = new Set(was); if (!now.delete(r.id)) now.add(r.id); return now; }); }
  const look = (i: number) => cx(i === 0 && 'is-first', i === columns.length - 1 && 'is-last', columns[i]?.strong && 'is-strong', columns[i]?.words && 'is-words');
  const head = (i: number) => <th key={i} scope="col" rowSpan={grouped && !columns[i]!.group ? 2 : undefined} data-widest={texts[i]} className={look(i)}>{columns[i]!.label}</th>;
  // The key is the way to the row, as one can stand under two others.
  function line(r: BreakdownRow, level: number, over: string) {
    const key = `${over}/${r.id}`, opens = !!r.rows && r.rows.length > 0, goes = r.href || r.onClick, on = opens && open.has(r.id), name = id + lines.length;
    const title = goes ? <a {...follow(r, r.onClick)} id={name}>{r.title}</a> : r.title, icon = <Icon name="chevron-right" size={14} className="in-chevron" />;
    const press: ButtonHTMLAttributes<HTMLButtonElement> = { type: 'button', 'aria-expanded': on, onClick: () => turn(r) };
    lines.push(<tr key={key}>
      <th scope="row" className={cx(look(0), !level && 'is-top', opens && !goes && 'is-opening')} style={{ '--level': level } as CSSProperties}><div className="in-breakdown-name">
        {/* A title that is a link keeps its own press, so the icon alone opens the row. */}
        {opens && goes && <button {...press} className="in-breakdown-turn" aria-labelledby={name}>{icon}</button>}
        {opens && !goes ? <button {...press} className="in-breakdown-title">{icon}{r.title}</button> : <span className={cx('in-breakdown-title', opens && 'is-over')}>{title}</span>}
        {r.meta && <span className="in-row-meta">{r.meta}</span>}{level > 0 && <span className="in-heard">{`level ${level + 1}`}</span>}
      </div></th>
      {columns.slice(1).map((_, i) => <td key={i} className={look(i + 1)}>{cell(r.cells?.[i])}</td>)}
    </tr>);
    if (on) r.rows!.forEach((x) => line(x, level + 1, key));
  }
  rows.forEach((r) => line(r, 0, ''));
  // registry: .in-breakdown > :where(table), .in-breakdown :where(thead, tbody, tr, th, td, .in-breakdown-title > a, td > span[aria-hidden])
  return <div className="in-breakdown"><table aria-label={label}>
    {runs.map((g) => <colgroup key={g.at} span={g.many} />)}
    <thead>
      <tr>{runs.map((g) => g.group ? <th key={g.at} scope="colgroup" colSpan={g.many} className={cx('in-breakdown-group', g.at + g.many === columns.length && 'is-last')}><span>{g.group}</span></th> : head(g.at))}</tr>
      {grouped && <tr>{columns.map((c, i) => c.group && head(i))}</tr>}
    </thead>
    <tbody>{lines}</tbody>
  </table></div>;
}
