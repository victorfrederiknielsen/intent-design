import { cx } from '../lib/cx';

/** `working` looks like `doing`: this only says how far it is. */
export type BlockState = 'done' | 'open' | 'doing' | 'working' | 'todo';
export type BlocksProps = { /** One for each pull request, in the order of the plan. */ items: readonly { state: BlockState }[]; className?: string };

const SAID = [['done', 'merged'], ['open', 'open'], ['doing', 'in progress'], ['todo', 'planned']] as const;
// Its fill says how far it is: full, a frame, half full, or only a shade, which is darker on the ground of what waits for you.
const FILL = {
  done: 'border-in-ink-soft bg-in-ink-soft',
  open: 'border-in-ink-soft',
  doing: 'border-in-active bg-[linear-gradient(90deg,var(--active)_50%,transparent_50%)]',
  todo: 'border-transparent bg-in-lit-over [&:where(.is-asking_*)]:bg-[color-mix(in_oklab,var(--ink)_28%,var(--asks-ground))]',
};

/** One block for each pull request. Its name says in words what the fills say. */
export function Blocks({ items, className }: BlocksProps) {
  if (!items.length) return null;
  const states = items.map(({ state }) => state === 'working' ? 'doing' : state);
  const said = SAID.map(([state, word]) => [states.filter((s) => s === state).length, word] as const).filter(([n]) => n).map(([n, word]) => `${n} ${word}`);
  const name = `${items.length} ${items.length === 1 ? 'PR' : 'PRs'}: ${said.join(', ')}`;
  return <span role="img" aria-label={name} title={name} data-slot="in-blocks" className={cx('in-blocks flex min-h-in-4 flex-wrap items-center gap-in-1', className)}>{states.map((state, n) => <i key={n} data-slot="in-block" data-state={state} className={cx('h-in-2 w-in-4 border', FILL[state])} />)}</span>;
}
