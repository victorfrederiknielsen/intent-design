import { cx } from '../lib/cx';
import type { Picture, PictureId } from '../lib/picture';
import { Icon } from './icon';
import { Working } from './working';

export type PicturesProps = {
  items?: readonly Picture[] | null;
  label?: string;
  /** Makes a picture something to press; LargePicture shows it large. Without it you only look. */
  onOpen?: (id: PictureId) => void;
  /** Gives each one a button that takes it out. */
  onDrop?: (id: PictureId) => void;
  /** For a page, with a name under each. */
  large?: boolean;
  /** Of the list. */
  className?: string;
};

// own measure w-[calc(var(--unit)*28)]: a few beside each other under what you write, and you still see which is which.
// own measure max-md:w-[calc(var(--unit)*23)]: three beside each other on a phone.
// own measure w-[calc(var(--unit)*42)]: on a page, large enough to see what it is about.
const WIDE = { small: 'w-[calc(var(--unit)*28)] max-md:w-[calc(var(--unit)*23)]', large: 'w-[calc(var(--unit)*42)]' };
// own measure h-[calc(var(--unit)*19)]: two thirds of its width, as a screen is.
// own measure max-md:h-[calc(var(--unit)*16)]: the same for a phone.
// own measure h-[calc(var(--unit)*28)]: the same for a page.
const HIGH = { small: 'h-[calc(var(--unit)*19)] max-md:h-[calc(var(--unit)*16)]', large: 'h-[calc(var(--unit)*28)]' };
// One that you only look at is square and flat; one that you can open is for your hand.
const FACE = 'in-picture-face relative block w-full overflow-hidden border bg-in-band';
const OPENS = 'rounded-in-md border-in-edge shadow-in-raise transition-[border-color,box-shadow,transform] duration-in-fast ease-[ease] part-can-hover:part-hover:border-in-ink part-can-hover:part-hover:shadow-in-lift part-can-hover:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-active:[box-shadow:none] part-active:transform-[translateY(var(--lift))]';
// Its ring keeps it apart from any picture.
const OUT = 'in-picture-out absolute -top-in-2 -right-in-2 grid size-in-6 place-items-center rounded-in-full border-2 border-in-ground bg-in-ink text-in-ground transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-ink-soft';
// A finger can press a little beside it, as far as the gap goes: never over the picture or the words next to it.
// own measure before:-top-[calc(var(--unit)+2px)]: the line of the ring, and what is left of the gap.
// own measure before:-right-[calc(var(--unit)+2px)]: the line of the ring, and what is left of the gap.
const REACH = 'before:absolute before:-top-[calc(var(--unit)+2px)] before:-right-[calc(var(--unit)+2px)] before:-bottom-in-2 before:-left-in-2 before:content-[""]';

/** Small pictures in a row, such as screenshots. */
export function Pictures({ items, label, onOpen, onDrop, large, className }: PicturesProps) {
  const size = large ? 'large' : 'small', look = cx(FACE, HIGH[size]);
  if (!items || !items.length) return null;
  return <ul data-slot="in-pictures" data-large={large || undefined} className={cx('in-pictures flex list-none flex-wrap gap-in-3 p-0', className)} aria-label={label || 'Screenshots'}>{items.map((x, i) => {
    const nth = `creenshot ${i + 1}`, name = x.label || `S${nth}`, said = x.label ? `: ${x.label}` : '';
    const face = <>{x.src && <img src={x.src} alt={x.busy ? '' : name} draggable={false} data-slot="in-picture-image" className="block size-full object-cover object-top text-in-tiny [-webkit-user-drag:none]" />}{x.busy && <span data-slot="in-picture-wait" className="in-picture-wait absolute inset-0 grid place-content-center place-items-center bg-in-ground/70 text-in-ink"><Working label={`${name} is on its way`} since={x.since} /></span>}</>;
    return <li key={x.id} data-slot="in-picture" className={cx('in-picture relative m-0', WIDE[size])}>
      {onOpen && x.src && !x.busy ? <button data-slot="in-picture-face" className={cx(look, OPENS)} type="button" data-picture={x.id} aria-label={`Open s${nth} of ${items.length}${said}`} onClick={(e) => { e.currentTarget.focus(); onOpen(x.id); }}>{face}</button> : <span data-slot="in-picture-face" className={cx(look, 'border-in-line')}>{face}</span>}
      {large && <span data-slot="in-picture-name" className="mt-in-1 block text-in-tiny text-in-ink-soft wrap-anywhere" aria-hidden>{name}</span>}
      {onDrop && <button type="button" aria-label={`Take out s${nth}${said}`} title="Take out" onClick={() => onDrop(x.id)} data-slot="in-picture-out" className={cx(OUT, REACH)}><Icon name="x" size={12} /></button>}
    </li>;
  })}</ul>;
}
