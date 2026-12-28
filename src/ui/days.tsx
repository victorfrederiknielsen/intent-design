import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { everyDay, topOf, wordsOf } from '../lib/day';
import { Facts } from './facts';
import { Room } from './room';
import { Table } from './table';

export type DaysDay = {
  /** Its date, such as 2026-12-18. */
  day: string;
  /** One for each kind. null is not known, which is not zero. */
  amounts: readonly (number | null)[] | null;
  /** Quiet words after the date, such as “today, until 15:30”, or why it is not known. */
  note?: string;
  /** What else is known of this day, such as ['Runs', 17]. It has no bar. */
  more?: readonly (readonly [name: string, value: string | number | null])[];
};

export type DaysProps = {
  /** What the amounts are, read out, such as “Cost each day”. */
  label: string;
  /** The name of the amount, or of two that add up. The first is the ink and the second the grey: show a Key for each. */
  kinds: readonly [string, string?];
  /** In any order. A day that is missing between two others is not known. */
  days: readonly DaysDay[];
  /** How an amount is written, on the scale as well. */
  format?: (amount: number) => string;
  /** The same days as a table, the last one first. The switch is yours, such as a Segmented. */
  table?: boolean;
  className?: string;
};

const plain = (n: number) => n.toLocaleString('en', { maximumSignificantDigits: 12 });
/** Dates stand at every day, every second one, or every week, two weeks and so on, counted back from the last. */
const WEEKS = [448, 224, 112, 56, 28, 14, 7];
/** So many pixels sideways, and a finger slides. */
const SLIDES = 8;

// The bars, and beside them the figures of one day. With less room the figures go on top, so that a finger does not cover them.
const LOOK = 'in-days text-in-tiny tabular-nums';
// own measure grid-cols-[minmax(0,1fr)_calc(var(--unit)*75)]: as wide as an aside, which holds the same names and values.
const CHART = 'grid grid-cols-[minmax(0,1fr)_calc(var(--unit)*75)] border-b border-in-line text-in-ink-soft @max-in-middle:grid-cols-1';
// own measure [--tall:calc(var(--unit)*40)]: how high the bars can be. The scale, the lines and the dates stand at it.
// own measure px-[var(--side)]: the sides of the bands around it, which are others in an aside.
const PLACE = 'in-days-chart [--tall:calc(var(--unit)*40)] grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-in-3 px-[var(--side)] pt-in-4 pb-in-3 @max-in-middle:gap-x-in-2 @max-in-middle:pb-in-2';
// Each number of the scale stands at its line.
// own measure h-[calc(var(--tall)+1lh)]: the bars, and half a line of text above and below them.
// own measure -mt-[.5lh]: that half above.
const SCALE = 'in-days-scale -mt-[.5lh] flex h-[calc(var(--tall)+1lh)] flex-col justify-between whitespace-nowrap text-right';
// own measure before:h-[calc(var(--tall)/2)]: the lines at the top and the middle of the scale.
const PLOT = 'in-days-plot @container relative flex touch-pan-y before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-[calc(var(--tall)/2)] before:border-y before:border-in-line before:content-[""]';
// What you press here is a place to go to, as a row is: it stays flat, and its ground changes.
// own measure h-[calc(var(--tall)+2*var(--space-1)+1lh)]: the bar and its date, with a little room above and below that.
const DAY = 'in-day relative flex h-[calc(var(--tall)+2*var(--space-1)+1lh)] min-w-0 max-w-1/4 flex-1 flex-col items-stretch justify-start part-focus-visible:z-1 part-focus-visible:-outline-offset-2';
const CHOSEN = 'bg-in-fill font-semibold text-in-ink forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]';
// own measure h-[var(--tall)]: as high as the scale.
const BAR = 'in-day-bar relative flex h-[var(--tall)] shrink-0 flex-col items-center justify-end';
// However small, an amount keeps 2 pixels. The second one has 2 more, which are the room between them.
// Where the browser chooses the colours the first amount is full and the second is a frame.
// own measure w-[max(1px,min(62%,calc(var(--unit)*8)))]: a share of the day, so there is room between two, and never wider than a bar has to be.
const PART = 'block w-[max(1px,min(62%,calc(var(--unit)*8)))] shrink-0 bg-clip-padding forced-color-adjust-none [print-color-adjust:exact]';
const FIRST = 'min-h-in-0.5 bg-in-ink forced-colors:bg-[CanvasText]', ZERO = 'min-h-in-0.5 bg-in-second forced-colors:bg-[CanvasText]';
const SECOND = 'is-second bg-in-second forced-colors:bg-[Canvas] forced-colors:outline-1 forced-colors:-outline-offset-1 forced-colors:outline-[CanvasText]', ABOVE = 'min-h-in-1 border-b-2 border-transparent forced-colors:mb-px forced-colors:border-b-0';
// Above the scale, where no amount comes: a line that stands over each day that is not fully known, however narrow. Under the chart it stands before the words that say so.
const LOST = 'in-day-lost h-in-2 bg-in-ink forced-color-adjust-none [print-color-adjust:exact] forced-colors:bg-[CanvasText]';
// own measure w-[max(1px,min(62%,2px))]: a line, and never as wide as a day of 2 pixels.
const LOST_AT = 'absolute -top-in-3 w-[max(1px,min(62%,2px))]';
// own measure top-[calc(var(--tall)+var(--space-1))]: under the bars.
const DATE = 'in-day-date absolute top-[calc(var(--tall)+var(--space-1))] flex overflow-hidden whitespace-nowrap transform-[translateX(-50%)]';
// own measure px-[var(--side)]: as in the chart.
const FIGURES = 'in-days-figures flex min-w-0 flex-col gap-in-3 border-l border-in-line px-[var(--side)] py-in-4 text-in-ink @max-in-middle:-order-1 @max-in-middle:gap-in-2 @max-in-middle:border-b @max-in-middle:border-l-0 @max-in-middle:py-in-3';
const TITLE = 'in-days-title grid text-in-small before:invisible before:min-w-0 before:font-semibold before:wrap-anywhere before:content-[attr(data-longest)] before:[grid-area:1/1]';
// With less room the names stand above their values, side by side, and in a narrow place two beside each other.
// own measure @max-in-middle:grid-cols-[repeat(auto-fit,minmax(calc(var(--unit)*24),1fr))]: as wide as the names of Facts, so as many as fit stand beside each other.
const FACTS = '@max-in-middle:grid @max-in-middle:grid-cols-[repeat(auto-fit,minmax(calc(var(--unit)*24),1fr))] @max-in-middle:gap-x-in-3 @max-in-middle:[&>*]:block @max-in-narrow:grid-cols-2 @max-in-narrow:gap-y-in-1 @max-in-narrow:[&>*]:flex @max-in-narrow:[&>*]:flex-wrap @max-in-narrow:[&>*]:gap-y-0';
const NOTE = 'in-days-note text-in-tiny text-in-ink-soft';
// The same as a table. It starts where the bars would, and on a phone its columns stand closer.
// own measure [&_tr>:first-child]:pl-[var(--side)]: the sides of the bands around it, which are others in an aside.
// own measure [&_tr>:last-child]:pr-[var(--side)]: the same at the other side.
const TABLE = '[&_tr>:first-child]:pl-[var(--side)] [&_tr>:last-child]:pr-[var(--side)] [&_tr>:not(:first-child)]:text-right [&_td:not(:first-child)]:whitespace-nowrap @max-in-narrow:[&_tr>:not(:first-child)]:pl-in-2 @max-in-narrow:[&_tr>:not(:last-child)]:pr-in-2';

/** What each day took, as bars, with the figures of the day you are on beside them. */
export function Days({ label, kinds, days: given, format = plain, table, className }: DaysProps) {
  // Kept by its date, also when it is the last day. Until someone chooses, it is the last day, also when a new one comes.
  const [chosen, setChosen] = useState<string | null>(null), [over, setOver] = useState<string | null>(null);
  const plot = useRef<HTMLDivElement>(null), held = useRef<HTMLElement | null>(null), finger = useRef<{ id: number; x: number; y: number; was: string | null; slides: boolean } | null>(null);
  // The focus goes with the day you are on, also when its own day is gone. Only a focus that was on a day moves.
  useLayoutEffect(() => {
    const el = held.current, to = plot.current?.querySelector<HTMLElement>('[aria-checked=true]');
    if (!to) held.current = null;
    if (!el || !to || el === to) return;
    const on = document.activeElement, free = !on || on === document.body;
    // In a frame that does not have the focus, it would be taken from the page around it.
    if ((el.isConnected || free) && (document.hasFocus() || window.parent === window)) to.focus({ preventScroll: true });
    else if (!el.isConnected) held.current = null;
  });
  const names = kinds.filter((k): k is string => !!k), extra = [...new Set(given.flatMap((d) => (d.more || []).map(([name]) => name)))];
  const days = everyDay(given, (day): DaysDay => ({ day, amounts: null })).map((d) => {
    const amounts = names.map((_, i) => { const a = d.amounts?.[i]; return typeof a === 'number' && isFinite(a) ? a : null; }), known = amounts.filter((a) => a !== null), all = known.length === amounts.length;
    const { weekday, date, month } = wordsOf(d.day), title = [weekday, date, month].filter(Boolean).join(' '), write = (a: number | null) => a === null ? null : format(a), sum = known.reduce((n, a) => n + a, 0);
    const figures: [string, string | null][] = [...names.map((n, i): [string, string | null] => [n, write(amounts[i]!)]), ...(names.length > 1 ? [['Total', write(all ? sum : null)] as [string, string | null]] : []), ...extra.map((n): [string, string | null] => { const v = d.more?.find((m) => m[0] === n)?.[1]; return [n, v === null || v === undefined ? null : String(v)]; })];
    return { day: d.day, note: d.note, weekday, date, month, title, amounts, all, none: !known.length, high: known.reduce((n, a) => n + Math.max(0, a), 0), figures };
  });
  const end = days.length - 1, last = days[end];
  if (!last) return null;
  const now = days.find((d) => d.day === chosen) || last, shown = days.find((d) => d.day === over) || now;
  function choose(day: string) { setOver(null); setChosen(day); }

  const unknown = <><span aria-hidden data-slot="in-days-lost" className="in-days-lost">?</span><span data-slot="in-heard" className="in-heard sr-only">not known</span></>;
  if (table) return <Room><div role="group" aria-label={label} data-slot="in-days" className={cx(LOOK, 'is-table text-in-ink', className)}>
    <Table className={TABLE} columns={['Day', ...now.figures.map(([n]) => n)]} rows={[...days].reverse().map((d): ReactNode[] => [<><span data-slot="in-days-when" className="in-days-when whitespace-nowrap">{[d.weekday.slice(0, 3), d.date, d.month.slice(0, 3)].filter(Boolean).join(' ')}</span>{d.note && <> <span data-slot="in-days-note" className={cx(NOTE, 'ml-in-1 @max-in-narrow:ml-0 @max-in-narrow:block')}>{d.note}</span></>}</>, ...d.figures.map(([, v]) => v ?? unknown)])} />
  </div></Room>;

  const top = topOf(days.map((d) => d.high)), known = days.some((d) => !d.none), high = (a: number) => ({ height: `${+(a / top * 100).toFixed(2)}%` });
  // With only zeros there is nothing to measure by. Of two that read the same, the rounding took the difference away, so only one is there.
  const zero = known ? format(0) : '', ticks = [top ? format(top) : '', top ? format(top / 2) : '', zero];
  if (ticks[0] === zero) ticks[0] = '';
  if (ticks[1] === zero || ticks[1] === ticks[0]) ticks[1] = '';

  function key(e: KeyboardEvent<HTMLDivElement>) {
    const list = [...e.currentTarget.children] as HTMLElement[], i = list.indexOf(e.target as HTMLElement);
    const to = ({ ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, PageDown: i + 7, PageUp: i - 7, Home: 0, End: end } as Record<string, number>)[e.key];
    if (i < 0 || to === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); const n = Math.max(0, Math.min(end, to)); choose(days[n]!.day); list[n]?.focus();
  }
  // When only the window loses the focus, the day still has it.
  function blur(e: FocusEvent<HTMLDivElement>) { if (document.activeElement !== e.target) held.current = null; }
  // A finger is wider than a day, so it can slide to the one it means. Up and down scrolls the page and chooses nothing.
  function touch(e: PointerEvent<HTMLDivElement>) { if (e.pointerType === 'touch' && e.isPrimary) finger.current = { id: e.pointerId, x: e.clientX, y: e.clientY, was: chosen, slides: false }; }
  function slide(e: PointerEvent<HTMLDivElement>) {
    const f = finger.current;
    if (!f || f.id !== e.pointerId) return;
    const x = Math.abs(e.clientX - f.x), y = Math.abs(e.clientY - f.y);
    if (!f.slides && (x < SLIDES || x <= y)) return;
    f.slides = true;
    const list = [...e.currentTarget.children], i = list.findIndex((x) => e.clientX < x.getBoundingClientRect().right), d = days[i < 0 ? end : i];
    if (d && d !== now) choose(d.day);
  }
  function lift(e: PointerEvent<HTMLDivElement>) {
    const f = finger.current;
    if (!f || f.id !== e.pointerId) return;
    if (f.slides && e.type === 'pointercancel') setChosen(f.was);
    finger.current = null;
  }
  const lost = days.filter((d) => !d.all).length;
  const longest = days.map((d) => d.note ? `${d.title} ${d.note}` : d.title).reduce((a, b) => b.length > a.length ? b : a);
  return <Room><div role="group" aria-label={label} data-slot="in-days" className={cx(LOOK, CHART, className)}>
    <div data-slot="in-days-chart" className={PLACE}>
      <div data-slot="in-days-scale" className={SCALE} aria-hidden>{ticks.map((t, i) => <span key={i} data-slot="in-days-tick" className="in-days-tick min-h-lh">{t}</span>)}</div>
      <div ref={plot} role="radiogroup" aria-label={label} data-slot="in-days-plot" className={cx(PLOT, days.length > 31 && 'has-months')} style={{ '--many': days.length } as CSSProperties} onKeyDown={key} onFocus={(e) => { held.current = e.target; }} onBlur={blur} onPointerDown={touch} onPointerMove={slide} onPointerUp={lift} onPointerCancel={lift} onPointerLeave={() => setOver(null)}>{days.map((d, i) => {
        const back = end - i, weeks = back ? WEEKS.find((w) => back % w === 0) : 1000;
        return <button key={d.day} type="button" role="radio" aria-checked={d === now} tabIndex={d === now ? 0 : -1} data-slot="in-day" className={cx(DAY, d === now ? CHOSEN : 'part-hover:bg-in-hover')} onClick={(e) => { choose(d.day); e.currentTarget.focus(); }} onFocus={() => { if (d !== now) choose(d.day); }} onPointerEnter={(e) => { if (e.pointerType !== 'touch') setOver(d.day); }}
          aria-label={`${d.title}${d.note ? `, ${d.note}` : ''}: ${d.figures.map(([n, v]) => `${n} ${v ?? 'not known'}`).join(', ')}`}>
          <span aria-hidden data-slot="in-day-bar" className={cx(BAR, !d.none && 'border-b border-in-line')}>
            {!d.all && <><i data-slot="in-day-lost" className={cx(LOST, LOST_AT)} /><span data-slot="in-day-unknown" className="in-day-unknown overflow-hidden text-in-small font-semibold">?</span></>}
            {d.amounts.map((a, n) => a !== null && a > 0 ? <i key={n} data-slot="in-day-part" className={cx('in-day-part', PART, n > 0 ? [SECOND, (d.amounts[0] ?? 0) > 0 ? ABOVE : 'min-h-in-0.5'] : FIRST)} style={high(a)} /> : null).reverse()}
            {d.all && !d.high && <i data-slot="in-day-zero" className={cx('in-day-zero', PART, ZERO)} />}
          </span>
          <span aria-hidden data-slot="in-day-date" className={cx(DATE, weeks ? back % 14 === 7 ? 'is-odd-week' : 'is-week' : back % 2 === 0 && 'is-second-day', !back && 'is-last')} style={weeks ? { '--every': weeks } as CSSProperties : undefined}>{days.length > 31 ? `${d.date} ${d.month.slice(0, 3)}` : <><span data-slot="in-day-week" className="in-day-week overflow-hidden after:content-['\00a0']">{d.weekday.slice(0, 3)}</span>{d.date}</>}</span>
        </button>;
      })}</div>
      {lost > 0 && <p data-slot="in-days-known" className="in-days-known col-span-full mt-in-2 flex items-center gap-in-2"><i aria-hidden data-slot="in-day-lost" className={cx(LOST, 'w-in-0.5 shrink-0')} />{`${lost} of ${days.length} ${days.length === 1 ? 'day' : 'days'} ${lost === 1 ? 'is' : 'are'} not fully known.`}</p>}
    </div>
    {/* The longest words hold the room, so nothing moves when you go to another day. */}
    <div data-slot="in-days-figures" className={FIGURES}><p data-slot="in-days-title" className={TITLE} data-longest={longest}><span data-slot="in-days-said" className="in-days-said min-w-0 wrap-anywhere [grid-area:1/1]"><strong data-slot="in-days-when" className="in-days-when font-semibold">{shown.title}</strong>{shown.note && <> <span data-slot="in-days-note" className={cx(NOTE, 'ml-in-1')}>{shown.note}</span></>}</span></p>
      <Facts className={FACTS} label={shown.title} items={shown.figures.map(([n, v]) => [n, v ?? 'Not known'] as const)} /></div>
  </div></Room>;
}
