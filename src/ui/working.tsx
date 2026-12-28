import { useEffect, useReducer } from 'react';
import { brief, count, momentOf, spoken as inWords, type Moment } from '../lib/time';

export type WorkingProps = {
  /** When it began. When that is not known, leave it out: then there are three dots. */
  since?: Moment | null;
  /** Read out. Leave it out when a word beside it says the same. The time itself is only read out with `spoken`. */
  label?: string;
  /** Read out for how long, after the label: “Works for 9 minutes”. */
  spoken?: boolean;
};

/** Something works at this moment, and for how long. It moves only as long as that is true. It is never wider than three characters, so it stands where an icon would. */
export function Working({ since, label, spoken }: WorkingProps) {
  const from = momentOf(since), known = from !== null, [, draw] = useReducer((n: number) => n + 1, 0);
  useEffect(() => { if (known) return count(draw); }, [known]);
  // Both are cut to whole seconds, so that each beat is one more and none is left out.
  const took = known ? Math.floor(Date.now() / 1000) - Math.floor(from / 1000) : 0, text = known ? brief(took) : '···', name = label && spoken && known ? `${label} for ${inWords(took)}` : label;
  return <span className="in-working" role={label ? 'img' : undefined} aria-label={name} aria-hidden={label ? undefined : true}><span aria-hidden>{text}</span></span>;
}
