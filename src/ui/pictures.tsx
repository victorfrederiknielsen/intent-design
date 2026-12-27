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
};

// registry: .in-picture-face > :where(img)
/** Small pictures in a row, such as screenshots. */
export function Pictures({ items, label, onOpen, onDrop, large }: PicturesProps) {
  if (!items || !items.length) return null;
  return <ul className={cx('in-pictures', large && 'is-large')} aria-label={label || 'Screenshots'}>{items.map((x, i) => {
    const nth = `creenshot ${i + 1}`, name = x.label || `S${nth}`, said = x.label ? `: ${x.label}` : '';
    const face = <>{x.src && <img src={x.src} alt={x.busy ? '' : name} draggable={false} />}{x.busy && <span className="in-picture-wait"><Working label={`${name} is on its way`} since={x.since} /></span>}</>;
    return <li key={x.id} className="in-picture">
      {onOpen && x.src && !x.busy ? <button className="in-picture-face" type="button" data-picture={x.id} aria-label={`Open s${nth} of ${items.length}${said}`} onClick={(e) => { e.currentTarget.focus(); onOpen(x.id); }}>{face}</button> : <span className="in-picture-face">{face}</span>}
      {large && <span className="in-picture-name" aria-hidden>{name}</span>}
      {onDrop && <button type="button" aria-label={`Take out s${nth}${said}`} title="Take out" onClick={() => onDrop(x.id)} className="in-picture-out"><Icon name="x" size={12} /></button>}
    </li>;
  })}</ul>;
}
