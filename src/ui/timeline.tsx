import { Fragment, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { clockOf, dayOf, lengthOf, marksOf, sameDay, sentence, ticksOf } from '../lib/line';
import { momentOf, type Moment } from '../lib/time';
import { TextButton } from './button';
import { Table } from './table';

/** A length as text, or why it is not known. */
export type Shown = string | { unknown: string };

export type TimelineKind = {
  key: string;
  words: string;
  /** Its pattern and colour. */
  look?: 'plan' | 'work' | 'test' | 'check' | 'machine' | 'wait' | 'you' | 'nothing' | 'orchestrator' | 'other';
  /** What it adds up to. */
  shown?: Shown | null;
};

export type TimelinePiece = { from: Moment; /** Without it, it still goes on. */ to?: Moment | null; /** The key of a kind. Without one it is not known. */ kind?: string | null; why?: string | null; /** How long it was, as text. */ shown?: string | null };

export type TimelineProps = {
  /** What it shows, read out. */
  label?: string;
  from?: Moment | null;
  /** Without it, it goes on. One that cannot be read is an end that is not known. */
  to?: Moment | null;
  /** While it goes on: until when the data counts. */
  now?: Moment | null;
  /** How long all of it was, as text. What has no text is worked out. */
  took?: string | null;
  /** In the order to show them. */
  kinds?: readonly (TimelineKind | null | undefined | false)[];
  /** A moment has one kind. What no piece covers is “Not known”. */
  pieces?: readonly TimelinePiece[] | null;
  /** The word before the line. */
  name?: string;
  /** A second line, for what waited for a person at the same time. text: more about it. */
  meanwhile?: { name?: string; words: string; look?: TimelineKind['look']; shown?: Shown | null; text?: ReactNode; pieces?: readonly TimelinePiece[] | null } | null;
  /** Why nothing is known of its time. */
  unknown?: string | null;
  /** What else to know, a sentence each. */
  notes?: readonly ReactNode[] | null;
  className?: string;
};

// The lines are for reading, so they are square and flat.
const LOOK = 'in-timeline text-in-small text-in-ink-soft wrap-anywhere';
const STRONG = 'font-semibold tabular-nums text-in-ink';
// own measure max-w-[calc(var(--unit)*200)]: longer than a line in a text, as it is one sentence and not many, and never as wide as a page.
const WORDS = 'max-w-[calc(var(--unit)*200)]';
const FIRST = cx(WORDS, 'text-in-text text-in-ink'), NEXT = cx(WORDS, 'mt-in-2');
// Every kind has a pattern of its own, so its colour is never the only sign.
const KIND: Record<string, string> = {
  plan: 'bg-[linear-gradient(to_top,var(--edge)_50%,var(--fill)_50%)]',
  work: 'bg-in-active',
  test: 'bg-[radial-gradient(circle,var(--active)_1.5px,var(--active-line)_2px)] bg-size-[5px_5px]',
  check: 'bg-[repeating-linear-gradient(90deg,var(--active)_0_2px,var(--active-line)_2px_5px)]',
  machine: 'bg-[repeating-linear-gradient(0deg,var(--edge)_0_1px,var(--ground)_1px_4px)]',
  wait: 'bg-in-fill shadow-[inset_0_0_0_1px_var(--edge)]',
  you: 'border-y-2 border-in-asks-ink bg-in-asks',
  nothing: 'bg-[repeating-linear-gradient(135deg,var(--edge)_0_1px,var(--ground)_1px_5px)] shadow-[inset_0_0_0_1px_var(--edge)]',
  orchestrator: 'bg-[repeating-linear-gradient(45deg,var(--active)_0_3px,var(--active-line)_3px_7px)]',
  other: 'bg-[repeating-conic-gradient(var(--edge)_0_25%,var(--ground)_0_50%)] bg-size-[10px_10px]',
  unknown: 'border border-dashed border-in-edge bg-in-ground',
};
// own measure grid-cols-[fit-content(calc(var(--unit)*24))_minmax(0,1fr)]: a name of two words fits, and the line has the rest.
const NAMED = 'grid-cols-[fit-content(calc(var(--unit)*24))_minmax(0,1fr)] gap-x-in-3 max-md:grid-cols-[minmax(0,1fr)]';
// own measure h-[calc(var(--unit)*5)]: high enough to press, and a pattern of 5 pixels fits in it a whole number of times.
// own measure h-[calc(var(--unit)*2.5)]: half of that, as what waited is said beside the line itself.
const HIGH = 'h-[calc(var(--unit)*5)]', THIN = 'h-[calc(var(--unit)*2.5)]';
// A moment stands under a small line of its own. The first and the last one stay inside the chart.
const MOMENT = 'absolute top-in-1 before:absolute before:bottom-full before:h-in-1 before:border-l before:border-in-edge before:content-[""]';
const MOMENTS = { first: 'before:left-0', last: 'transform-[translateX(-100%)] before:right-0', other: 'transform-[translateX(-50%)] before:left-1/2' };
// The longest text holds the room, so nothing below moves when another stretch is chosen.
const SAID = 'in-timeline-said grid before:invisible before:content-[attr(data-longest)_/_""] before:[grid-area:1/1]';
const LIST = 'text-in-small tabular-nums wrap-break-word [&_table]:text-in-small [&_tr>*]:px-in-3 [&_tr>*]:py-in-1 max-md:[&_tr>*]:px-in-2';

const strong = (text: ReactNode) => <b data-slot="in-timeline-strong" className={STRONG}>{text}</b>;

type Kind = { words: string; look?: string; shown?: Shown | null };
type Stretch = { from: number; to: number; kind: Kind; why?: string | null; shown?: string | null };
type Lane = { name?: string; thin?: boolean; list: Stretch[] };

const NOT_KNOWN: Kind = { words: 'Not known', look: 'unknown' };
const total = (list: readonly Stretch[]) => list.reduce((n, x) => n + x.to - x.from, 0);
const unknown = (shown: { unknown: string }) => sentence(shown.unknown || 'Nothing says why');

/** When something happened, on a line from its beginning to its end, and what each kind of time adds up to. */
export function Timeline(p: TimelineProps) {
  const from = momentOf(p.from), given = momentOf(p.to), open = p.to === undefined || p.to === null, id = useId(), line = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ width: 600, letters: 80 }), [pick, setPick] = useState<{ lane: number; from: number } | null>(null), [all, setAll] = useState(false), known = from !== null;
  useLayoutEffect(() => {
    const el = line.current;
    if (!el) return;
    function measure() { const w = el!.clientWidth; if (w) setRoom((was) => was.width === w ? was : { width: w, letters: w / parseFloat(getComputedStyle(el!).fontSize) / .6 }); }
    measure();
    const sizes = new ResizeObserver(measure); sizes.observe(el);
    return () => sizes.disconnect();
  }, [known]);
  const why = p.unknown ? sentence(p.unknown) : null;
  if (from === null) return <div data-slot="in-timeline" className={cx(LOOK, p.className)} role="group" aria-label={p.label}><p data-slot="in-timeline-words" className={FIRST}>{strong('Not known when it began.')}{why && ` ${why}`}</p></div>;
  const start = from;
  let last = open ? momentOf(p.now) : given;
  // An end that cannot be read is not known. The line then goes as far as the data does.
  if (last === null) last = (p.pieces || []).reduce((n, x) => Math.max(n, momentOf(x.to) || 0), 0) || momentOf(p.now) || Date.now();
  const ends = Math.max(start, last), span = Math.max(1, ends - start), one = sameDay(start, ends);
  const kinds = (p.kinds || []).filter((k): k is TimelineKind => !!k), also = p.meanwhile ? { look: 'you', ...p.meanwhile } : null;
  // In order, inside the line and never two at once. With `kindOf` it is the line itself: what is left between them is not known.
  function cut(pieces: readonly TimelinePiece[] | null | undefined, kindOf: ((x: TimelinePiece) => Kind) | null): Stretch[] {
    const out: Stretch[] = [];
    let at = start;
    (pieces || []).map((x) => ({ from: momentOf(x.from), to: x.to === null || x.to === undefined ? ends : momentOf(x.to), given: x })).filter((x): x is { from: number; to: number; given: TimelinePiece } => x.from !== null && x.to !== null).sort((a, b) => a.from - b.from).forEach((x) => {
      const a = Math.max(at, x.from), b = Math.min(ends, x.to);
      if (b <= a) return;
      if (kindOf && a - at >= 1000) out.push({ from: at, to: a, kind: NOT_KNOWN });
      out.push({ from: a, to: b, why: x.given.why, shown: x.given.shown, kind: kindOf ? kindOf(x.given) : also! }); at = b;
    });
    if (kindOf && ends - at >= 1000) out.push({ from: at, to: ends, kind: NOT_KNOWN });
    return out;
  }
  const main = cut(p.pieces, (x) => kinds.find((k) => k.key === x.kind) || NOT_KNOWN), lanes: Lane[] = [{ name: p.name, list: main }];
  if (also && (also.pieces || []).length) { const list = cut(also.pieces, null); if (list.length) lanes.push({ name: also.name, thin: true, list }); }
  const named = lanes.some((l) => l.name);
  // The only stretch of a kind says what its sum says: two roundings of one length would differ.
  const long = (x: Stretch, list: readonly Stretch[]): string => x.shown || typeof x.kind.shown === 'string' && x.kind.shown && list.filter((y) => y.kind === x.kind).length === 1 && x.kind.shown || lengthOf(x.to - x.from);
  function when(a: number, b: number) {
    const text = (ms: number) => one ? clockOf(ms) : `${dayOf(ms)}, ${clockOf(ms)}`;
    if (open && b === ends) return `${text(a)} until now`;
    return text(a) === text(b) ? `at ${text(a)}` : `${text(a)} to ${sameDay(a, b) ? clockOf(b) : text(b)}`;
  }
  const told = (x: Stretch, list: readonly Stretch[]) => `${x.kind.words} ${long(x, list)}, ${when(x.from, x.to)}.${x.why ? ` ${sentence(x.why)}` : ''}`;
  const on = pick ? lanes[pick.lane]?.list : undefined, chosen = on ? on.findIndex((x) => x.from === pick!.from) : -1, is = on?.[chosen];
  function choose(lane: number, i: number) { const x = lanes[lane]!.list[i]; setPick(x ? { lane, from: x.from } : null); }
  // The sums: the kinds that are there, and what is not known of the line itself.
  const lost = main.filter((x) => x.kind === NOT_KNOWN);
  const sums = [...kinds.map((k): [Kind, string] => { const mine = main.filter((x) => x.kind === k); return [k, k.shown && typeof k.shown === 'object' ? 'not known' : k.shown as string || (mine.length ? lengthOf(total(mine)) : '')]; }), [NOT_KNOWN, lost.length ? lengthOf(total(lost)) : ''] as [Kind, string]].filter((s) => s[1]);

  function longestStill() {
    // Two that follow each other for different reasons are one time in which nothing happened.
    const times: { from: number; to: number; of: Stretch[] }[] = [];
    for (const x of main) { const before = times[times.length - 1]; if (x.kind.look !== 'nothing') continue; if (before && before.to === x.from) { before.to = x.to; before.of.push(x); } else times.push({ from: x.from, to: x.to, of: [x] }); }
    if (!times.length) return null;
    const still = times.reduce((a, b) => a.to - a.from >= b.to - b.from ? a : b), kind = still.of[0]!.kind;
    // One reason stands alone. Of several each has its own length, so that none seems to have taken all of it.
    const whys = [...still.of.reduce((m, x) => { const t = x.why || 'Not known why'; return m.set(t, (m.get(t) || 0) + x.to - x.from); }, new Map<string, number>())].sort((a, b) => b[1] - a[1]);
    const reasons = whys.map(([t, ms]) => whys.length === 1 ? sentence(t) : `${t.replace(/\.$/, '')} (${lengthOf(ms)}).`).join(' ');
    const length = still.of.length === 1 ? long(still.of[0]!, main) : main.filter((x) => x.kind === kind).length === still.of.length && typeof kind.shown === 'string' && kind.shown || lengthOf(still.to - still.from);
    return <p data-slot="in-timeline-words" className={NEXT}>{'The longest time that nothing happened: '}{strong(length)}{`, ${when(still.from, still.to)}. ${reasons}`}</p>;
  }
  function lead() {
    const took = strong(p.took || lengthOf(ends - start)), today = sameDay(start, Date.now()), full = (ms: number) => `${dayOf(ms)}, ${clockOf(ms)}`;
    if (open) return <p data-slot="in-timeline-words" className={FIRST}>{'Running for '}{took}{`, since ${today ? `${clockOf(start)} today` : full(start)}.`}</p>;
    if (given === null) return <p data-slot="in-timeline-words" className={FIRST}>{`It began ${full(start)}. `}{strong('Not known when it ended.')}{p.took && ` It took ${p.took}.`}</p>;
    return <p data-slot="in-timeline-words" className={FIRST}>{'It took '}{took}{one ? `, from ${clockOf(start)} to ${clockOf(ends)}${today ? ' today' : ` on ${dayOf(start)}`}` : `, from ${full(start)} to ${full(ends)}`}.</p>;
  }
  function lane(l: Lane, n: number) {
    const list = l.list, at = is && pick!.lane === n ? chosen : -1, marks = marksOf(list, start, span, room.width);
    function key(e: KeyboardEvent) {
      const end = list.length - 1, to = ({ ArrowRight: at + 1, ArrowUp: at + 1, ArrowLeft: at < 0 ? end : at - 1, ArrowDown: at < 0 ? end : at - 1, PageUp: at + 10, PageDown: at < 0 ? end : at - 10, Home: 0, End: end } as Record<string, number>)[e.key];
      if (e.key === 'Escape' && at >= 0) { e.preventDefault(); e.stopPropagation(); return setPick(null); }
      if (to === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); choose(n, Math.max(0, Math.min(end, to)));
    }
    // A finger covers about 24 pixels, so within 10 of a smaller stretch the nearest one wins. Well inside a larger one that never happens. A mouse is exact and gets help only with the thinnest.
    function press(e: MouseEvent) {
      const b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left, mouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse', reach = mouse ? 4 : 10;
      const px = (ms: number) => (ms - start) / span * b.width, off = (m: { from: number; to: number }) => Math.abs((px(m.from) + px(m.to)) / 2 - x);
      const under = marks.find((m) => x >= px(m.from) && x <= px(m.to));
      const hit = marks.filter((m) => px(m.to) - px(m.from) < 24 && (m === under || (m.thin || !mouse) && x >= px(m.from) - reach && x <= px(m.to) + reach)).sort((a, b) => off(a) - off(b))[0] || under;
      if (hit) choose(n, hit.at === at ? -1 : hit.at);
    }
    function style(a: number, b: number, thin?: boolean): CSSProperties { const x = (a - start) / span * 100, w = (b - a) / span * 100; return thin ? { left: `min(${x}%, 100% - 2px)`, width: 2 } : { left: `${x}%`, width: `calc(${w}% - 1px)` }; }
    const slider = list.length ? { role: 'slider', tabIndex: 0, 'aria-label': [p.label, l.name].filter(Boolean).join(', ') || 'Time', 'aria-valuemin': 0, 'aria-valuemax': list.length, 'aria-valuenow': at + 1, 'aria-valuetext': at < 0 ? `None chosen of ${list.length}` : told(list[at]!, list), onKeyDown: key, onClick: press } : {};
    return <Fragment key={n}><span data-slot="in-timeline-name" className={cx('in-timeline-name', named ? 'max-md:mt-in-1' : 'hidden')} aria-hidden>{l.name}</span>
      <div data-slot="in-timeline-line" className={cx('in-timeline-line outline-offset-0', l.thin ? 'py-in-2' : 'py-in-1', list.length && 'cursor-pointer')} {...slider}><span data-slot="in-timeline-marks" className={cx('in-timeline-marks relative block bg-in-hover', l.thin ? THIN : HIGH)}>
        {marks.map((m, i) => { const x = list[m.at]!; return <i key={i} data-slot="in-timeline-mark" data-look={x.kind.look || 'work'} data-short={m.thin || undefined} className={cx('absolute inset-y-0', KIND[x.kind.look || 'work'], m.thin && 'z-1')} title={m.many > 1 ? `${m.many} short stretches, mostly ${x.kind.words}` : told(x, list)} style={style(m.from, m.to, m.thin)} />; })}
        {is && at >= 0 && <span data-slot="in-timeline-chosen" className="in-timeline-chosen pointer-events-none absolute inset-y-0 z-2 -my-in-1 outline-2 outline-in-ink" style={{ left: `clamp(0px, ${(is.from - start) / span * 100}%, 100% - 2px)`, width: `max(2px, ${(is.to - is.from) / span * 100}%)` }} />}
      </span></div></Fragment>;
  }
  const texts = lanes.flatMap((x) => x.list.map((y) => told(y, x.list))), hint = 'Press the line to read about a stretch, or use the arrow keys.';
  const many = texts.length, longest = texts.reduce((a, b) => b.length > a.length ? b : a, hint);
  function table(l: Lane, n: number) {
    const whys = l.list.some((x) => x.why);
    return <div key={n} role="group" aria-label={l.name} data-slot="in-timeline-list" className="mt-in-3">{lanes.length > 1 && <p aria-hidden data-slot="in-timeline-words">{l.name}</p>}<Table className={LIST} columns={['When', 'What', 'How long', ...(whys ? ['Why'] : [])]} rows={l.list.map((x) => [when(x.from, x.to), x.kind.words, long(x, l.list), ...(whys ? [x.why || ''] : [])])} /></div>;
  }
  return <div data-slot="in-timeline" className={cx(LOOK, p.className)} role="group" aria-label={p.label}>
    {lead()}{why && <p data-slot="in-timeline-words" className={NEXT}>{why}</p>}
    <div data-slot="in-timeline-lanes" className={cx('in-timeline-lanes mt-in-4 grid items-center text-in-tiny', named ? NAMED : 'grid-cols-[minmax(0,1fr)]')}>{lanes.map(lane)}
      <div ref={line} data-slot="in-timeline-axis" className="in-timeline-axis relative -col-start-2 h-in-6 whitespace-nowrap tabular-nums text-in-ink-faint" aria-hidden>{ticksOf(start, ends, open, room.letters).map((t, i) => <span key={i} data-slot="in-timeline-moment" className={cx(MOMENT, MOMENTS[t.at === 0 ? 'first' : t.at === 1 ? 'last' : 'other'])} style={{ left: `${t.at * 100}%` }}>{t.text}</span>)}</div>
    </div>
    {many > 0 && <p data-slot="in-timeline-said" className={cx(NEXT, SAID)} data-longest={`${longest} mmmm`}><span data-slot="in-timeline-now" className="[grid-area:1/1]">{is ? <>{strong(is.kind.words)}{told(is, on!).slice(is.kind.words.length)}</> : hint}</span></p>}
    {sums.length > 0 && <ul data-slot="in-timeline-sums" className="in-timeline-sums my-in-3 flex flex-wrap gap-x-in-6 gap-y-in-1" aria-label="Each kind of time">{sums.map(([k, text], i) => <li key={i} data-slot="in-timeline-sum" className="whitespace-nowrap"><i aria-hidden data-slot="in-timeline-mark" data-look={k.look || 'work'} className={cx('mr-in-2 inline-block h-in-3 w-in-4 align-[-1px]', KIND[k.look || 'work'])} />{`${k.words} `}{strong(text)}</li>)}</ul>}
    {kinds.map((k, i) => k.shown && typeof k.shown === 'object' && <p key={`u${i}`} data-slot="in-timeline-words" className={NEXT}>{`${k.words} is not known. ${unknown(k.shown)}`}</p>)}
    {also && (also.shown || lanes[1]) && <p data-slot="in-timeline-words" className={NEXT}>{also.shown && typeof also.shown === 'object' ? `${also.words} is not known. ${unknown(also.shown)}` : <><span data-slot="in-timeline-you" className="in-timeline-you bg-in-asks-ground px-in-1 py-in-0.5 font-medium text-in-asks-ink">{`${also.words} ${also.shown || lengthOf(total(lanes[1]!.list))}`}</span>{also.text && <> {also.text}</>}</>}</p>}
    {longestStill()}
    {(p.notes || []).map((t, i) => <p key={`n${i}`} data-slot="in-timeline-words" className={NEXT}>{t}</p>)}
    {many > 1 && <div data-slot="in-timeline-all" className="in-timeline-all mt-in-2"><TextButton className="min-h-in-6" aria-expanded={all} aria-controls={all ? id : undefined} onClick={() => setAll(!all)}>{all ? 'Hide the list' : `Show all ${many} stretches as a list`}</TextButton>{all && <div id={id} data-slot="in-timeline-lists">{lanes.map(table)}</div>}</div>}
  </div>;
}
