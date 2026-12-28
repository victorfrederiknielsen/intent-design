import { useEffect, useRef } from 'react';
import { cx } from '../lib/cx';
import { usePieces, type Picking } from '../lib/pieces';

export type FrameProps = Picking & { /** What is in it. */ title: string; src: string; className?: string };

// It was written for paper, not for the theme around it.
// own measure max-md:h-[75vh]: on a phone the page around it scrolls, so it has no height to fill, and some of that page stays in sight.
const LOOK = 'in-frame block min-h-0 w-full flex-1 border-0 bg-[Canvas] scheme-light part-focus-visible:outline-2 part-focus-visible:outline-in-active part-focus-visible:-outline-offset-2 max-md:h-[75vh] max-md:flex-none';

/** A page that someone else made, as large as the place it gets. It is shut in: it can run, and reach nothing. */
export function Frame(p: FrameProps) {
  const ref = useRef<HTMLIFrameElement>(null);
  usePieces(ref, p);
  // With the keyboard you walk through the page itself.
  useEffect(() => { if (p.picking) ref.current?.focus(); }, [p.picking]);
  return <iframe ref={ref} data-slot="in-frame" className={cx(LOOK, p.className)} title={p.title} src={p.src} sandbox="allow-scripts" />;
}
