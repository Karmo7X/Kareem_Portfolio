'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRef } from 'react';
import portrait from '@/assets/v2/kareem-ka.webp';
import { ME } from '@/lib/v2/data';
import { Magnetic } from './fx';

const GlassScene = dynamic(() => import('./GlassScene').then((m) => m.GlassScene), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = [
  { text: 'Building products', cls: 'text-snow' },
  { text: 'end to end —', cls: 'text-gradient' },
  { text: 'API to pixel.', cls: 'text-snow' },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Each layer leaves at its own speed: copy drifts up, scene sinks, chips float.
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 1, ease: EASE, delay: d },
        };

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] items-center overflow-x-clip pb-20 pt-32">
      <motion.div aria-hidden style={{ y: gridY }} className="grid-fade absolute inset-0 -z-10" />

      <motion.div style={{ y: sceneY, scale: sceneScale }} className="absolute inset-0 -z-10">
        <GlassScene className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10">
      <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
        <motion.div {...rise(0.1)} className="glass mb-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-4">
          <span className="flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-cyan" />
            Available
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-mist">
            {ME.role} · {ME.focus}
          </span>
        </motion.div>

        <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.6vw,4.9rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {LINES.map((l, i) => (
            <span key={l.text} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${l.cls}`}
                initial={reduce ? false : { y: '105%', rotateX: -40, opacity: 0 }}
                animate={{ y: 0, rotateX: 0, opacity: 1 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.25 + i * 0.12 }}
                style={{ transformOrigin: '50% 100%', transformPerspective: 800 }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...rise(0.7)} className="mt-8 max-w-xl text-lg leading-relaxed text-mist">
          I&apos;m <span className="text-snow">{ME.name}</span>, a frontend developer with 3+ years shipping React, Next.js and
          TypeScript products — marketplaces, multi-tenant SaaS and dashboards, with Arabic/RTL done right.
        </motion.p>

        <motion.div {...rise(0.85)} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href="#work"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-cyan px-7 py-4 font-mono text-sm font-semibold text-void shadow-[0_0_40px_rgb(0_240_255/0.35)]"
            >
              <span className="relative z-10">Explore my work</span>
              <span className="relative z-10 transition-transform group-hover:translate-y-0.5">↓</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="glass inline-flex items-center gap-3 rounded-2xl px-7 py-4 font-mono text-sm text-snow hover:text-cyan">
              Let&apos;s talk <span aria-hidden>→</span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.dl {...rise(1)} className="mt-14 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs uppercase tracking-wider text-slate">
          <div className="flex gap-2">
            <dt className="text-cyan">◆</dt>
            <dd>{ME.location}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-cyan">◆</dt>
            <dd>EN · AR · ZH interfaces</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-cyan">◆</dt>
            <dd>Remote · Hybrid · On-site</dd>
          </div>
        </motion.dl>
      </motion.div>

      {/* Portrait frame from the Stitch template: glass, corner brackets, telemetry chips.
          Deliberately static — no tilt, no scroll motion; it only fades in on load. */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.4 }}
        className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
      >
        <div className="relative">
            <span aria-hidden className="pointer-events-none absolute -left-2 -top-2 z-20 h-8 w-8 border-l-2 border-t-2 border-cyan" />
            <span aria-hidden className="pointer-events-none absolute -bottom-2 -right-2 z-20 h-8 w-8 border-b-2 border-r-2 border-cyan" />
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-abyss/80 shadow-[0_8px_32px_rgb(0_240_255/0.15),inset_0_0_0_1px_rgb(0_240_255/0.3)] backdrop-blur-xl">
              {/* Square, like the artwork, so the whole KA mark stays in frame. */}
              <div className="relative aspect-square">
                <Image
                  src={portrait}
                  alt={`${ME.name} — KA portrait`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 90vw"
                  placeholder="blur"
                  className="object-cover"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_50px_rgb(2_7_16/0.6)]" />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-cyan/15 px-4 py-3 font-mono text-[11px]">
                <span className="flex items-center gap-2 text-cyan-soft">
                  <span className="h-2 w-2 animate-pulse-dot rounded-full bg-cyan" />
                  [STATUS // OPEN TO WORK]
                </span>
                <span className="tracking-wider text-cyan">MANSOURA, EG</span>
              </div>
            </div>
        </div>

        {/* Telemetry chips, pinned to the frame. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
          {[
            { pos: '-top-5 right-6', tag: 'BFF', body: '99 route handlers' },
            { pos: 'top-[38%] -left-12', tag: 'RBAC', body: '142 permissions' },
            { pos: 'top-[17%] -right-12', tag: 'i18n', body: '1,200+ keys · RTL' },
          ].map((c) => (
            <div key={c.tag} className={`glass-strong absolute z-30 rounded-full px-4 py-2 font-mono text-[11px] text-mist ${c.pos}`}>
              <span className="text-cyan">[{c.tag}</span>{' // '}{c.body}<span className="text-cyan">]</span>
            </div>
          ))}
        </div>
      </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col lg:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate"
      >
        Scroll
        <span className="relative h-10 w-[1px] overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollhint bg-cyan" />
        </span>
      </motion.a>
    </section>
  );
}
