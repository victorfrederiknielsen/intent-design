import { useState } from 'react';

/** What a person chose, kept for the next time. Without a name nothing is kept. Storage may be off; then it starts as given. */
export function useKept(name: string | undefined, start: boolean): [boolean, (v: boolean) => void] {
  const key = name && `intent:${name}`;
  const [now, set] = useState(() => { try { const v = key && localStorage.getItem(key); return v ? v === 'yes' : start; } catch { return start; } });
  return [now, (v) => { set(v); try { if (key) localStorage.setItem(key, v ? 'yes' : 'no'); } catch { /* off */ } }];
}
