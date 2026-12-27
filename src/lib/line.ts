import { duration } from './time';

/* What Timeline works out: words for moments, the times under its line, and what to draw of many short stretches. */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A moment as people write it: 24 Dec, 16:44. It is the time where you are. The year is only there when it is not this one. */
export function dayOf(ms: number): string { const d = new Date(ms), y = d.getFullYear(); return `${d.getDate()} ${MONTHS[d.getMonth()]}${y === new Date().getFullYear() ? '' : ` ${y}`}`; }
export function clockOf(ms: number): string { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
export function sameDay(a: number, b: number): boolean { return new Date(a).toDateString() === new Date(b).toDateString(); }
export function lengthOf(ms: number): string { return ms < 1000 ? '<1s' : duration(ms); }
export function sentence(t: string): string { return /[.?!]$/.test(t) ? t : `${t}.`; }

type Tick = { /** From 0 to 1 along the line. */ at: number; text: string };

/** The times under a line: both ends, and between them round times of the smallest step that has room for its words. room: how many letters fit. */
export function ticksOf(from: number, to: number, open: boolean, room: number): Tick[] {
  const DAY = 1440, span = (to - from) / 60000, d = new Date(from), one = sameDay(from, to), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  const end = (ms: number) => one ? clockOf(ms) : span > 3 * DAY ? dayOf(ms) : `${dayOf(ms)}, ${clockOf(ms)}`;
  const first: Tick = { at: 0, text: end(from) }, last: Tick = { at: 1, text: open ? 'now' : end(to) };
  // Where a text begins and ends, in letters. The ends stand inside the line, the others in the middle of their time.
  const left = (t: Tick) => t.at * (room - (t === last ? t.text.length : 0)) - (t === first || t === last ? 0 : t.text.length / 2);
  const clear = (a: Tick, b: Tick) => left(a) + a.text.length + 2 <= left(b);
  if (first.text === last.text || !clear(first, last)) return [first];
  const steps: [number, (k: number) => Date][] = [
    ...[1, 2, 5, 10, 15, 30, 60, 120, 180, 360, 720].map((n): [number, (k: number) => Date] => [n, (k) => new Date(y, m, day, 0, k * n)]),
    ...[1, 2, 7, 14].map((n): [number, (k: number) => Date] => [n * DAY, (k) => new Date(y, m, day + k * n)]),
    ...[1, 3, 6, 12, 60, 240].map((n): [number, (k: number) => Date] => [n * 30 * DAY, (k) => new Date(y, m + k * n, 1)]),
  ];
  for (const [step, moment] of steps) {
    if (span / step > 8) continue;
    let list: Tick[] = [];
    for (let k = 0, at; (at = +moment(k)) < to; k++) if (at > from) list.push({ at: (at - from) / (to - from), text: step < DAY && clockOf(at) !== '00:00' ? clockOf(at) : dayOf(at) });
    list = list.filter((t) => clear(first, t) && clear(t, last));
    if (list.every((t, n) => !n || clear(list[n - 1]!, t))) return [first, ...list, last];
  }
  return [first, last];
}

type Stretch = { from: number; to: number; kind: unknown };
export type Mark = { from: number; to: number; /** The stretch that a press chooses. */ at: number; many: number; thin?: boolean };

/** What to draw of stretches. One of 4 pixels or more is as wide as it lasted. One that is shorter alone keeps 2 pixels, over what is beside it.
    Where shorter ones follow each other, each 3 pixels show the kind that takes most of them, so that a thousand never make the line longer. */
export function marksOf(list: readonly Stretch[], from: number, span: number, width: number): Mark[] {
  const marks: Mark[] = [];
  let run: number[] = [];
  const px = (ms: number) => (ms - from) / span * width;
  function flush() {
    if (!run.length) return;
    const a = list[run[0]!]!.from, b = list[run[run.length - 1]!]!.to, n = Math.max(1, Math.floor((px(b) - px(a)) / 3));
    let next = 0;
    for (let c = 0; c < n; c++) {
      const l = a + (b - a) * c / n, r = a + (b - a) * (c + 1) / n, sums = new Map<unknown, { sum: number; top: number; at: number }>();
      let best: { sum: number; at: number } | null = null, many = 0;
      while (next < run.length && list[run[next]!]!.to <= l) next++;
      for (let j = next; j < run.length && list[run[j]!]!.from < r; j++) {
        const x = list[run[j]!]!, took = Math.min(x.to, r) - Math.max(x.from, l), s = sums.get(x.kind) || { sum: 0, top: 0, at: run[j]! };
        s.sum += took; if (took > s.top) { s.top = took; s.at = run[j]!; }
        sums.set(x.kind, s); many++;
        if (!best || s.sum > best.sum) best = s;
      }
      if (best) marks.push({ from: l, to: r, at: best.at, many, thin: px(r) - px(l) < 3 });
    }
    run = [];
  }
  list.forEach((x, i) => {
    if (px(x.to) - px(x.from) >= 4) { flush(); marks.push({ from: x.from, to: x.to, at: i, many: 1 }); }
    else { if (run.length && list[run[run.length - 1]!]!.to < x.from) flush(); run.push(i); }
  });
  flush();
  return marks;
}
