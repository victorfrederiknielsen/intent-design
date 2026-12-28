import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { everyDay, topOf, wordsOf } from '../lib/day';
import { Facts } from './facts';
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
};

const plain = (n: number) => n.toLocaleString('en', { maximumSignificantDigits: 12 });
/** Dates stand at every day, every second one, or every week, two weeks and so on, counted back from the last. */
const WEEKS = [448, 224, 112, 56, 28, 14, 7];
/** So many pixels sideways, and a finger slides. */
const SLIDES = 8;

/** What each day took, as bars, with the figures of the day you are on beside them. */
export function Days({ label, kinds, days: given, format = plain, table }: DaysProps) {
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

  const unknown = <><span aria-hidden className="in-days-lost">?</span><span className="in-heard">not known</span></>;
  if (table) return <div className="in-room"><div className="in-room-in"><div role="group" aria-label={label} className="in-days is-table">
    <Table columns={['Day', ...now.figures.map(([n]) => n)]} rows={[...days].reverse().map((d): ReactNode[] => [<><span className="in-days-when">{[d.weekday.slice(0, 3), d.date, d.month.slice(0, 3)].filter(Boolean).join(' ')}</span>{d.note && <> <span className="in-days-note">{d.note}</span></>}</>, ...d.figures.map(([, v]) => v ?? unknown)])} />
  </div></div></div>;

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
  return <div className="in-room"><div className="in-room-in"><div role="group" aria-label={label} className="in-days">
    <div className="in-days-chart">
      <div className="in-days-scale" aria-hidden>{ticks.map((t, i) => <span key={i} className="in-days-tick">{t}</span>)}</div>
      <div ref={plot} role="radiogroup" aria-label={label} className={cx('in-days-plot', days.length > 31 && 'has-months')} style={{ '--many': days.length } as CSSProperties} onKeyDown={key} onFocus={(e) => { held.current = e.target; }} onBlur={blur} onPointerDown={touch} onPointerMove={slide} onPointerUp={lift} onPointerCancel={lift} onPointerLeave={() => setOver(null)}>{days.map((d, i) => {
        const back = end - i, weeks = back ? WEEKS.find((w) => back % w === 0) : 1000;
        return <button key={d.day} type="button" role="radio" aria-checked={d === now} tabIndex={d === now ? 0 : -1} className="in-day" onClick={(e) => { choose(d.day); e.currentTarget.focus(); }} onFocus={() => { if (d !== now) choose(d.day); }} onPointerEnter={(e) => { if (e.pointerType !== 'touch') setOver(d.day); }}
          aria-label={`${d.title}${d.note ? `, ${d.note}` : ''}: ${d.figures.map(([n, v]) => `${n} ${v ?? 'not known'}`).join(', ')}`}>
          <span aria-hidden className={cx('in-day-bar', d.none && 'is-unknown')}>
            {!d.all && <><i className="in-day-lost" /><span className="in-day-unknown">?</span></>}
            {d.amounts.map((a, n) => a !== null && a > 0 ? <i key={n} className={cx('in-day-part', n > 0 && 'is-second')} style={high(a)} /> : null).reverse()}
            {d.all && !d.high && <i className="in-day-zero" />}
          </span>
          <span aria-hidden className={cx('in-day-date', weeks ? back % 14 === 7 ? 'is-odd-week' : 'is-week' : back % 2 === 0 && 'is-second-day', !back && 'is-last')} style={weeks ? { '--every': weeks } as CSSProperties : undefined}>{days.length > 31 ? `${d.date} ${d.month.slice(0, 3)}` : <><span className="in-day-week">{d.weekday.slice(0, 3)}</span>{d.date}</>}</span>
        </button>;
      })}</div>
      {lost > 0 && <p className="in-days-known"><i aria-hidden className="in-day-lost" />{`${lost} of ${days.length} ${days.length === 1 ? 'day' : 'days'} ${lost === 1 ? 'is' : 'are'} not fully known.`}</p>}
    </div>
    {/* The longest words hold the room, so nothing moves when you go to another day. */}
    <div className="in-days-figures"><p className="in-days-title" data-longest={longest}><span className="in-days-said"><strong className="in-days-when">{shown.title}</strong>{shown.note && <> <span className="in-days-note">{shown.note}</span></>}</span></p>
      <Facts label={shown.title} items={shown.figures.map(([n, v]) => [n, v ?? 'Not known'] as const)} /></div>
  </div></div></div>;
}
