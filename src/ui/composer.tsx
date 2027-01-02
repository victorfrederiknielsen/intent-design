import { useEffect, useId, useRef, useState, type ClipboardEvent, type DragEvent, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { isPicture, onlyNames } from '../lib/pasted';
import type { Picture, PictureId } from '../lib/picture';
import { IconButton } from './button';
import { Icon } from './icon';
import { MENU } from './menu';
import { Pictures } from './pictures';

export type ComposerChoice = { /** With its slash. */ name: string; says?: string };

export type ComposerProps = {
  /** With it, the app keeps the words. */
  value?: string;
  defaultValue?: string;
  onChange?: (text: string) => void;
  /** It may return a promise. The text then stays until it is kept, and comes back into your hands when it is not. */
  onSend?: (text: string) => unknown;
  /** What you can type after a slash. They show as soon as you type one. */
  choices?: readonly ComposerChoice[] | null;
  label?: string;
  placeholder?: string;
  rows?: number;
  /** What you choose along with the words, such as a model. */
  tools?: ReactNode;
  /** What the words are about. */
  about?: string | null;
  /** A heading for the selection, such as “About”. Leave it out if already in `about`. */
  aboutLabel?: string;
  /** Lets you leave that out. */
  onDropAbout?: () => void;
  /** The name of the button for that. Clear selection by default. */
  dropAboutLabel?: string;
  note?: ReactNode;
  /** When there is something to stop. stop: the words for it. */
  onStop?: (() => void) | null;
  stop?: string;
  /** When there is something to let go on. go: the words for it. */
  onGo?: (() => void) | null;
  go?: string;
  /** Takes what is pasted or dropped here: from a drop only pictures, of every kind, and from a paste any file. The app says which it refuses, and why.
      A drop that is taken here does not go on to the page. A page with a “drop here” sign clears it with a drop listener that captures: addEventListener('drop', clear, true). */
  onAddPictures?: (files: File[]) => void;
  /** The app keeps them, and clears them after onSend. */
  pictures?: readonly Picture[] | null;
  onDropPicture?: (id: PictureId) => void;
  onOpenPicture?: (id: PictureId) => void;
  /** Pictures can also go without words. onSend then gets ''. Clear them before its promise is kept, or they can go twice. */
  picturesAlone?: boolean;
  className?: string;
};

// A place to press that becomes a place to write: raised like a button. Once you are in it, it looks the same and lies still: the cursor says so.
const BOX = 'in-composer group/composer relative block cursor-pointer rounded-in-md border border-in-raised-edge bg-in-raised px-in-3 pt-in-3 pb-in-2 shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-focus-within:cursor-text';
const MOVES = 'part-can-hover:part-hover:bg-in-raised-over part-can-hover:[&:where(:not(:focus-within))]:part-hover:shadow-in-lift part-can-hover:[&:where(:not(:focus-within))]:part-hover:transform-[translateY(calc(-1*var(--lift)))] [&:where(:not(:focus-within))]:part-active:[box-shadow:none] [&:where(:not(:focus-within))]:part-active:transform-[translateY(var(--lift))]';
// It grows with what you write. How high it is at first stands in composer.css.
// own measure max-h-[8lh]: eight whole lines, and then it scrolls, so what you write about stays in sight.
const TEXT = 'in-composer-text block w-full max-h-[8lh] field-sizing-content resize-none cursor-[inherit] border-0 bg-transparent px-in-1 py-0 text-in-text leading-in-wide outline-none placeholder:font-medium placeholder:text-in-ink placeholder:opacity-100 group-part-focus-within/composer:placeholder:font-normal group-part-focus-within/composer:placeholder:text-in-ink-soft';
// own measure max-h-[min(calc(var(--unit)*72),50vh)]: nine of them, and never more than half of the screen, as it opens upwards.
const CHOICES = 'in-composer-choices absolute -inset-x-px bottom-full z-3 mb-in-2 max-h-[min(calc(var(--unit)*72),50vh)] cursor-default overflow-y-auto';
// own measure min-w-[calc(var(--unit)*40)]: most names fit in it, so what they do stands under each other.
const WORD = 'min-w-[calc(var(--unit)*40)] shrink-0 font-in-mono text-in-small font-medium leading-in-normal';
// own measure flex-[1_1_calc(var(--unit)*40)]: with less room than this it goes under the name.
const SAYS = 'min-w-0 flex-[1_1_calc(var(--unit)*40)] truncate text-in-small text-in-ink-soft';
// They lie flat in it, as it is raised itself, until your pointer is on one.
const SHOTS = 'mx-in-1 mt-in-3 mb-in-1 [&_:where([data-slot=in-picture-face])]:[box-shadow:none]';
const SEND = 'in-send grid size-in-control-sm shrink-0 place-items-center rounded-in-md transition-[background-color] duration-in-fast ease-[ease] part-disabled:cursor-default part-disabled:bg-in-hover part-disabled:text-in-ink-faint';
// own measure px-[var(--gutter,var(--space-4))]: the sides of what it is in, such as a chat footer, or those of a phone.
const ABOUT = 'in-composer-about flex min-w-0 items-center gap-in-2 border-y border-in-line bg-in-band px-[var(--gutter,var(--space-4))] py-in-1';
const MAIN = 'bg-in-press text-in-press-ink part-not-disabled:part-hover:bg-in-press-over part-not-disabled:part-active:bg-in-press';
const QUIET = 'bg-in-hover text-in-ink part-not-disabled:part-hover:bg-in-fill';

/** What fits what you typed: first what begins with it, then what has it somewhere. */
function fitting(choices: readonly ComposerChoice[], typed: string) {
  const q = typed.slice(1).toLowerCase();
  function rank(c: ComposerChoice) { const n = c.name.slice(1).toLowerCase(), at = n.indexOf(q); return at < 0 ? 3 : at === 0 ? 0 : n[at - 1] === ':' ? 1 : 2; }
  // Sorting keeps the order of what is equal.
  return choices.map((c) => ({ rank: rank(c), c })).filter((x) => x.rank < 3).sort((a, b) => a.rank - b.rank).map((x) => x.c);
}

export function Composer(p: ComposerProps) {
  const [own, setOwn] = useState(p.defaultValue || ''), [busy, setBusy] = useState(false), [at, setAt] = useState(0), [shut, setShut] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null), list = useRef<HTMLDivElement>(null), id = useId();
  const text = p.value === undefined ? own : p.value, pictures = p.onAddPictures && p.pictures || [], coming = pictures.filter((x) => x.busy).length;
  const ready = (!!text.trim() || !!p.picturesAlone && pictures.length > 0) && !busy && !coming;
  const fits = p.choices && /^\/\S*$/.test(text) && shut !== text ? fitting(p.choices, text) : [], on = Math.min(at, fits.length - 1);
  useEffect(() => { list.current?.querySelector('.is-on')?.scrollIntoView({ block: 'nearest' }); }, [on, text]);
  const focus = () => box.current?.focus();
  function set(t: string) { setAt(0); setShut(null); setOwn(t); p.onChange?.(t); }
  function pick(c: ComposerChoice) { set(`${c.name} `); focus(); }
  function send(e: FormEvent | KeyboardEvent) {
    e.preventDefault();
    if (!ready) return;
    focus();
    const kept = p.onSend?.(text.trim()) as PromiseLike<unknown> | null | undefined;
    if (!kept || !kept.then) return set('');
    setBusy(true);
    kept.then(() => { set(''); setBusy(false); }, () => setBusy(false));
  }
  function hear(e: KeyboardEvent) {
    if (fits.length && !e.nativeEvent.isComposing) {
      const k = e.key, step = k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0, now = fits[on]!;
      if (step) { e.preventDefault(); setAt((on + step + fits.length) % fits.length); return; }
      // Written in full it is ready to go.
      if (k === 'Tab' && !e.shiftKey || k === 'Enter' && !e.shiftKey && now.name !== text) { e.preventDefault(); pick(now); return; }
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); setShut(text); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
  }
  // Cells of a spreadsheet come as words and as a picture. Then the words are meant, unless they only name the files.
  function paste(e: ClipboardEvent) {
    const c = e.clipboardData, found = [...c.files];
    if (!found.length || !onlyNames(found, c.getData('text/plain'), c.getData('text/html'))) return;
    e.preventDefault();
    if (!busy) p.onAddPictures!(found);
  }
  // Before you let go, a browser tells the kinds at most. What is not a picture is for the page.
  function over(e: DragEvent) {
    const t = e.dataTransfer;
    if (![...t.types].includes('Files') || [...t.items].some((x) => x.kind === 'file' && x.type && !isPicture(x))) return;
    e.preventDefault(); t.dropEffect = busy ? 'none' : 'copy';
  }
  // Also while sending: else the browser would leave the page to show the picture.
  function drop(e: DragEvent) {
    const files = [...e.dataTransfer.files];
    if (!files.length || !files.every(isPicture)) return;
    e.preventDefault(); e.stopPropagation();
    if (!busy) p.onAddPictures!(files);
  }
  const stop = p.stop || 'Stop', go = p.go || 'Go on';
  return <>
    {p.about && <div data-slot="in-composer-about" className={ABOUT}>
      <span id={`${id}-about`} data-slot="in-composer-note" className="in-composer-note min-w-0 flex-1 text-in-small text-in-ink-soft wrap-anywhere">{p.aboutLabel && <><strong data-slot="in-about-label" className="font-medium text-in-ink">{p.aboutLabel}</strong> </>}{p.about}</span>
      {p.onDropAbout && <IconButton icon="x" label={p.dropAboutLabel || 'Clear selection'} className="text-in-ink-soft" onClick={() => { p.onDropAbout!(); focus(); }} />}
    </div>}
    <form data-slot="in-composer" className={cx(BOX, MOVES, p.className)} onSubmit={send} onClick={(e) => { if (e.target === e.currentTarget || (e.target as Element).matches('[data-slot=in-composer-foot], [data-slot=in-pictures]')) focus(); }} {...(p.onAddPictures && { onPaste: paste, onDragOver: over, onDrop: drop })}>
      {fits.length > 0 && <div ref={list} id={id} role="listbox" aria-label="What you can run" data-slot="in-composer-choices" className={cx(MENU.box, MENU.list, CHOICES)}>{fits.map((c, i) =>
        <button key={c.name + i} id={id + i} type="button" role="option" aria-selected={i === on} tabIndex={-1} onMouseMove={() => { if (i !== on) setAt(i); }} onClick={() => pick(c)} data-slot="in-menu-item" className={cx(MENU.item, 'flex-wrap gap-x-in-3 gap-y-0', i === on && MENU.on)}><code data-slot="in-composer-word" className={WORD}>{c.name}</code><span data-slot="in-composer-says" className={SAYS} title={c.says}>{c.says}</span></button>)}</div>}
      <textarea ref={box} aria-describedby={p.about ? `${id}-about` : undefined} aria-autocomplete={p.choices ? 'list' : undefined} aria-controls={fits.length ? id : undefined} aria-activedescendant={fits.length ? id + on : undefined} aria-label={p.label || 'Message'} rows={p.rows || 1} placeholder={p.placeholder} value={text} readOnly={busy} onChange={(e) => set(e.target.value)} onKeyDown={hear} data-slot="in-composer-text" className={TEXT} />
      {p.onAddPictures && <span role="status" data-slot="in-heard" className="in-heard sr-only">{pictures.length > 0 && `${pictures.length}${pictures.length === 1 ? ' screenshot' : ' screenshots'}${coming ? `, ${coming} on the way` : ''}`}</span>}
      <Pictures items={pictures} onOpen={p.onOpenPicture} onDrop={p.onDropPicture && !busy ? (x) => { p.onDropPicture!(x); focus(); } : undefined} className={SHOTS} />
      <div data-slot="in-composer-foot" className="mt-in-2 flex min-h-in-control-sm items-center gap-in-2 [&>:where([data-slot=in-select])]:shrink-0 [&>:where([data-slot=in-menu-anchor])]:min-w-0">{p.tools}
        {!p.about && p.note && <div data-slot="in-composer-about" className="flex min-w-0 items-center gap-in-0.5"><span data-slot="in-composer-note" className="min-w-0 pl-in-1 text-in-tiny text-in-ink-soft wrap-anywhere">{p.note}</span></div>}
        <span data-slot="in-spacer" className="flex-1" />
        {p.onStop && <button type="button" aria-label={stop} title={stop} onClick={p.onStop} data-slot="in-send" className={cx(SEND, QUIET)}><Icon name="square" size={14} className="fill-current" /></button>}
        {p.onGo && <button type="button" aria-label={go} title={go} onClick={p.onGo} data-slot="in-send" className={cx(SEND, QUIET)}><Icon name="play" size={14} className="fill-current" /></button>}
        <button type="submit" aria-label="Send" title="Send (Enter)" disabled={!ready} data-slot="in-send" className={cx(SEND, MAIN)}><Icon name="arrow-up" /></button>
      </div>
    </form>
  </>;
}
