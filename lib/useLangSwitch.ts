'use client';

import { useEffect, useRef } from 'react';
import { LANG_SWITCH_KEY } from './langSwitchScript';

/**
 * Language-switch transition, shared by both designs (v2 at `/`, v1 at `/v1` and `/ar`).
 *
 * Switching language crosses root layouts, so it is always a full page load. Each design
 * paints its own cover over the page before leaving, and the page it lands on starts with
 * its own cover already up (set in <head> before first paint), then reveals itself.
 */

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Handlers = {
  /** Play the cover over the page; the click point lets a design grow it from the switch. */
  cover: (point: { x: number; y: number }) => Promise<unknown>;
  /** Take the cover off after arriving. */
  reveal: () => Promise<unknown>;
  /** Put the cover back to its resting state (after a back/forward-cache restore). */
  reset: () => void;
  /** Called on click, before `cover`, so the design can show which language is next. */
  onLeave?: () => void;
};

/** Wires links marked `data-lang-switch` to the design's cover and reveal animations. */
export function useLangSwitch(handlers: Handlers) {
  const ref = useRef(handlers);
  useEffect(() => {
    ref.current = handlers;
  });

  useEffect(() => {
    const html = document.documentElement;
    let leaving = false;

    // Arrived through a switch: reveal once the webfonts are in, so the page lands in its real typeface.
    if (html.getAttribute('data-switch') === 'in') {
      Promise.race([document.fonts?.ready, sleep(1500)])
        .then(() => sleep(250))
        .then(() => ref.current.reveal())
        .catch(() => {})
        .finally(() => {
          if (html.getAttribute('data-switch') === 'in') html.removeAttribute('data-switch');
        });
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-lang-switch]');
      if (!link || leaving || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      e.preventDefault();
      leaving = true;
      const href = link.href;
      const r = link.getBoundingClientRect();
      const point = e.detail ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      try {
        sessionStorage.setItem(LANG_SWITCH_KEY, '1');
      } catch {
        // Storage blocked: the next page simply loads without its cover.
      }
      ref.current.onLeave?.();
      html.setAttribute('data-switch', 'out');
      Promise.race([ref.current.cover(point), sleep(1200)])
        .catch(() => {})
        .finally(() => window.location.assign(href));
    };

    // Coming back with the back button can restore this page from the cache, cover still up.
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      leaving = false;
      html.removeAttribute('data-switch');
      ref.current.reset();
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);
}
