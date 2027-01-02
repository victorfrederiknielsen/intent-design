import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref, type RefObject } from 'react';
import { composing } from '../lib/composing';
import { cx } from '../lib/cx';
import { useLow, usePhone, useTouch } from '../lib/phone';
import { TOP, usePlaced, type Placed } from '../lib/placed';
import { useLate } from '../lib/time';
import { Button } from './button';
import { CHECKBOX } from './checkbox';
import { Icon } from './icon';
import { LineNote } from './line-note';
import { Loading } from './loading';
import { ANCHOR, MENU, OVER } from './menu';
import { Modal } from './modal';
import type { Trigger } from './popover';
import { Working } from './working';

export type PickMenuItem<Id extends string | number = string | number> = {
  id: Id;
  title: string;
  /** A word or two beside it, such as its kind. You can search for it too. Leave it out when the heading of its group says the same: that stands beside it while it is among the chosen ones on top. */
  meta?: string;
};

export type PickMenuProps<Id extends string | number = string | number> = {
  /** What you choose, read out, such as “Link to”. */
  label: string;
  /** All that can be chosen, also what is chosen already. A group without a label has no heading. */
  groups: readonly { label?: string; items: readonly PickMenuItem<Id>[] }[];
  /** The ids of those that are chosen. */
  picked: readonly Id[];
  /** One was ticked, or its tick was taken away. Give back a promise, and the row waits for it. When that fails, the tick goes back and the message of the error says why, so write it for a person. */
  onPick: (id: Id, on: boolean) => void | PromiseLike<unknown>;
  /** In the field, and read out as its name. */
  placeholder?: string;
  /** The list is not there yet. */
  loading?: boolean;
  /** What it says when there is nothing to choose from, or why the list did not come. */
  note?: ReactNode;
  /** A Button, TextButton or IconButton. Without one, and without `open`, it is drawn in place, as a sample. */
  trigger?: Trigger;
  /** Instead of a trigger, when the app opens it itself, such as from a choice in a menu. */
  open?: boolean | null;
  onClose?: () => void;
  /** With `open`: what it stands at, and where the focus goes when it closes. Without it that is what had the focus when it opened, which after a choice in a Menu is the button of that menu. When nothing had it, it opens in the middle of the window. */
  button?: HTMLElement | RefObject<HTMLElement | null> | null;
  align?: 'start' | 'end';
  /** Of what opens. */
  className?: string;
};

/** A tick that is on its way, or that was refused, with the reason. */
type Change = { on: boolean; why?: string };
type Picks<Id> = { changes: ReadonlyMap<Id, Change>; isOn: (id: Id) => boolean; pick: (id: Id) => void; /** The refused one whose reason is in sight. */ shown: Id | null; show: (id: Id) => void };
type BoxProps<Id extends string | number> = Pick<PickMenuProps<Id>, 'label' | 'groups' | 'placeholder' | 'loading' | 'note'> & { picks: Picks<Id>; onDone?: () => void; /** Of the whole, for what places it. */ box?: Ref<HTMLDivElement>; className?: string };

// own measure w-[calc(var(--unit)*90)]: a title of a few words and its kind fit on one line.
const WIDE = 'p-0 w-[calc(var(--unit)*90)] max-w-full';
// own measure max-h-[min(calc(var(--unit)*100),calc(100vh-2*var(--space-1)-2px))]: about ten rows, and never more than the window with its own edge.
const HIGH = 'max-h-[min(calc(var(--unit)*100),calc(100vh-2*var(--space-1)-2px))]';
// own measure h-[var(--bar-height)]: as high as the bars of the page.
const SEARCH = 'in-pick-menu-search flex h-[var(--bar-height)] shrink-0 items-center gap-in-3 border-b border-in-line px-in-3 text-in-ink-soft [@media(pointer:coarse)]:h-in-12';
// On a touch screen the words are larger: a phone zooms in on a field with small ones, and the page is then out of its place.
const FIELD = 'h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-in-text text-in-ink outline-none placeholder:text-in-ink-faint placeholder:opacity-100 [@media(pointer:coarse)]:text-in-prose';
// own measure min-h-[calc(var(--unit)*36)]: room for a reason of two lines under a list of one row, and the same while it loads.
const ROOM = 'flex min-h-[calc(var(--unit)*36)] flex-col';
const LIST = 'in-pick-menu-list min-h-0 flex-1 overflow-y-auto overscroll-contain p-in-1 outline-none';
// Every row is as high as the others: what is too long is cut, and a reason stands under the list.
const ROW = 'in-pick-menu-item flex h-in-control w-full items-center gap-in-3 rounded-in-sm px-in-2 text-in-text [@media(pointer:coarse)]:h-in-12';
const END = 'flex max-w-1/2 shrink-0 items-center gap-in-2 text-in-tiny';
// own measure max-w-[calc(var(--unit)*140)]: on a wide touch screen as wide as a Palette.
const SHEET = 'p-0 top-auto bottom-auto mx-auto my-0 w-full max-w-[calc(var(--unit)*140)] overflow-hidden rounded-t-in-md border border-b-0 border-in-line bg-in-ground shadow-in-lg';

/** The second words of a row, or how its change goes. */
function End({ meta, change }: { meta?: string; change?: Change }) {
  const late = useLate(!!change && !change.why);
  if (change?.why) return <span data-slot="in-pick-menu-end" className={cx(END, 'text-in-failed-ink')}><Icon name="circle-alert" size={14} /><span data-slot="in-pick-menu-word">Not changed</span></span>;
  if (late) return <span data-slot="in-pick-menu-end" className={cx(END, 'text-in-ink-soft')}><Working /><span data-slot="in-pick-menu-word">Saving</span></span>;
  return meta ? <span data-slot="in-pick-menu-end" className={cx(END, 'text-in-ink-soft')}><span data-slot="in-pick-menu-word" className="truncate">{meta}</span></span> : null;
}

/** The order of the rows is that of the moment it opened, so none moves while you tick: what was chosen then comes first. What comes later goes to the end of its group. */
function useOrder<Id extends string | number>(groups: BoxProps<Id>['groups'], isOn: (id: Id) => boolean, loading?: boolean) {
  const kept = useRef<{ first: Set<Id>; at: Map<Id, number> } | null>(null), all = groups.flatMap((g) => g.items.map((x) => ({ ...x, from: g.label })));
  if (!kept.current && !loading && all.length) kept.current = { first: new Set(all.filter((x) => isOn(x.id)).map((x) => x.id)), at: new Map() };
  const order = kept.current; if (!order) return null;
  for (const x of all) if (!order.at.has(x.id)) order.at.set(x.id, order.at.size);
  const sorted = (items: typeof all) => [...items].sort((a, b) => order.at.get(a.id)! - order.at.get(b.id)!);
  return [{ key: 'first', label: undefined, items: sorted(all.filter((x) => order.first.has(x.id)).map((x) => ({ ...x, meta: x.meta || x.from }))) }, ...groups.map((g, i) => ({ key: g.label || i, label: g.label, items: sorted(g.items.filter((x) => !order.first.has(x.id)).map((x) => ({ ...x, from: g.label }))) }))];
}

function PickBox<Id extends string | number>({ label, groups, placeholder = 'Search', loading, note, picks, onDone, box, className }: BoxProps<Id>) {
  const [words, setWords] = useState(''), [at, setAt] = useState<Id | null>(null), id = useId(), room = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  // With the arrows you left the words, so Space ticks. Once you type again, it is a space.
  const [moved, setMoved] = useState(false), high = useRef(0), had = useRef<Element | null>(null);
  const given = useOrder(groups, picks.isOn, loading), want = words.toLowerCase().split(/\s+/).filter(Boolean), q = want.length > 0;
  const shown = (given || []).map((g) => ({ ...g, items: q ? g.items.filter((x) => { const t = `${x.title} ${x.meta || ''} ${x.from || ''}`.toLowerCase(); return want.every((w) => t.includes(w)); }) : g.items })).filter((g) => g.items.length);
  const all = shown.flatMap((g) => g.items), found = all.findIndex((x) => x.id === at), on = found < 0 && q && all.length ? 0 : found;
  // It keeps the height of the whole list while you search, so the field and the rows stay where they are.
  useLayoutEffect(() => {
    const el = list.current!, keep = () => { if (el.scrollHeight > high.current) { high.current = el.scrollHeight; room.current!.style.flexBasis = `${high.current}px`; } };
    keep(); const sizes = new ResizeObserver(keep); sizes.observe(el); return () => sizes.disconnect();
  }, [given === null, groups]);
  // What you pressed in the words of the app can go, such as “Try again” once it loads. Then the keys are still for this.
  useLayoutEffect(() => { if (had.current && !had.current.isConnected) { had.current = null; if (!document.activeElement || document.activeElement === document.body) room.current!.parentElement!.focus({ preventScroll: true }); } });
  const refused = picks.shown === null ? undefined : picks.changes.get(picks.shown)?.why, of = groups.flatMap((g) => g.items).find((x) => x.id === picks.shown);

  function go(i: number) {
    const to = all[(i + all.length) % all.length]!, n = all.indexOf(to);
    setAt(to.id); setMoved(true); picks.show(to.id);
    // The first one brings the heading above it along.
    if (n) document.getElementById(id + n)?.scrollIntoView({ block: 'nearest' }); else list.current!.scrollTop = 0;
  }
  function type(text: string) { setWords(text); setAt(null); setMoved(false); list.current!.scrollTop = 0; }
  function key(e: KeyboardEvent) {
    if (composing(e.nativeEvent)) return;
    const k = e.key, inside = e.target === input.current;
    // On a touch screen the whole has the focus at first, and anywhere after a press on words that you can select. You can go on from there.
    if (!inside && e.target !== e.currentTarget) return;
    if (!inside && (k.startsWith('Arrow') || (k.length === 1 || k === 'Backspace') && !e.metaKey && !e.ctrlKey && !e.altKey)) input.current!.focus();
    if (k === 'ArrowDown' && all.length) go(on + 1);
    else if (k === 'ArrowUp' && all.length) go(on < 0 ? -1 : on - 1);
    else if ((k === 'Enter' || k === ' ' && moved) && all[on]) { if (!e.repeat) picks.pick(all[on].id); }
    else { if (k === 'ArrowLeft' || k === 'ArrowRight') setMoved(false); return; }
    e.preventDefault();
  }
  // A press beside the rows leaves the focus where it is. Words that you may want to copy can be selected: then the whole has it.
  function down(e: MouseEvent) { if (!(e.target as Element).closest('input, button, a, [data-slot=in-pick-menu-none], [data-slot=in-linenote]')) e.preventDefault(); }
  const none = given === null ? loading ? null : note || 'There is nothing to choose from.' : all.length ? null : q ? `Nothing matches “${words.trim()}”.` : note || 'There is nothing to choose from.';
  let n = 0;
  return <div ref={box} data-slot="in-pick-menu-box" tabIndex={-1} className={cx('flex flex-col outline-none', className)} onKeyDown={key} onMouseDown={down} onFocus={(e) => { had.current = e.target; }} onBlur={() => { had.current = null; }}>
    <div data-slot="in-pick-menu-search" className={SEARCH}>
      <Icon name="search" />
      <input ref={input} role="combobox" aria-label={placeholder} aria-expanded={all.length > 0} aria-controls={id} aria-autocomplete="list" aria-activedescendant={on >= 0 ? id + on : undefined} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder={placeholder} value={words} onChange={(e) => type(e.target.value)} onClick={() => setMoved(false)} data-slot="in-pick-menu-input" className={FIELD} />
      {onDone && <Button size="sm" variant="outline" onClick={onDone}>Done</Button>}
    </div>
    <div ref={room} data-slot="in-pick-menu-room" className={ROOM}>
      <div ref={list} id={id} role="listbox" aria-label={label} aria-multiselectable tabIndex={-1} data-slot="in-pick-menu-list" className={cx(LIST, !all.length && 'hidden')}>{shown.map((g, i) => <div key={g.key} role="group" aria-label={g.label || (g.key === 'first' ? 'Chosen when it opened' : undefined)} data-slot="in-pick-menu-group" className={cx(i > 0 && 'mt-in-1 border-t border-in-line pt-in-1')}>
        {g.label && <div aria-hidden data-slot="in-menu-label" className={MENU.label}>{g.label}</div>}
        {g.items.map((x) => {
          const i = n++, change = picks.changes.get(x.id), ticked = picks.isOn(x.id), busy = !!change && !change.why;
          return <button key={x.id} id={id + i} type="button" role="option" aria-selected={ticked} aria-busy={busy || undefined} tabIndex={-1} title={x.title} data-slot="in-pick-menu-item" data-at={i === on || undefined} className={cx(ROW, i === on && MENU.on)}
            onMouseDown={(e) => e.preventDefault()} onMouseMove={(e) => { if (i !== on && (e.movementX || e.movementY)) { setAt(x.id); picks.show(x.id); } }} onClick={() => { setAt(x.id); picks.pick(x.id); }}>
            <span data-slot="in-pick-menu-tick" className={cx('relative flex size-in-4 shrink-0 items-center', busy && 'opacity-50')}><span data-slot="in-pick-menu-well" data-on={ticked || undefined} className={cx(CHECKBOX.box, CHECKBOX.on)} /><Icon name="check" size={12} className={cx(CHECKBOX.mark, CHECKBOX.onMark)} /></span>
            <span data-slot="in-pick-menu-title" className="min-w-0 flex-1 truncate">{x.title}</span>{' '}<End meta={x.meta} change={change} />
          </button>;
        })}
      </div>)}</div>
      {!all.length && <div data-slot="in-pick-menu-none" className="in-pick-menu-none flex-1 p-in-3 text-in-small wrap-anywhere text-in-ink-soft">{none || <Loading />}</div>}
      {refused && of && <LineNote tone="fail" className="shrink-0 border-t border-b-0 px-in-3 max-md:px-in-3 [&>*]:min-w-0"><strong data-slot="in-pick-menu-of" className="block truncate font-medium">{of.title}</strong><span data-slot="in-pick-menu-why" className="wrap-anywhere">{refused}</span></LineNote>}
    </div>
    <span role="status" data-slot="in-heard" className="in-heard sr-only">{!all.length && given ? none : q ? `${all.length}${all.length === 1 ? ' result' : ' results'}` : ''}</span>
  </div>;
}

type OpenProps<Id extends string | number> = BoxProps<Id> & Omit<Placed, 'button'> & { button: HTMLElement | null; id: string; /** The button opens and closes it. */ own: boolean };

/** Beside its button. */
function Beside<Id extends string | number>({ id, button, own, align, close, className, ...rest }: OpenProps<Id>) {
  const ref = useRef<HTMLDivElement>(null), field = () => ref.current!.querySelector('input')!;
  usePlaced(ref, { button, align, close, grows: true }, () => field().focus());
  // A press on a button that does something else, such as open its menu, closes this one first.
  useEffect(() => {
    if (own || !button) return;
    // What had the focus can be something large with this in it.
    const press = (e: Event) => { if (!ref.current!.contains(e.target as Node)) close(); };
    button.addEventListener('pointerdown', press); return () => button.removeEventListener('pointerdown', press);
  });
  function key(e: KeyboardEvent) {
    // The Escape that drops a word is not for what is around the list either, such as a form.
    if (composing(e.nativeEvent)) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); } return; }
    // Tab goes on from the button, unless there is something to press in the words of the app.
    if (e.key === 'Tab') { if (!(e.target as Element).closest('a, button') && (e.shiftKey || !ref.current!.querySelector('[data-slot=in-pick-menu-none] :is(a, button)'))) { button?.focus(); close(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); button?.focus(); close(); }
  }
  function leave(e: FocusEvent) { if (e.relatedTarget && !ref.current!.contains(e.relatedTarget as Node) && e.relatedTarget !== button) close(); }
  return <div ref={ref} id={id} role="dialog" aria-label={rest.label} {...TOP} data-slot="in-pick-menu" className={cx(MENU.box, OVER, 'in-pick-menu', WIDE, className)} onKeyDown={key} onBlur={leave}><PickBox {...rest} className={HIGH} /></div>;
}

/** At the bottom of a phone, where the thumb is, over a page that waits. */
function Sheet<Id extends string | number>({ button, close, touch, className, ...rest }: BoxProps<Id> & Pick<OpenProps<Id>, 'button' | 'close'> & { touch: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  useLow(box);
  // With a finger the keyboard comes when you press the field, and until then you see more of the list. This is after the dialog is open, which gives the focus to the first field.
  useLayoutEffect(() => { (touch ? box.current! : box.current!.querySelector('input')!).focus({ preventScroll: true }); }, []);
  return <Modal label={rest.label} onClose={close} back={() => button} loose data-slot="in-pick-menu" className={cx('in-pick-menu', SHEET, className)}><PickBox {...rest} box={box} onDone={close} /></Modal>;
}

function Opened<Id extends string | number>({ button: of, id, own, align, ...rest }: Omit<OpenProps<Id>, 'button'> & Pick<PickMenuProps<Id>, 'button'>) {
  // Read once, before anything here takes the focus. The page itself is no button: it has the focus when nothing has, as in Safari, where a press on a button gives it none.
  const phone = usePhone(), touch = useTouch(), [button] = useState(() => { if (typeof document === 'undefined') return; const at = (of && 'current' in of ? of.current : of) || document.activeElement as HTMLElement | null; return at === document.body ? null : at; });
  if (button === undefined) return null;
  return phone || touch ? <Sheet {...rest} button={button} touch={touch} /> : <Beside {...rest} button={button} id={id} own={own} align={align} />;
}

/** A list to search and tick. Each tick counts at once, and the list stays open for the next. */
export function PickMenu<Id extends string | number>({ picked, onPick, trigger, open: asked, onClose, button, align, className, ...rest }: PickMenuProps<Id>) {
  const [open, set] = useState(false), id = useId(), wrap = useRef<HTMLSpanElement>(null), phone = usePhone(), touch = useTouch();
  // Here and not in what opens, as a change can still be on its way when that closes.
  const [changes, setChanges] = useState<ReadonlyMap<Id, Change>>(new Map()), [shown, show] = useState<Id | null>(null);
  const put = (key: Id, change?: Change) => setChanges((old) => { const now = new Map(old); if (change) now.set(key, change); else now.delete(key); return now; });
  const now = useRef(changes); now.current = changes;
  function pick(key: Id) {
    const before = now.current.get(key); if (before && !before.why) return;
    const on = !picked.includes(key), answer = onPick(key, on);
    if (!answer) { if (before) put(key); return; }
    put(key, { on });
    answer.then(() => put(key), (e: unknown) => { put(key, { on, why: (e instanceof Error ? e.message : typeof e === 'string' ? e : '') || 'That did not work. Try again.' }); show(key); });
  }
  const picks: Picks<Id> = { changes, shown, pick, isOn: (key) => { const c = changes.get(key); return c && !c.why ? c.on : picked.includes(key); }, show: (key) => { if (changes.get(key)?.why) show(key); } };
  // What you saw refused is over. What is refused after this waits for you here.
  function close() { set(false); onClose?.(); setChanges((old) => new Map([...old].filter(([, c]) => !c.why))); }
  const opened = { ...rest, picks, id, align, className, close };
  if (!trigger && asked !== undefined) return asked ? <Opened {...opened} button={button} own={false} /> : null;
  if (!trigger) return <div role="group" aria-label={rest.label} data-slot="in-pick-menu" className={cx(MENU.box, 'in-pick-menu', WIDE, className)}><PickBox {...rest} picks={picks} className={HIGH} /></div>;
  function press(e: MouseEvent<HTMLButtonElement>) { trigger!.props.onClick?.(e); if (open) { e.currentTarget.focus(); close(); } else set(true); }
  return <span ref={wrap} data-slot="in-menu-anchor" className={ANCHOR}>
    {cloneElement(trigger, { 'aria-haspopup': 'dialog', 'aria-expanded': open, 'aria-controls': open && !phone && !touch ? id : undefined, onClick: press })}
    {open && <Opened {...opened} button={wrap.current!.querySelector<HTMLElement>('button, a')} own />}
  </span>;
}
