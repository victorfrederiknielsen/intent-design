import { useRef, type ReactNode, type RefObject } from 'react';
import { useCard, useCardPlaced } from '../lib/card';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { TOP } from '../lib/placed';
import { Maker, makerOf, type MakerProps } from './maker';
import { CARD, MENU, OVER } from './menu';
import { SOURCE } from './source';

/** What an agent runs on. */
export type RunsOn = {
  /** Who made its model. */
  maker?: MakerProps['of'];
  /** The model in words, such as Opus or Gemini on OpenRouter. Without it the name of the maker is said. */
  model?: string | null;
  /** The name of the account that pays for it. */
  account?: string | null;
};
/** The same in words, each a piece of its own. */
export const runsOn = ({ maker, model, account }: RunsOn) => [model || makerOf(maker).name, account && `account ${account}`].filter(Boolean) as string[];

export type AgentLinkProps = RunsOn & { href?: string; onClick?: Follow; /** Its name. */ children: ReactNode; className?: string };

function Card({ link, close, name, words }: { link: RefObject<HTMLElement | null>; close: () => void; name: ReactNode; words: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCardPlaced(ref, link, close);
  // It stands in the link, so that the pointer can go to it. It is no part of the name, and a press on it does not follow the link.
  return <span ref={ref} aria-hidden {...TOP} data-slot="in-agent-card" className={cx(MENU.box, OVER, CARD, 'in-agent-card whitespace-normal wrap-anywhere')} onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
    <span data-slot="in-agent-name" className="block font-semibold">{name}</span><span data-slot="in-agent-runs" className="block text-in-ink-soft">{words.join(' · ')}</span>
  </span>;
}

/** The way to an agent, with the mark of who made its model. It looks as a Source does, and stays in the app. A small card says the model and the account. */
export function AgentLink({ maker, model, account, href, onClick, children, className }: AgentLinkProps) {
  const link = useRef<HTMLAnchorElement>(null), { open, show, close, enter, leave } = useCard(), words = runsOn({ maker, model, account }), says = words.length > 0;
  // A long name is cut, and the card has all of it.
  return <a ref={link} {...follow({ href }, (e) => { close(); onClick?.(e); })} aria-description={words.join(', ') || undefined} data-slot="in-source" className={cx(SOURCE.small, 'in-agent max-w-full min-w-0', className)}
    onPointerEnter={says ? enter : undefined} onPointerLeave={leave} onFocus={(e) => { if (says && e.currentTarget.matches(':focus-visible')) show(); }} onBlur={close}>
    <Maker of={maker} size={14} quiet className={SOURCE.mark} /><span data-slot="in-source-word" className={cx(SOURCE.word, 'min-w-0 truncate')}>{children}</span>
    {open && says && <Card link={link} close={close} name={children} words={words} />}
  </a>;
}
