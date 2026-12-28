import { useEffect, useState } from 'react';

/** In milliseconds, or as text. Text without a zone, such as 2026-12-23 18:49:36, is UTC. */
export type Moment = number | string | Date;

/** A moment in milliseconds, or null when it is not known. */
export function momentOf(v: Moment | null | undefined): number | null {
  const t = typeof v === 'string' ? /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d(?::\d\d(?:\.\d+)?)?) ?(Z|[+-]\d\d:?\d\d)?$/i.exec(v) : null;
  const ms = t ? Date.parse(`${t[1]}T${t[2]}${(t[3] || 'Z').toUpperCase()}`) : typeof v === 'number' || v instanceof Date ? +v : NaN;
  return ms > 0 && isFinite(ms) ? ms : null;
}

/** Seconds in at most three characters: 42s, 11m, 2h, and days from 100 hours on. */
export function brief(seconds: number): string {
  const s = Math.max(0, seconds);
  return s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m` : s < 360000 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 86400)}d`;
}

/** The same in words, to be read out. It changes once a minute at most, so that nothing is said again and again. */
export function spoken(seconds: number): string {
  if (seconds < 60) return 'less than a minute';
  const [n, word] = seconds < 3600 ? [seconds / 60, 'minute'] : seconds < 360000 ? [seconds / 3600, 'hour'] : [seconds / 86400, 'day'] as const, whole = Math.floor(n as number);
  return `${whole} ${word}${whole === 1 ? '' : 's'}`;
}

/** The same in hours and minutes: 1 hour 9 minutes. */
export function inFull(seconds: number): string {
  const m = Math.floor(seconds / 60), words = (n: number, word: string) => n ? [`${n} ${word}${n === 1 ? '' : 's'}`] : [];
  return m > 0 ? [...words(Math.floor(m / 60), 'hour'), ...words(m % 60, 'minute')].join(' ') : 'less than a minute';
}

/** How long something took that is finished, or a sum, from milliseconds: 42s, 51m, 6h 24m, 3h. */
export function duration(ms: number | null | undefined): string {
  if (typeof ms !== 'number' || !isFinite(ms)) return '';
  const s = Math.max(0, Math.floor(ms / 1000)), m = Math.floor(s / 60), hours = Math.floor(m / 60);
  return m ? [hours && `${hours}h`, m % 60 && `${m % 60}m`].filter(Boolean).join(' ') : `${s}s`;
}

// One timer for every time on the page, at each whole second. It stops when none is shown, and is right at once when you come back to the page.
const times = new Set<() => void>();
let beat: ReturnType<typeof setTimeout> | undefined;
function wait() { clearTimeout(beat); if (times.size && !document.hidden) beat = setTimeout(tick, 1000 - Date.now() % 1000); }
function tick() { times.forEach((draw) => draw()); wait(); }

/** Calls `draw` at each whole second, until you call what it gives back. */
export function count(draw: () => void): () => void {
  times.add(draw);
  if (times.size === 1) { document.addEventListener('visibilitychange', tick); wait(); }
  return () => { times.delete(draw); if (!times.size) { clearTimeout(beat); document.removeEventListener('visibilitychange', tick); } };
}

/** True once `on` has lasted a second, so that what is quick never blinks. */
export function useLate(on: boolean): boolean {
  const [late, set] = useState(false);
  useEffect(() => { if (!on) return; const t = setTimeout(() => set(true), 1000); return () => { clearTimeout(t); set(false); }; }, [on]);
  return on && late;
}
