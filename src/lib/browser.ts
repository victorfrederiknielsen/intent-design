import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** Whether there is a page. Not on a server, and not in the first draw over what a server drew. */
export const useBrowser = (): boolean => useSyncExternalStore(never, () => true, () => false);
