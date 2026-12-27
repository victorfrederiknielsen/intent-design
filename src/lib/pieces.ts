import { useEffect, useRef, type RefObject } from 'react';

/** A part of a page that someone chose. */
export type Piece = { /** How to reach it. */ path: string; text: string; html: string; tag: string; /** You are done choosing. */ go: boolean };

/** The wheel over a page while you choose in it. Its points are its own. */
export type Wheel = { x?: unknown; y?: unknown; dx?: unknown; dy?: unknown; mode?: number; zoom?: boolean; side?: boolean };

export type Picking = {
  /** You choose a part of it. The page has to take part: it holds a script that listens, and says `ready` when it does. */
  picking?: boolean;
  /** Hears which part, or null for “leave it”. */
  onPiece?: (piece: Piece | null) => void;
  /** The mark on what you chose stays. */
  keep?: boolean;
  /** A number. One more goes to what is around it. */
  wider?: number;
};

/** What a page says is only believed while you choose, only from that page itself, and only as words. */
export function usePieces(ref: RefObject<HTMLIFrameElement | null>, p: Picking & { z?: number; onWheel?: (wheel: Wheel) => void }): void {
  const now = useRef(p);
  now.current = p;
  const say = (words: object) => ref.current?.contentWindow?.postMessage(words, '*');
  function tell() { const n = now.current; say({ intent: 'pick', on: !!n.picking, keep: !!n.keep, z: n.z || 1, wheel: !!n.onWheel }); }
  useEffect(tell, [!!p.picking, !!p.keep, p.z]);
  useEffect(() => { if (p.wider && now.current.keep) say({ intent: 'wider' }); }, [p.wider]);
  useEffect(() => {
    function hear(e: MessageEvent) {
      const d = e.data, n = now.current;
      if (!ref.current || e.source !== ref.current.contentWindow || !d || typeof d !== 'object') return;
      if (d.intent === 'ready') return tell();
      if (!n.picking) return;
      const word = (k: string, most: number) => String(d[k] || '').slice(0, most);
      if (d.intent === 'left') n.onPiece?.(null);
      else if (d.intent === 'wheel') n.onWheel?.(d);
      else if (d.intent === 'piece') n.onPiece?.({ path: word('path', 1000), text: word('text', 400), html: word('html', 2000), tag: word('tag', 40), go: d.go === true });
    }
    window.addEventListener('message', hear);
    return () => window.removeEventListener('message', hear);
  }, []);
}
