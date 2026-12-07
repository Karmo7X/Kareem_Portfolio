'use client';

import { useRef } from 'react';
import { useLangSwitch } from '@/lib/useLangSwitch';

/** Same monoline KA as the intro loader. */
const STROKES = ['M28 30V90', 'M60 30 28 62', 'M42 48 62 90', 'M66 90 80.5 30 95 90', 'M71 70H90'];
const EASE_IN_OUT = 'cubic-bezier(0.7, 0, 0.2, 1)';

/**
 * v1 language-switch loader, in the intro's language: an ink curtain rises over the page with only
 * the KA monogram and a copper progress line; on arrival the curtain lifts.
 */
export function LangSwitchCover() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);

  useLangSwitch({
    cover: () => {
      const a = curtainRef.current!.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
        duration: 700,
        easing: EASE_IN_OUT,
        fill: 'both',
      });
      const b = contentRef.current!.animate(
        [
          { opacity: 0, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 500, delay: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' },
      );
      anims.current.push(a, b);
      return a.finished;
    },
    reveal: () => {
      const b = contentRef.current!.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-16px)' },
        ],
        { duration: 350, easing: 'ease-in', fill: 'both' },
      );
      const a = curtainRef.current!.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], {
        duration: 900,
        delay: 150,
        easing: EASE_IN_OUT,
        fill: 'both',
      });
      anims.current.push(a, b);
      return a.finished;
    },
    reset: () => {
      anims.current.forEach((a) => a.cancel());
      anims.current = [];
    },
  });

  return (
    <div className="lang-cover pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div ref={curtainRef} className="absolute inset-0 bg-ink">
        <div ref={contentRef} className="flex h-full flex-col items-center justify-center gap-space-lg">
          <svg viewBox="0 0 120 120" className="size-28 overflow-visible md:size-36">
            <rect x="1" y="1" width="118" height="118" fill="none" className="stroke-copper" strokeWidth="1.5" />
            {STROKES.map((d) => (
              <path key={d} d={d} fill="none" className="stroke-canvas" strokeWidth="8" strokeLinejoin="miter" />
            ))}
          </svg>
          <div className="relative h-px w-28 overflow-hidden bg-ink-line md:w-36">
            <span className="lang-cover-bar absolute inset-y-0 w-1/3 bg-copper" />
          </div>
        </div>
      </div>
    </div>
  );
}
