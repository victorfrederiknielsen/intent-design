import { useEffect, useReducer } from 'react';
import { cx } from '../lib/cx';
import { brief, count, momentOf, spoken as inWords, type Moment } from '../lib/time';

export type WorkingProps = {
  /** When it began. When that is not known, leave it out: then there are three dots. */
  since?: Moment | null;
  /** Read out. Leave it out when a word beside it says the same. The time itself is only read out with `spoken`. */
  label?: string;
  /** Read out for how long, after the label: “Works for 9 minutes”. */
  spoken?: boolean;
  className?: string;
};

// own measure w-[var(--mark)]: three characters, and the room of an icon, so the names behind both stand in one line.
const LOOK = 'in-working inline-block w-[var(--mark)] shrink-0 text-center text-in-tiny font-semibold leading-in-wide whitespace-nowrap text-in-active-ink tabular-nums';
// A lighter band goes over its ground.
const MOVES = 'bg-[linear-gradient(100deg,var(--active-ground)_35%,var(--active-over)_50%,var(--active-ground)_65%)] bg-size-[300%_100%] bg-position-[100%_0] animate-[2.4s_linear_infinite_in-working] motion-reduce:animate-none';

/** Something works at this moment, and for how long. It moves only as long as that is true. It is never wider than three characters, so it stands where an icon would. */
export function Working({ since, label, spoken, className }: WorkingProps) {
  const from = momentOf(since), known = from !== null, [, draw] = useReducer((n: number) => n + 1, 0);
  useEffect(() => { if (known) return count(draw); }, [known]);
  // Both are cut to whole seconds, so that each beat is one more and none is left out.
  const took = known ? Math.floor(Date.now() / 1000) - Math.floor(from / 1000) : 0, text = known ? brief(took) : '···', name = label && spoken && known ? `${label} for ${inWords(took)}` : label;
  return <span data-slot="in-working" className={cx(LOOK, MOVES, className)} role={label ? 'img' : undefined} aria-label={name} aria-hidden={label ? undefined : true}><span aria-hidden data-slot="in-working-time">{text}</span></span>;
}
