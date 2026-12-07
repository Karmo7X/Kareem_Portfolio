'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ME } from '@/lib/v2/data';
import { Eyebrow, Magnetic, RevealText } from './fx';

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-60, 0]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${ME.email}`;
    }
  };

  return (
    <section ref={ref} id="contact" className="relative px-4 py-28 md:py-40">
      <motion.div
        style={{ scale, rotateX, transformPerspective: 1200 }}
        className="glass-strong glow-border relative mx-auto max-w-5xl overflow-hidden rounded-[32px] px-6 py-16 text-center md:px-16 md:py-24"
      >
        {/* Rotating conic halo behind the copy. */}
        <motion.div
          aria-hidden
          style={{ rotate: ringRotate }}
          className="absolute left-1/2 top-1/2 -z-10 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 opacity-40"
        >
          <div className="h-full w-full animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent,rgb(0_240_255/0.25),transparent_30%,rgb(139_92_246/0.25),transparent_60%)] blur-2xl" />
        </motion.div>
        <div aria-hidden className="grid-fade absolute inset-0 -z-10 opacity-60" />

        <div className="flex justify-center">
          <Eyebrow index="06" label="Contact" />
        </div>
        <RevealText
          as="h2"
          text="Have a product to build? Let’s ship it properly."
          className="mx-auto max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        />
        <p className="mx-auto mt-6 max-w-xl text-mist">
          Open to full-time frontend roles and contract work — remote, hybrid or on-site. Next.js apps, dashboards and SaaS, and
          Arabic/RTL localization.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href={`mailto:${ME.email}`}
              className="inline-flex items-center gap-3 rounded-2xl bg-cyan px-7 py-4 font-mono text-sm font-semibold text-void shadow-[0_0_40px_rgb(0_240_255/0.4)] transition hover:shadow-[0_0_60px_rgb(0_240_255/0.6)]"
            >
              {ME.email}
            </a>
          </Magnetic>
          <Magnetic>
            <button type="button" onClick={copy} className="glass rounded-2xl px-6 py-4 font-mono text-sm text-snow hover:text-cyan" aria-live="polite">
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </Magnetic>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
          {[
            { label: 'GitHub', href: ME.github, ext: true },
            { label: 'LinkedIn', href: ME.linkedin, ext: true },
            { label: 'Download CV', href: ME.cv, ext: false },
          ].map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-mist transition hover:border-cyan/50 hover:text-cyan"
              >
                {l.label} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-[11px] uppercase tracking-wider text-slate md:flex-row">
        <span>
          © {new Date().getFullYear()} {ME.name} · Built with Next.js, three.js & Motion
        </span>
        <span className="flex items-center gap-4">
          <Link href="/v1" className="hover:text-cyan">
            v1 design
          </Link>
          <a href="/ar" data-lang-switch hrefLang="ar" lang="ar" className="hover:text-cyan">
            العربية
          </a>
          <a href="#top" className="hover:text-cyan">
            Back to top ↑
          </a>
        </span>
      </div>
    </footer>
  );
}
