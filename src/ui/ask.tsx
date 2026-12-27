import type { ReactNode } from 'react';

export type AskProps = { /** The claim or the question, or a list of them, with a line for each. */ title: ReactNode | readonly ReactNode[]; /** What helps you answer. */ text?: ReactNode; /** The answers. */ actions?: ReactNode; /** Read out. */ label?: string; /** More to fill in, in the same place. */ children?: ReactNode };

/** Something only you can answer. */
export function Ask({ title, text, actions, label, children }: AskProps) {
  return <section className="in-ask" aria-label={label || 'Needs you'}>
    <div className="in-ask-line"><div className="in-ask-words">{Array.isArray(title) ? <ul className="in-ask-title">{title.map((t, i) => <li key={i}>{t}</li>)}</ul> : <p className="in-ask-title">{title as ReactNode}</p>}{text && <p>{text}</p>}</div>{actions && <div className="in-ask-answers">{actions}</div>}</div>
    {children}
  </section>;
}
