import { useEffect, useReducer } from 'react';
import { brief, count, momentOf, type Moment } from '../lib/time';

export type WorkingProps = {
  /** When it began. When that is not known, leave it out: then there are three dots. */
  since?: Moment | null;
  /** Read out. Leave it out when a word beside it says the same. The time itself is not read out. */
  label?: string;
};

/** Something works at this moment, and for how long. It moves only as long as that is true. It is never wider than three characters, so it stands where an icon would. */
export function Working({ since, label }: WorkingProps) {
  const from = momentOf(since), known = from !== null, [, draw] = useReducer((n: number) => n + 1, 0);
  useEffect(() => { if (known) return count(draw); }, [known]);
  // Both are cut to whole seconds, so that each beat is one more and none is left out.
  const text = known ? brief(Math.floor(Date.now() / 1000) - Math.floor(from / 1000)) : '···';
  return <span className="in-working" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}><span aria-hidden>{text}</span></span>;
}
