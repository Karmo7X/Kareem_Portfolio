'use client';

import { useRef, useState } from 'react';
import type { Dictionary, Locale } from '@/lib/i18n';
import { useLangSwitch } from '@/lib/useLangSwitch';

/** Same monoline KA as the intro loader. */
const STROKES = ['M28 30V90', 'M60 30 28 62', 'M42 48 62 90', 'M66 90 80.5 30 95 90', 'M71 70H90'];
const EASE_IN_OUT = 'cubic-bezier(0.7, 0, 0.2, 1)';
const OWN_NAME: Record<Locale, string> = { en: 'English', ar: 'العربية' };

type Props = { locale: Locale; switcher: Dictionary['switcher']; loading: string };

/**
 * v1 language-switch loader, in the intro's language: an ink curtain rises over the page with the
 * KA monogram, the next language's name and a copper progress line; on arrival the curtain lifts.
 */
export function LangSwitchCover({ locale, switcher, loading }: Props) {
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const anims = useRef<Animation[]>([]);

  useLangSwitch({
    onLeave: () => setLeaving(true),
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
      setLeaving(false);
    },
  });

  const next = leaving ? switcher : null;
  const name = next ? next.label : OWN_NAME[locale];
  const nameLang = next ? next.hrefLang : locale;

  return (
    <div className="lang-cover pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div ref={curtainRef} className="absolute inset-0 bg-ink text-canvas">
        <div ref={contentRef} className="relative mx-auto flex h-full max-w-7xl flex-col justify-between px-margin-mobile py-space-lg lg:px-margin">
          <div className="flex justify-between gap-space-md font-mono text-label-sm uppercase tracking-widest text-ash">
            <span dir="ltr">EN ⇄ ع</span>
            <span dir="ltr">30.04°N · 31.24°E</span>
          </div>

          <div className="flex flex-col items-center gap-space-lg text-center">
            <svg viewBox="0 0 120 120" className="size-20 overflow-visible md:size-24">
              <rect x="1" y="1" width="118" height="118" fill="none" className="stroke-copper" strokeWidth="1.5" />
              {STROKES.map((d) => (
                <path key={d} d={d} fill="none" className="stroke-canvas" strokeWidth="8" strokeLinejoin="miter" />
              ))}
            </svg>
            <p lang={nameLang} dir={nameLang === 'ar' ? 'rtl' : 'ltr'} className="font-display text-headline-lg-mobile md:text-headline-lg">
              {name}
            </p>
          </div>

          <div className="flex flex-col gap-space-sm">
            <div className="relative h-px w-full overflow-hidden bg-ink-line">
              <span className="lang-cover-bar absolute inset-y-0 w-1/4 bg-copper" />
            </div>
            <span className="font-mono text-label-sm uppercase tracking-widest text-ash">{loading}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
