/** A large count in at most four characters: <1k, 57k, 142k, 1.2M. Empty when it is not known. */
export function thousands(n: number | null | undefined): string {
  if (typeof n !== 'number' || !isFinite(n)) return '';
  const k = Math.round(n / 1000);
  // From 999,500 on it would round to 1000k.
  return n < 1000 ? '<1k' : k < 1000 ? `${k}k` : `${Math.round(n / 1e5) / 10}M`;
}
