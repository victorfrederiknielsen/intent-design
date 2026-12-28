import { duration } from './time';

/** One of the things that a time is made of. */
export type WorkedPart = { name: string; /** In seconds, or null when it is not known. */ worked: number | null; /** It goes on now. */ works?: boolean; /** Some of it is not known. */ partly?: boolean };
export type Worked = { worked: number | null; partly?: boolean; parts?: readonly WorkedPart[] | null; /** The sum of the parts less the total, in seconds. */ together?: number | null };
export type Sums = { lines: { name: string; text: string }[]; together: string | null; total: string };

/** The lines of a sum, in text. more: the seconds since the numbers were read, for what still works.
    From a minute on it has whole minutes, and one rule cuts them: add line by line, first what stands still, then less what was at the same time, then what works. After each line the sum so far is cut to whole minutes, and the line shows how much that sum went up.
    So the lines always give the total, each is less than a minute off, and what stands still never changes while the rest counts. */
export function sumsOf({ worked, partly, parts, together }: Worked, more: number): Sums {
  const all = (parts || []).map((p) => ({ ...p, is: p.worked === null ? null : Math.max(0, Math.floor(p.worked)) + (p.works ? more : 0) }));
  const total = worked === null ? null : Math.max(0, Math.floor(worked)) + more, known = all.filter((p) => p.is !== null), busy = known.filter((p) => p.works);
  // Each one that works beside another adds a second at the same time, for every second of the total.
  const both = Math.max(0, Math.floor(together || 0)) + more * Math.max(0, busy.length - 1), step = Math.max(total || 0, ...known.map((p) => p.is!)) < 60 ? 1 : 60;
  const steps = [...known.filter((p) => !p.works).map((p) => ({ p, n: p.is! })), ...(both ? [{ p: null, n: -both }] : []), ...busy.map((p) => ({ p, n: p.is! }))];
  const sum = steps.reduce((n, s) => n + s.n, 0), shown = new Map<WorkedPart | null, number>();
  // A few seconds that the numbers themselves are off go to the last line.
  if (steps.length && total !== null && known.length === all.length && Math.abs(sum - total) < 60) steps[steps.length - 1]!.n += total - sum;
  let at = 0;
  for (const { p, n } of steps) { const was = Math.floor(at / step); at += n; shown.set(p, Math.abs(Math.floor(at / step) - was)); }
  const text = (n: number, is: number) => step === 1 ? `${n}s` : n ? duration(n * 60000) : is ? '<1m' : '0m';
  const less = shown.get(null);
  return {
    lines: all.map((p) => ({ name: p.name, text: p.is === null ? '?' : text(shown.get(p)!, p.is) + (p.partly ? '+' : '') })),
    together: less === undefined ? null : `${less ? '−' : ''}${text(less, both)}`,
    total: total === null ? '?' : text(Math.floor(total / step), total) + (partly ? '+' : ''),
  };
}
