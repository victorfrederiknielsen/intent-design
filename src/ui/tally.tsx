import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Tone } from '../lib/tone';
import { Key, KEY_MARK, KEY_TONES } from './key';
import { Room } from './room';

/** More squares than this in one row are hard to look at, and nobody counts them. */
const LIMIT = 120;

export type TallyKind = { /** Stands after its number, as in “28 useful”. */ word: string; tone?: Tone };
export type TallyRow = {
  /** Each row has a name of its own. */
  name: string;
  /** One number for each kind. null for the row: it is not known. */
  counts: readonly number[] | null;
  /** Stands at the end, such as “40 of 64 marked”. */
  end?: ReactNode;
};
export type TallyProps = { /** What is counted, read out. */ label?: string; /** Two to four, the same for every row. */ kinds: readonly TallyKind[]; rows: readonly TallyRow[]; className?: string };

// The squares take what is left. The words of each kind, and what stands at the end, line up over all rows.
// own measure grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))]: a column for each kind, as wide as its words, and no wider than two or three of them.
const LIST = 'in-tally-list grid @max-in-middle:grid-cols-1', PLAIN = 'grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))]';
// own measure grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))_fit-content(11em)]: the same, and one for the end.
const WITH_END = 'grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))_fit-content(11em)]';
// With less room: the name with what stands at the end, then the squares, then the words.
// own measure px-[var(--side)]: the sides of the bands around it, which are others in an aside.
const ROW = 'in-tally-row col-span-full grid grid-cols-subgrid items-center gap-x-in-6 border-b border-in-line px-[var(--side)] py-in-2 @max-in-middle:grid-cols-[minmax(0,1fr)_fit-content(60%)] @max-in-middle:gap-x-in-3 @max-in-middle:gap-y-in-2';
const EACH = 'in-tally-each border-b border-in-line px-[var(--side)] py-in-2 text-in-tiny text-in-ink-soft'; // own measure px-[var(--side)]: as in a row.

const whole = (n: number | undefined) => n && n > 0 ? Math.ceil(n) : 0;

/** One square for each thing, in the colour of its kind, with the numbers in words beside them. Without a row there is nothing: that is for the page to say. */
export function Tally({ label, kinds, rows, className }: TallyProps) {
  if (!rows.length) return null;
  // How many a square stands for: one, until a row has too many. Then it is the same for every row, so that you can still compare them.
  const squares = (r: TallyRow, each: number) => kinds.reduce((n, _, i) => n + Math.ceil(whole(r.counts?.[i]) / each), 0);
  let each = 1;
  for (let ten = 1; each < Number.MAX_SAFE_INTEGER / 10 && rows.some((r) => squares(r, each) > Math.max(LIMIT, kinds.length)); ten *= 10) for (const n of [2, 5, 10]) { each = n * ten; if (rows.every((x) => squares(x, each) <= LIMIT)) break; }
  return <Room><div data-slot="in-tally" className={cx('in-tally text-in-small tabular-nums', className)} style={{ '--kinds': kinds.length } as CSSProperties}>
    <ul aria-label={label} data-slot="in-tally-list" className={cx(LIST, rows.some((r) => r.end) ? WITH_END : PLAIN)}>{rows.map((r) => <li key={r.name} data-slot="in-tally-row" className={ROW}>
      <span data-slot="in-tally-name" className="in-tally-name font-medium wrap-anywhere @max-in-middle:[grid-area:1/1]">{r.name}</span>
      {!r.counts ? <span data-slot="in-tally-unknown" className="[grid-column:2/span_calc(var(--kinds)+1)] text-in-ink-soft @max-in-middle:[grid-area:2/1/auto/3]">Not known</span> : <>
        <span data-slot="in-tally-squares" className="in-tally-squares flex min-w-0 flex-wrap gap-in-1 text-in-ink-soft @max-in-middle:[grid-area:2/1/auto/3]" aria-hidden>{squares(r, each) ? kinds.flatMap((k, i) => Array.from({ length: Math.ceil(whole(r.counts![i]) / each) }, (_, n) => <i key={`${k.word} ${n}`} data-slot="in-key-mark" className={cx(KEY_MARK, KEY_TONES[k.tone || 'first'], `is-${k.tone || 'first'}`)} />)) : 'None'}</span>
        <span data-slot="in-tally-said" className="in-tally-said grid grid-cols-subgrid [grid-column:3/span_var(--kinds)] @max-in-middle:flex @max-in-middle:flex-wrap @max-in-middle:gap-x-in-4 @max-in-middle:gap-y-0 @max-in-middle:[grid-area:3/1/auto/3]">{kinds.map((k, i) => <Key key={k.word} tone={k.tone}>{`${(r.counts![i] || 0).toLocaleString('en')} ${k.word}`}</Key>)}</span>
      </>}
      {r.end && <span data-slot="in-tally-end" className="in-tally-end -col-start-2 text-right text-in-ink-soft @max-in-middle:[grid-area:1/2]">{r.end}</span>}
    </li>)}</ul>
    {each > 1 && <p data-slot="in-tally-each" className={EACH} aria-hidden>{`1 square stands for ${each.toLocaleString('en')}, or for what is left.`}</p>}
  </div></Room>;
}
