import { isValidElement, useId, useMemo, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { Icon } from './icon';
import { Popover } from './popover';
import { ROW_META } from './row';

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
  className?: string;
};

// The first column takes what is left and stays while the numbers scroll. Its words never set its width, and the texts of closed rows are in the head of each other column, unseen.
// own measure scroll-pl-[min(calc(var(--unit)*64),50%)]: the first column lies over what scrolls, so what gets the focus stops beside it.
const BOX = 'in-breakdown @container relative w-full overflow-x-auto scroll-pl-[min(calc(var(--unit)*64),50%)]';
const TABLE = 'w-full border-separate border-spacing-0 text-in-text tabular-nums';
const FIRST = 'is-first sticky left-0 z-1 w-full whitespace-normal text-left pl-in-6 @max-in-narrow:pl-in-4 @max-in-narrow:border-r';
const HEAD = 'bg-in-band align-bottom text-in-tiny font-medium text-in-ink-soft before:invisible before:block before:h-0 before:overflow-hidden before:whitespace-pre before:text-in-text before:content-[attr(data-widest)]';
// own measure before:w-[calc(var(--unit)*54)]: room for a name of a few words, before the numbers get theirs.
// own measure @max-in-narrow:before:w-[calc(var(--unit)*40)]: less of it, so that a number or two show beside it on a phone.
const HEAD_FIRST = 'before:w-[calc(var(--unit)*54)] @max-in-narrow:before:w-[calc(var(--unit)*40)]';
const BODY_FIRST = 'bg-in-ground transition-[background-color] duration-in-fast ease-[ease]';
// Each level starts a step further in, up to the sixth. The room for the icon is there on every row, so the names of one level stand under each other.
// own measure pl-[calc(min(var(--level),5)*var(--space-4)+var(--space-6))]: so many steps, and the icon.
// own measure @max-in-narrow:pl-[calc(min(var(--level),5)*var(--space-2)+var(--space-6))]: smaller steps on a phone.
const NAME = 'contain-inline-size wrap-anywhere pl-[calc(min(var(--level),5)*var(--space-4)+var(--space-6))] @max-in-narrow:pl-[calc(min(var(--level),5)*var(--space-2)+var(--space-6))]';
// The area of its title is the whole cell.
const PRESS = 'outline-none after:absolute after:inset-0 after:content-[""] part-focus-visible:after:outline-2 part-focus-visible:after:outline-in-edge part-focus-visible:after:-outline-offset-2';
const ICON = 'text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]';
// own measure mt-[calc((1lh-14px)/2)]: what is left of the first line above the icon, which is 14 high.
const ICON_BESIDE = 'float-left -ml-in-6 mt-[calc((1lh-14px)/2)] w-in-6';
// own measure mt-[calc((1lh-var(--space-6))/2)]: in the middle of the first line, and a little higher than it.
const TURN = 'in-breakdown-turn float-left -ml-in-6 mt-[calc((1lh-var(--space-6))/2)] grid size-in-6 place-items-center rounded-in-sm part-hover:bg-in-hover';
// It is easier to hit than a question mark is large.
const UNKNOWN = 'in-breakdown-unknown relative text-in-ink-soft underline underline-offset-3 after:absolute after:-inset-x-in-2 after:-inset-y-in-1 after:content-[""] part-aria-expanded:text-in-ink part-hover:text-in-ink';

function cell(c: BreakdownCell) {
  if (c === null || c === undefined || c === false || c === '') return <><span aria-hidden data-slot="in-breakdown-none">–</span><span data-slot="in-heard" className="in-heard sr-only">none</span></>;
  if (typeof c === 'string' || typeof c === 'number' && !isNaN(c) || isValidElement(c)) return c as ReactNode;
  // Whatever else comes is not known. One wrong cell never takes the page with it.
  const said = (c as { unknown?: unknown }).unknown, why = typeof said === 'string' && said || 'Nothing says why';
  return <Popover label="Not known" align="end" className="whitespace-normal text-left text-in-small font-normal" trigger={<button type="button" data-slot="in-breakdown-unknown" className={UNKNOWN} aria-label={`Not known: ${why}`}>?</button>}><p data-slot="in-breakdown-why">{why}</p></Popover>;
}

/** A table whose rows open into the level below, as deep as it goes. An empty one is for the page to say. */
export function Breakdown({ label, columns: given, rows, defaultOpen, className }: BreakdownProps) {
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
  // The outer sides are those of the page.
  const right = (last: boolean, first?: boolean) => last ? 'pr-in-6 @max-in-narrow:pr-in-4' : first ? 'pr-in-4 @max-in-narrow:pr-in-2' : 'pr-in-4';
  const look = (i: number) => cx('border-b border-in-line pb-in-2', i ? ['whitespace-nowrap pl-in-4', columns[i]?.words ? 'text-left' : 'text-right'] : FIRST, right(i === columns.length - 1, !i));
  const head = (i: number, under?: boolean) => <th key={i} scope="col" rowSpan={grouped && !columns[i]!.group ? 2 : undefined} data-widest={texts[i]} data-slot="in-breakdown-head" className={cx(look(i), HEAD, under ? 'pt-in-1' : 'pt-in-2', !i && HEAD_FIRST, columns[i]!.strong ? 'before:font-semibold' : 'before:font-normal')}>{columns[i]!.label}</th>;
  // The key is the way to the row, as one can stand under two others.
  function line(r: BreakdownRow, level: number, over: string) {
    const key = `${over}/${r.id}`, opens = !!r.rows && r.rows.length > 0, goes = r.href || r.onClick, on = opens && open.has(r.id), name = id + lines.length;
    const title = goes ? <a {...follow(r, r.onClick)} id={name} data-slot="in-breakdown-link" className="underline underline-offset-3 part-hover:decoration-2">{r.title}</a> : r.title, icon = <Icon name="chevron-right" size={14} className={cx(ICON, !goes && ICON_BESIDE, on && 'transform-[rotate(90deg)]')} />;
    const strong = cx('in-breakdown-title', !level ? 'font-semibold' : opens && 'font-medium');
    const press: ButtonHTMLAttributes<HTMLButtonElement> = { type: 'button', 'aria-expanded': on, onClick: () => turn(r) };
    lines.push(<tr key={key} data-slot="in-breakdown-row">
      <th scope="row" data-slot="in-breakdown-first" className={cx(look(0), 'pt-in-2 align-top font-normal', BODY_FIRST, opens && !goes && 'part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]')} style={{ '--level': level } as CSSProperties}><div data-slot="in-breakdown-name" className={NAME}>
        {/* A title that is a link keeps its own press, so the icon alone opens the row. */}
        {opens && goes && <button {...press} data-slot="in-breakdown-turn" className={TURN} aria-labelledby={name}>{icon}</button>}
        {opens && !goes ? <button {...press} data-slot="in-breakdown-title" className={cx(strong, PRESS)}>{icon}{r.title}</button> : <span data-slot="in-breakdown-title" className={strong}>{title}</span>}
        {r.meta && <span data-slot="in-row-meta" className={cx(ROW_META, 'ml-in-2')}>{r.meta}</span>}{level > 0 && <span data-slot="in-heard" className="in-heard sr-only">{`level ${level + 1}`}</span>}
      </div></th>
      {columns.slice(1).map((_, i) => <td key={i} data-slot="in-breakdown-cell" className={cx(look(i + 1), 'pt-in-2 align-top', columns[i + 1]!.strong ? 'font-semibold' : 'font-normal')}>{cell(r.cells?.[i])}</td>)}
    </tr>);
    if (on) r.rows!.forEach((x) => line(x, level + 1, key));
  }
  rows.forEach((r) => line(r, 0, ''));
  return <div data-slot="in-breakdown" className={cx(BOX, className)}><table aria-label={label} data-slot="in-breakdown-table" className={TABLE}>
    {runs.map((g) => <colgroup key={g.at} data-slot="in-breakdown-columns" span={g.many} />)}
    <thead data-slot="in-breakdown-heads">
      <tr data-slot="in-breakdown-row">{runs.map((g) => g.group ? <th key={g.at} scope="colgroup" colSpan={g.many} data-slot="in-breakdown-group" className={cx('whitespace-nowrap bg-in-band pt-in-2 pb-0 pl-in-4 text-center align-bottom text-in-tiny font-medium text-in-ink-soft', right(g.at + g.many === columns.length))}><span data-slot="in-breakdown-over" className="block border-b border-in-line pb-in-1">{g.group}</span></th> : head(g.at))}</tr>
      {grouped && <tr data-slot="in-breakdown-row">{columns.map((c, i) => c.group && head(i, true))}</tr>}
    </thead>
    <tbody data-slot="in-breakdown-body">{lines}</tbody>
  </table></div>;
}
