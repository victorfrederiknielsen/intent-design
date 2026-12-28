/* What Days works out: the words for a day, the days that are missing, and the scale. */

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], DAY = 864e5;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** The beginning of a day such as 2026-12-18. A day is a date and has no zone, so it is the same everywhere, also on a server. */
function at(day: string): number { return /^\d{4}-\d\d-\d\d$/.test(day) ? Date.parse(`${day}T00:00:00Z`) : NaN; }

/** Friday 18 December. What is no date stays as it is. */
export function wordsOf(day: string): { weekday: string; date: string; month: string } {
  const ms = at(day), d = new Date(ms);
  return isNaN(ms) ? { weekday: '', date: day, month: '' } : { weekday: WEEK[d.getUTCDay()]!, date: String(d.getUTCDate()), month: MONTHS[d.getUTCMonth()]! };
}

/** In order, each day once, with the ones that are missing between them. */
export function everyDay<D extends { day: string }>(days: readonly D[], missing: (day: string) => D): D[] {
  const by = new Map(days.map((d) => [d.day, d])), list = [...by.values()];
  if (list.some((d) => isNaN(at(d.day)))) return list;
  list.sort((a, b) => at(a.day) - at(b.day));
  const from = at(list[0]?.day || ''), to = at(list[list.length - 1]?.day || ''), many = Math.round((to - from) / DAY) + 1;
  // One date that is years off would otherwise ask for thousands of days.
  if (!(many <= Math.max(400, list.length * 7))) return list;
  return Array.from({ length: many }, (_, i) => { const day = new Date(from + i * DAY).toISOString().slice(0, 10); return by.get(day) || missing(day); });
}

/** The top of the scale: the smallest round number that holds the highest amount, and whose half is round too. Whole amounts, such as cents or runs, have a whole half. */
export function topOf(amounts: readonly number[]): number {
  const most = Math.max(0, ...amounts);
  if (!most) return 0;
  if (most <= 10 && amounts.every(Number.isInteger)) return 2 * Math.ceil(most / 2);
  const ten = 10 ** Math.floor(Math.log10(most)), all = amounts.every(Number.isInteger);
  return [1, 2, 2.5, 5, 10, 20].map((n) => +(n * ten).toPrecision(3)).find((n) => n >= most * (1 - 1e-9) && (!all || Number.isInteger(n / 2))) || most;
}
