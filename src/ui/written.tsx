import { createElement, Fragment, type ReactNode } from 'react';

// Written text comes from people and agents, so nothing in it is trusted: it is read into a page that never runs,
// and only the elements below are built again. Anything else keeps its words and loses its element.
const TAGS: Record<string, string> = { H1: 'h2', H2: 'h2', H3: 'h3', H4: 'h4', H5: 'h4', H6: 'h4', P: 'p', UL: 'ul', OL: 'ol', LI: 'li', STRONG: 'strong', B: 'strong', EM: 'em', I: 'em', DEL: 'del', S: 'del', CODE: 'code', PRE: 'pre', BLOCKQUOTE: 'blockquote', BR: 'br', HR: 'hr', THEAD: 'thead', TBODY: 'tbody', TR: 'tr', TH: 'th', TD: 'td' };
const DROPPED = /^(script|style|template|iframe|object|embed|noscript|svg|math|title|textarea|select|button)$/i;

export function safeHref(v: string): string | undefined { try { return /^(https?|mailto):$/.test(new URL(v, 'https://relative.invalid/').protocol) ? v : undefined; } catch { return undefined; } }

/** Builds one node of a page that never runs again, if it is known. */
export function build(node: Node, key: number): ReactNode {
  if (node.nodeType === 3) return (node as Text).data;
  if (node.nodeType !== 1 || DROPPED.test(node.nodeName)) return null;
  const el = node as Element, name = el.nodeName;
  let kids = Array.from(el.childNodes, build);
  if (/^(TABLE|THEAD|TBODY|TR|UL|OL)$/.test(name)) kids = kids.filter((k) => typeof k !== 'string' || k.trim());
  if (name === 'IMG') return el.getAttribute('alt') || null;
  if (name === 'A') { const href = safeHref(el.getAttribute('href') || ''); return el.hasAttribute('href') && href !== undefined ? createElement('a', { key, href, rel: 'noopener noreferrer' }, kids) : createElement(Fragment, { key }, kids); }
  if (name === 'TABLE') return <div key={key} data-slot="in-table-wrap" className="in-table-wrap">{createElement('table', { 'data-slot': 'in-table', className: 'in-table' }, kids)}</div>;
  const tag = Object.hasOwn(TAGS, name) && TAGS[name];
  if (tag === 'br' || tag === 'hr') return createElement(tag, { key });
  return createElement(tag || Fragment, { key }, kids);
}
