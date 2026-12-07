'use client';

import { useRef } from 'react';
import { useLangSwitch } from '@/lib/useLangSwitch';
import { LogoMark } from './Logo';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * v2 language-switch loader: a navy glass portal opens from the switch you clicked, with only the
 * glowing monogram and a cyan progress beam; on arrival it collapses back to the centre.
 */
export function LangSwitchCover() {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);

  useLangSwitch({
    cover: ({ x, y }) => {
      const panel = panelRef.current!;
      const content = contentRef.current!;
      const a = panel.animate([{ clipPath: `circle(0% at ${x}px ${y}px)` }, { clipPath: `circle(150% at ${x}px ${y}px)` }], {
        duration: 750,
        easing: EASE,
        fill: 'both',
      });
      const b = content.animate(
        [
          { opacity: 0, transform: 'translateY(12px) scale(0.96)', filter: 'blur(8px)' },
          { opacity: 1, transform: 'none', filter: 'blur(0px)' },
        ],
        { duration: 600, delay: 200, easing: EASE, fill: 'both' },
      );
      anims.current.push(a, b);
      return a.finished;
    },
    reveal: () => {
      const panel = panelRef.current!;
      const content = contentRef.current!;
      const b = content.animate(
        [
          { opacity: 1, transform: 'none', filter: 'blur(0px)' },
          { opacity: 0, transform: 'scale(1.06)', filter: 'blur(10px)' },
        ],
        { duration: 400, easing: EASE, fill: 'both' },
      );
      const a = panel.animate([{ clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], {
        duration: 850,
        delay: 150,
        easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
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
    <div aria-hidden className="v2-lang-cover pointer-events-none fixed inset-0 z-[90]">
      <div ref={panelRef} className="absolute inset-0 overflow-hidden bg-void">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(0_240_255/0.14),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_70%_70%,rgb(139_92_246/0.14),transparent_70%)]" />
        <div className="grid-fade absolute inset-0 opacity-50" />

        <div ref={contentRef} className="relative flex h-full flex-col items-center justify-center gap-8 px-6">
          <div className="glass-strong glow-border grid h-32 w-32 animate-float place-items-center rounded-[2rem] md:h-36 md:w-36">
            <LogoMark className="w-20 drop-shadow-[0_0_18px_rgb(0_240_255/0.65)] md:w-24" />
          </div>
          <div className="h-px w-40 overflow-hidden rounded-full bg-white/10">
            <div className="v2-lang-beam h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-cyan to-transparent shadow-[0_0_12px_rgb(0_240_255/0.8)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
