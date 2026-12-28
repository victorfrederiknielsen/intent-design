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
  /** Lets you leave that out. */
  onDropAbout?: () => void;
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
};

/** What fits what you typed: first what begins with it, then what has it somewhere. */
function fitting(choices: readonly ComposerChoice[], typed: string) {
  const q = typed.slice(1).toLowerCase();
  function rank(c: ComposerChoice) { const n = c.name.slice(1).toLowerCase(), at = n.indexOf(q); return at < 0 ? 3 : at === 0 ? 0 : n[at - 1] === ':' ? 1 : 2; }
  // Sorting keeps the order of what is equal.
  return choices.map((c) => ({ rank: rank(c), c })).filter((x) => x.rank < 3).sort((a, b) => a.rank - b.rank).map((x) => x.c);
}

// registry: .in-composer-choices :where(code, span)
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
  return <form className="in-composer" onSubmit={send} onClick={(e) => { if (e.target === e.currentTarget || (e.target as Element).matches('.in-composer-foot, .in-pictures')) focus(); }} {...(p.onAddPictures && { onPaste: paste, onDragOver: over, onDrop: drop })}>
    {fits.length > 0 && <div ref={list} id={id} role="listbox" aria-label="What you can run" data-slot="in-composer-choices" className={cx(MENU.box, MENU.list, 'in-composer-choices')}>{fits.map((c, i) =>
      <button key={c.name + i} id={id + i} type="button" role="option" aria-selected={i === on} tabIndex={-1} onMouseMove={() => { if (i !== on) setAt(i); }} onClick={() => pick(c)} data-slot="in-menu-item" className={cx(MENU.item, i === on && MENU.on)}><code data-slot="in-composer-word">{c.name}</code><span data-slot="in-composer-says" title={c.says}>{c.says}</span></button>)}</div>}
    <textarea ref={box} aria-autocomplete={p.choices ? 'list' : undefined} aria-controls={fits.length ? id : undefined} aria-activedescendant={fits.length ? id + on : undefined} aria-label={p.label || 'Message'} rows={p.rows || 1} placeholder={p.placeholder} value={text} readOnly={busy} onChange={(e) => set(e.target.value)} onKeyDown={hear} />
    {p.onAddPictures && <span role="status" data-slot="in-heard" className="in-heard">{pictures.length > 0 && `${pictures.length}${pictures.length === 1 ? ' screenshot' : ' screenshots'}${coming ? `, ${coming} on the way` : ''}`}</span>}
    <Pictures items={pictures} onOpen={p.onOpenPicture} onDrop={p.onDropPicture && !busy ? (x) => { p.onDropPicture!(x); focus(); } : undefined} />
    <div className="in-composer-foot">{p.tools}
      {(p.about || p.note) && <div className="in-composer-about"><span className="in-composer-note">{p.about || p.note}</span>{p.about && p.onDropAbout && <IconButton icon="x" label={`Leave out: ${p.about}`} onClick={() => { p.onDropAbout!(); focus(); }} />}</div>}
      <span data-slot="in-spacer" className="in-spacer" />
      {p.onStop && <button type="button" aria-label={stop} title={stop} onClick={p.onStop} className="in-send is-quiet"><Icon name="square" size={14} className="is-full" /></button>}
      {p.onGo && <button type="button" aria-label={go} title={go} onClick={p.onGo} className="in-send is-quiet"><Icon name="play" size={14} className="is-full" /></button>}
      <button type="submit" aria-label="Send" title="Send (Enter)" disabled={!ready} className="in-send"><Icon name="arrow-up" /></button>
    </div>
  </form>;
}
