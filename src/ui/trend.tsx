import { cx } from '../lib/cx';

export type TrendProps = {
  /** What the values are, read out, such as “Runs each day”. */
  label: string;
  /** One for each day, the oldest first. null is not known, which is not zero. */
  values: readonly (number | null)[];
  /** How a value is read out. */
  format?: (value: number) => string;
  className?: string;
};

// How wide a bar is, and the room between two, by how many there are. Where the browser chooses the colours a bar has the colour of text.
const SIZES = { few: ['gap-in-0.5', 'w-in-1'], many: ['is-many gap-px', 'w-in-0.5'], most: ['is-most gap-px', 'w-px'] };
const BAR = 'in-trend-bar block min-h-px shrink-0 [print-color-adjust:exact]', DRAWN = 'forced-color-adjust-none forced-colors:bg-[CanvasText]';

/** How a number went, day by day, as small as a word. */
export function Trend({ label, values, format = String, className }: TrendProps) {
  const known = values.filter((v): v is number => v !== null), most = Math.max(0, ...known), last = values[values.length - 1];
  const say = (v: number | null | undefined) => v === null || v === undefined ? 'not known' : format(v);
  if (!values.length) return null;
  const said = known.length ? `lowest ${format(Math.min(...known))}, highest ${format(Math.max(...known))}, last ${say(last)}. One by one: ${values.map(say).join(', ')}.` : 'not known.';
  // A day with nothing keeps a line, and one that is not known is a gap. The last one is in the ink.
  const [gap, wide] = SIZES[values.length > 31 ? 'most' : values.length > 14 ? 'many' : 'few'], end = values.length - 1;
  return <span data-slot="in-trend" className={cx('in-trend relative inline-flex h-in-6 items-end', gap, className)}>
    <span data-slot="in-heard" className="in-heard sr-only">{`${label}: ${said}`}</span>
    {values.map((v, i) => <i key={i} aria-hidden data-slot="in-trend-bar" className={cx(BAR, wide, v !== null && DRAWN, v !== null && (i === end ? 'bg-in-ink' : 'bg-in-second'))} style={{ height: v !== null && most > 0 ? `${Math.max(0, v) / most * 100}%` : undefined }} />)}
  </span>;
}
