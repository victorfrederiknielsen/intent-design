import { useEffect, useState } from 'react';

const PHONE = '(max-width: 767px)';

export function usePhone(): boolean {
  const [is, set] = useState(() => matchMedia(PHONE).matches);
  useEffect(() => { const m = matchMedia(PHONE), f = () => set(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return is;
}
