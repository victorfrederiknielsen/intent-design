import { useId, useLayoutEffect, useRef, type FocusEvent, type MouseEvent as Press, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { Moment } from '../lib/time';
import { Button, TextButton } from './button';
import { Checkbox } from './checkbox';
import { Field, Hint } from './field';
import { Form } from './form';
import { Icon } from './icon';
import { Loading } from './loading';
import { ROW_META } from './row';

export type SuggestedProjectState = 'open' | 'creating' | 'failed' | 'created' | 'refused';
export type SuggestedProjectDraft = { title: string; text: string; /** They are being kept, so they cannot be sent twice. */ busy?: boolean; /** Why they were not kept, and what to do. */ error?: string };
export type SuggestedArtifact<Id extends string | number = string | number> = { id: Id; title: string; /** What it is, such as Board. */ kind?: string };

/** Every word of the part itself. */
export type SuggestedProjectWords = {
  artifacts: string;
  summary: string;
  create: string;
  change: string;
  refuse: string;
  creating: string;
  /** Stands before `why`. */
  failed: string;
  again: string;
  /** The names of the two fields. */
  title: string;
  text: string;
  /** The two buttons under them. */
  use: string;
  back: string;
  /** The line that is left. `project` is its title, as a link. */
  created: (project: ReactNode, artifacts: number) => ReactNode;
  refused: (title: string) => ReactNode;
  takeBack: string;
};

export type SuggestedProjectProps<Id extends string | number = string | number> = {
  title: string;
  /** What would become true, as it was written. */
  text: string;
  /** The same as it is read, such as a Markdown. Without it the text stands as it was written. */
  children?: ReactNode;
  /** What can go along. */
  artifacts?: readonly SuggestedArtifact<Id>[] | null;
  /** The ids of those that do. The app keeps them. */
  picked?: readonly Id[];
  onPick?: (ids: Id[]) => void;
  /** What was decided and turned down. It goes along too, and is closed at first. */
  summary?: ReactNode;
  /** `refused`: you did not want this one. */
  state?: SuggestedProjectState;
  /** When creating it began. */
  since?: Moment | null;
  /** Why it was not created, and what to do. */
  why?: ReactNode;
  /** Nothing can be pressed now, and this is why. */
  off?: ReactNode;
  /** Where the project is, once it is created. */
  href?: string;
  onOpen?: Follow;
  onCreate?: () => void;
  onRefuse?: () => void;
  /** Takes back that you did not want it. */
  onTakeBack?: () => void;
  /** With it the words are fields. The app keeps what is typed. */
  draft?: SuggestedProjectDraft | null;
  /** “Change the words” was pressed, or something was typed. null: back to the words as they were. Without it there is no such button. */
  onDraft?: (draft: SuggestedProjectDraft | null) => void;
  /** Use what was typed. Then give it back as `title` and `text`, without a `draft`. */
  onWords?: (words: { title: string; text: string }) => void;
  /** Other words for those of the part, such as in another language. */
  words?: Partial<SuggestedProjectWords>;
  className?: string;
};

const WORDS: SuggestedProjectWords = {
  artifacts: 'Artifacts that go along', summary: 'What was decided and turned down', create: 'Create the project', change: 'Change the words', refuse: 'Not this one',
  creating: 'Creating the project', failed: 'The project was not created.', again: 'Try again', title: 'Title', text: 'What becomes true', use: 'Use these words', back: 'Back',
  created: (project, n) => <>Created {project}{n > 0 && ` with ${n}\u00a0${n === 1 ? 'artifact' : 'artifacts'}`}</>, refused: (title) => `Turned down: ${title}`, takeBack: 'Take that back',
};

// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in, such as a conversation in the middle of a page, or else those of the page.
const SIDES = 'px-[var(--gutter,var(--space-6))] max-md:px-in-4 wrap-anywhere';
// It asks nothing that holds the agent up, so it has the ground of the conversation. Of two under each other the rules lie on one another.
// own measure [@media(pointer:coarse)]:[&_:where([data-slot=in-btn])]:min-h-[calc(var(--unit)*11)]: 44 pixels, as easy to hit as a finger needs.
const OPEN = '-mt-px border-y border-in-line py-in-4 [@media(pointer:coarse)]:[&_:where([data-slot=in-btn])]:min-h-[calc(var(--unit)*11)]';
// What is left of it is a line as those of a Flow.
const LINE = 'flex items-start gap-in-2 py-in-2 text-in-small text-in-ink-soft';
// own measure h-[1lh]: on the middle of the first line.
// own measure w-[var(--mark)]: the room of a mark in a Flow, so the words behind both stand in one line.
const SIGN = 'flex h-[1lh] w-[var(--mark)] shrink-0 items-center justify-center';
// Words are as large here as in a Flow, also those of a Markdown.
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const TEXT = 'mt-in-1 max-w-[var(--measure)] text-in-text leading-in-normal [&_:where([data-slot=in-md])]:text-in-text [&_:where([data-slot=in-md])]:leading-in-normal';
// own measure max-w-[var(--measure)]: how long a line may be to read well, here too.
const SUMMARY = 'max-w-[var(--measure)] pb-in-1 pl-in-6 text-in-small leading-in-normal text-in-ink-soft [&_:where([data-slot=in-md])]:text-in-small [&_:where([data-slot=in-md])]:leading-in-normal';
// own measure [@media(pointer:coarse)]:min-h-[calc(var(--unit)*11)]: as high as a button there.
const FINGER = '[@media(pointer:coarse)]:min-h-[calc(var(--unit)*11)]';
// What goes along can be read also when it cannot be changed: only the box fades.
const STILL = 'opacity-100 [&_:where([data-slot=in-checkbox-at])]:opacity-50';
// Easier to hit than it looks.
const HIT = 'relative shrink-0 before:absolute before:-inset-x-in-2 before:-inset-y-in-3 before:content-[""]';
const OPENS = 'inline-flex min-h-in-control-sm max-w-full cursor-pointer list-none items-center gap-in-2 text-in-small text-in-ink-soft part-hover:text-in-ink [&::-webkit-details-marker]:hidden';
const TURNS = '[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]';
// A phone zooms in on a field with small words, and the page is then out of its place.
const FIELD = '[@media(pointer:coarse)]:text-in-prose';
// It grows with what you write.
// own measure min-h-[calc(3lh+2*var(--space-2))]: three lines at first.
// own measure max-h-[50vh]: then it scrolls, so that its buttons stay near.
const MANY = 'field-sizing-content min-h-[calc(3lh+2*var(--space-2))] max-h-[50vh]';
const ACTIONS = 'flex min-h-in-control-sm flex-wrap items-center gap-in-2 outline-none';

type Mode = Exclude<SuggestedProjectState, 'open'> | 'read' | 'change';
/** What has the focus after a press, when the button that had it is gone. */
function next(now: Mode, was: Mode) { return now === 'change' ? 'input' : now === 'creating' ? '[data-slot=in-suggested-actions]' : now === 'created' ? 'a' : now === 'refused' ? 'button' : `[data-does=${was === 'change' ? 'change' : was === 'refused' ? 'refuse' : 'create'}]`; }

// Within how many milliseconds and pixels a second press is the second of a double one. A finger comes down less exactly than a mouse.
const AGAIN = 500, NEAR = { mouse: 8, other: 40 };
let drop: (() => void) | undefined;
/**
 * After a press on a button of the part, the second click of a double one does nothing, wherever it lands: something else may have come to that place, such as an artifact of the next suggestion.
 * The page listens and not the part, as the app may take the part away at once. Only a button begins it: an artifact that is ticked moves nothing, so each click there counts.
 * The time and the place say so, as a tap is not counted everywhere. Where clicks are counted, a slower double one is known too. A key has no `detail` and always counts.
 */
function once(e: Press) {
  if (!e.detail) return;
  drop?.();
  const { timeStamp, clientX, clientY } = e, on = ['pointerdown', 'mousedown', 'click'] as const;
  let again = false;
  function hear(n: MouseEvent) {
    if (n.type === 'pointerdown') again = n.timeStamp - timeStamp < AGAIN && Math.hypot(n.clientX - clientX, n.clientY - clientY) < ((n as PointerEvent).pointerType === 'mouse' ? NEAR.mouse : NEAR.other);
    else if (!n.detail) return;
    else if (n.type === 'mousedown' && n.detail > 1) again = true;
    if (again) { n.stopPropagation(); if (n.type !== 'pointerdown') n.preventDefault(); } else if (n.type !== 'pointerdown') drop?.();
  }
  for (const k of on) document.addEventListener(k, hear, true);
  drop = () => { for (const k of on) document.removeEventListener(k, hear, true); drop = undefined; };
}

/** A project that an agent suggests, in the conversation. Nothing is created until you press the button. */
export function SuggestedProject<Id extends string | number>({ title, text, children, artifacts, picked = [], onPick, summary, state = 'open', since, why, off, href, onOpen, onCreate, onRefuse, onTakeBack, draft, onDraft, onWords, words, className }: SuggestedProjectProps<Id>) {
  const w = { ...WORDS, ...words }, id = useId(), box = useRef<HTMLDivElement>(null), inside = useRef(false);
  const mode: Mode = state === 'open' || state === 'failed' ? draft ? 'change' : state === 'open' ? 'read' : state : state, was = useRef(mode);
  const left = mode === 'created' || mode === 'refused', fixed = !!off || mode === 'creating';
  // Someone who went on to write elsewhere keeps the focus there.
  useLayoutEffect(() => {
    if (was.current === mode) return;
    const at = document.activeElement, mine = box.current!.contains(at) || (inside.current && (!at || at === document.body)), to = mine && box.current!.querySelector<HTMLElement>(next(mode, was.current));
    was.current = mode;
    if (to) to.focus();
  }, [mode]);
  // Safari gives no focus to a button that is pressed, so the press counts too. And the window can lose the focus while what had it keeps it.
  function blur(e: FocusEvent) { if (document.activeElement !== e.target) inside.current = false; }
  // A double click can also begin on something else of the app, which goes away so that a button comes under the pointer. Its second click presses nothing here.
  const press = (does?: () => void) => (e: Press) => { if (e.detail > 1) return; once(e); inside.current = true; does?.(); };
  const about = { 'aria-describedby': off ? `${id}t ${id}o` : `${id}t` };

  // Each state is drawn in the same element, or the focus could not be followed.
  return <div ref={box} role={left ? undefined : 'region'} aria-labelledby={left ? undefined : `${id}t`} onFocus={() => { inside.current = true; }} onBlur={blur} data-slot="in-suggested" data-state={state} className={cx('in-suggested', SIDES, left ? LINE : OPEN, className)}>
    {left ? <>
      <span data-slot="in-suggested-sign" className={SIGN}><Icon name={mode === 'created' ? 'check' : 'x'} size={14} /></span>
      <span id={`${id}t`} role={mode === 'created' ? 'status' : undefined} data-slot="in-suggested-left" className="min-w-0">{mode === 'created' ? w.created(<a {...follow({ href }, onOpen)} data-slot="in-suggested-link" className="text-in-ink underline underline-offset-3 part-hover:decoration-2">{title}</a>, picked.length) : w.refused(title)}</span>
      {mode === 'refused' && onTakeBack && !off && <TextButton {...about} className={HIT} onClick={press(onTakeBack)}>{w.takeBack}</TextButton>}
    </> : <>
      <div key="words" data-slot="in-suggested-words" onClickCapture={mode === 'change' ? (e) => { if (!(e.target as Element).closest('button')) return; if (e.detail > 1) { e.preventDefault(); e.stopPropagation(); } else once(e); } : undefined}>
        <h2 id={`${id}t`} data-slot="in-suggested-title" className={mode === 'change' ? 'sr-only' : 'text-in-text font-semibold'}>{title}</h2>
        {mode === 'change' ? <Form label={w.change} submit={w.use} cancel={w.back} busy={draft!.busy} error={draft!.error} disabled={!!off || !draft!.title.trim() || !draft!.text.trim()} onCancel={() => onDraft?.(null)} onSubmit={() => { inside.current = true; onWords?.({ title: draft!.title.trim(), text: draft!.text.trim() }); }}>
          <Field label={w.title} value={draft!.title} readOnly={!!off || draft!.busy} className={cx(FIELD, FINGER)} onChange={(e: { target: { value: string } }) => onDraft?.({ title: e.target.value, text: draft!.text })} />
          <Field multiline label={w.text} value={draft!.text} readOnly={!!off || draft!.busy} className={cx(FIELD, MANY)} onChange={(e) => onDraft?.({ title: draft!.title, text: e.target.value })} />
        </Form> : <div data-slot="in-suggested-text" className={cx(TEXT, !children && 'whitespace-pre-wrap')}>{children || text}</div>}
      </div>
      {!!artifacts?.length && <fieldset key="artifacts" data-slot="in-suggested-artifacts" className="mx-0 mt-in-3 mb-0 flex min-w-0 flex-col items-start border-0 p-0">
        <legend data-slot="in-suggested-legend" className="p-0 text-in-tiny text-in-ink-soft">{w.artifacts}</legend>
        {artifacts.map((a) => <Checkbox key={a.id} className={cx('max-w-full', FINGER, (fixed || !onPick) && STILL)} checked={picked.includes(a.id)} disabled={fixed || !onPick} onChange={(on) => onPick!(on ? [...picked, a.id] : picked.filter((x) => x !== a.id))}><span data-slot="in-suggested-artifact" className="min-w-0">{a.title}{a.kind && <>{' '}<span data-slot="in-row-meta" className={cx(ROW_META, 'ml-in-1')}>{a.kind}</span></>}</span></Checkbox>)}
      </fieldset>}
      {summary && <details key="summary" data-slot="in-suggested-summary" className={cx('mt-in-1', TURNS)}>
        <summary data-slot="in-suggested-opens" className={cx(OPENS, FINGER)}><Icon name="chevron-right" size={14} className="shrink-0 transition-[transform] duration-in-fast ease-[ease]" /><span data-slot="in-suggested-about">{w.summary}</span></summary>
        <div data-slot="in-suggested-decided" className={SUMMARY}>{summary}</div>
      </details>}
      {mode === 'failed' && <Hint key="why" role="alert" error className="mt-in-3">{w.failed}{why && <> {why}</>}</Hint>}
      {mode !== 'change' && <div key="actions" tabIndex={mode === 'creating' ? -1 : undefined} data-slot="in-suggested-actions" className={cx(ACTIONS, mode === 'failed' ? 'mt-in-2' : 'mt-in-3', FINGER)}>{mode === 'creating' ? <Loading now since={since}>{w.creating}</Loading> : <>
        <Button {...about} data-does="create" size="sm" disabled={!!off} onClick={press(onCreate)}>{mode === 'failed' ? w.again : w.create}</Button>
        {onDraft && <Button {...about} data-does="change" size="sm" variant="outline" disabled={!!off} onClick={press(() => onDraft({ title, text }))}>{w.change}</Button>}
        {onRefuse && <Button {...about} data-does="refuse" size="sm" variant="ghost" disabled={!!off} onClick={press(onRefuse)}>{w.refuse}</Button>}
      </>}</div>}
      {off && <Hint key="off" id={`${id}o`} className="mt-in-2">{off}</Hint>}
    </>}
  </div>;
}
