import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Tone } from '../lib/tone';
import { Key, KEY_MARK, KEY_TONES } from './key';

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
export type TallyProps = { /** What is counted, read out. */ label?: string; /** Two to four, the same for every row. */ kinds: readonly TallyKind[]; rows: readonly TallyRow[] };

const whole = (n: number | undefined) => n && n > 0 ? Math.ceil(n) : 0;

/** One square for each thing, in the colour of its kind, with the numbers in words beside them. Without a row there is nothing: that is for the page to say. */
export function Tally({ label, kinds, rows }: TallyProps) {
  if (!rows.length) return null;
  // How many a square stands for: one, until a row has too many. Then it is the same for every row, so that you can still compare them.
  const squares = (r: TallyRow, each: number) => kinds.reduce((n, _, i) => n + Math.ceil(whole(r.counts?.[i]) / each), 0);
  let each = 1;
  for (let ten = 1; each < Number.MAX_SAFE_INTEGER / 10 && rows.some((r) => squares(r, each) > Math.max(LIMIT, kinds.length)); ten *= 10) for (const n of [2, 5, 10]) { each = n * ten; if (rows.every((x) => squares(x, each) <= LIMIT)) break; }
  return <div className="in-room"><div className="in-room-in"><div className="in-tally" style={{ '--kinds': kinds.length } as CSSProperties}>
    <ul aria-label={label} className={cx('in-tally-list', rows.some((r) => r.end) && 'has-end')}>{rows.map((r) => <li key={r.name} className="in-tally-row">
      <span className="in-tally-name">{r.name}</span>
      {!r.counts ? <span className="in-tally-unknown">Not known</span> : <>
        <span className="in-tally-squares" aria-hidden>{squares(r, each) ? kinds.flatMap((k, i) => Array.from({ length: Math.ceil(whole(r.counts![i]) / each) }, (_, n) => <i key={`${k.word} ${n}`} data-slot="in-key-mark" className={cx(KEY_MARK, KEY_TONES[k.tone || 'first'], `is-${k.tone || 'first'}`)} />)) : 'None'}</span>
        <span className="in-tally-said">{kinds.map((k, i) => <Key key={k.word} tone={k.tone}>{`${(r.counts![i] || 0).toLocaleString('en')} ${k.word}`}</Key>)}</span>
      </>}
      {r.end && <span className="in-tally-end">{r.end}</span>}
    </li>)}</ul>
    {each > 1 && <p className="in-tally-each" aria-hidden>{`1 square stands for ${each.toLocaleString('en')}, or for what is left.`}</p>}
  </div></div></div>;
}
