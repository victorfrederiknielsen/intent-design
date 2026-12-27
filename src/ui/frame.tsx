import { useEffect, useRef } from 'react';
import { usePieces, type Picking } from '../lib/pieces';

export type FrameProps = Picking & { /** What is in it. */ title: string; src: string };

/** A page that someone else made, as large as the place it gets. It is shut in: it can run, and reach nothing. */
export function Frame(p: FrameProps) {
  const ref = useRef<HTMLIFrameElement>(null);
  usePieces(ref, p);
  // With the keyboard you walk through the page itself.
  useEffect(() => { if (p.picking) ref.current?.focus(); }, [p.picking]);
  return <iframe ref={ref} className="in-frame" title={p.title} src={p.src} sandbox="allow-scripts" />;
}
