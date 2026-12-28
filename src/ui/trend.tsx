import { cx } from '../lib/cx';

export type TrendProps = {
  /** What the values are, read out, such as “Runs each day”. */
  label: string;
  /** One for each day, the oldest first. null is not known, which is not zero. */
  values: readonly (number | null)[];
  /** How a value is read out. */
  format?: (value: number) => string;
};

/** How a number went, day by day, as small as a word. */
export function Trend({ label, values, format = String }: TrendProps) {
  const known = values.filter((v): v is number => v !== null), most = Math.max(0, ...known), last = values[values.length - 1];
  const say = (v: number | null | undefined) => v === null || v === undefined ? 'not known' : format(v);
  if (!values.length) return null;
  const said = known.length ? `lowest ${format(Math.min(...known))}, highest ${format(Math.max(...known))}, last ${say(last)}. One by one: ${values.map(say).join(', ')}.` : 'not known.';
  return <span className={cx('in-trend', values.length > 14 && 'is-many', values.length > 31 && 'is-most')}>
    <span className="in-heard">{`${label}: ${said}`}</span>
    {values.map((v, i) => <i key={i} aria-hidden className={cx('in-trend-bar', v === null && 'is-unknown')} style={{ height: v !== null && most > 0 ? `${Math.max(0, v) / most * 100}%` : undefined }} />)}
  </span>;
}
