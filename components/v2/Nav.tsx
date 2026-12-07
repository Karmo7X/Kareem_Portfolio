'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { ME, NAV } from '@/lib/v2/data';
import { LogoMark } from './Logo';

/** Floating glass pill nav, always visible (fixed); turns to glass once the page scrolls; tracks the active section. */
export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 30));

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2 transition-[background,box-shadow] duration-500 sm:px-4 ${
          scrolled ? 'glass-strong' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="group flex items-center gap-2 rounded-xl px-2 py-1.5" aria-label={`${ME.name} — back to top`}>
          <span className="relative grid h-10 w-12 place-items-center transition-transform duration-500 group-hover:scale-110">
            <LogoMark className="w-full drop-shadow-[0_0_10px_rgb(0_240_255/0.45)]" />
          </span>
          <span className="hidden font-mono text-xs text-mist sm:block">
            kareem<span className="text-cyan">.dev</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                  active === n.id ? 'text-snow' : 'text-slate hover:text-snow'
                }`}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-cyan/25 bg-cyan/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/ar"
            data-lang-switch
            hrefLang="ar"
            lang="ar"
            title="اقرأ الموقع بالعربية"
            aria-label="اقرأ الموقع بالعربية"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-mist transition hover:border-cyan/50 hover:text-cyan"
          >
            {/* Language (globe) icon */}
            <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
            </svg>
          </a>
          <a
            href={ME.cv}
            download
            className="hidden rounded-xl border border-white/10 px-4 py-2 font-mono text-xs text-mist transition hover:border-cyan/50 hover:text-cyan sm:block"
          >
            CV ↓
          </a>
          <a
            href="#contact"
            className="hidden rounded-xl bg-cyan px-4 py-2 font-mono text-xs font-semibold text-void shadow-[0_0_24px_rgb(0_240_255/0.35)] transition hover:shadow-[0_0_36px_rgb(0_240_255/0.6)] sm:block"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-snow transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-5 bg-snow transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="glass-strong mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <ul>
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 rounded-xl px-3 py-3 font-display text-xl text-snow hover:bg-white/5"
                  >
                    <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={ME.cv} download className="mt-2 block rounded-xl bg-cyan px-4 py-3 text-center font-mono text-sm font-semibold text-void">
              Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
