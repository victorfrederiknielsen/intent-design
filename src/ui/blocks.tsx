/** `working` looks like `doing`: this only says how far it is. */
export type BlockState = 'done' | 'open' | 'doing' | 'working' | 'todo';
export type BlocksProps = { /** One for each pull request, in the order of the plan. */ items: readonly { state: BlockState }[] };

const SAID = [['done', 'merged'], ['open', 'open'], ['doing', 'in progress'], ['todo', 'planned']] as const;

export function Blocks({ items }: BlocksProps) {
  if (!items.length) return null;
  const states = items.map(({ state }) => state === 'working' ? 'doing' : state);
  const said = SAID.map(([state, word]) => [states.filter((s) => s === state).length, word] as const).filter(([n]) => n).map(([n, word]) => `${n} ${word}`);
  const name = `${items.length} ${items.length === 1 ? 'PR' : 'PRs'}: ${said.join(', ')}`;
  return <span role="img" aria-label={name} title={name} className="in-blocks">{states.map((state, n) => <i key={n} className={`is-${state}`} />)}</span>;
}
