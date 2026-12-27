import { useSyncExternalStore } from 'react';

const PHONE = '(max-width: 767px)';
const hear = (f: () => void) => { const m = matchMedia(PHONE); m.addEventListener('change', f); return () => m.removeEventListener('change', f); };

/** A server does not know, so there it is no phone. */
export const usePhone = (): boolean => useSyncExternalStore(hear, () => matchMedia(PHONE).matches, () => false);
