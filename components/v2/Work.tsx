'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { PROJECTS, type Project } from '@/lib/v2/data';
import { Eyebrow, RevealText } from './fx';

/**
 * One project card. Cards are sticky and stack on top of each other; as later cards
 * arrive, earlier ones shrink back and tilt away in 3D. The screenshot inside moves
 * at its own rate for an inner parallax.
 */
function Card({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: local } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const imgScale = useTransform(local, [0, 1], [1.35, 1]);
  const imgY = useTransform(local, [0, 1], ['-10%', '0%']);

  const start = i / total;
  const targetScale = 1 - (total - i) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const rotateX = useTransform(progress, [start, Math.min(start + 0.25, 1)], [0, i === total - 1 ? 0 : 6]);
  const dim = useTransform(progress, [start, Math.min(start + 0.2, 1)], [0, i === total - 1 ? 0 : 0.45]);

  return (
    <div ref={ref} className="sticky top-0 flex h-[100svh] items-center justify-center px-4 md:px-6">
      <motion.article
        style={{ scale, rotateX, top: `calc(-5vh + ${i * 22}px)`, transformPerspective: 1400 }}
        className="glow-border relative w-full max-w-6xl origin-top overflow-hidden rounded-[28px] border border-cyan/15 bg-[linear-gradient(145deg,#0a1a30,#050f1e)] shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_40px_100px_-40px_rgb(0_0_0/0.9)]"
      >
        <div className="grid md:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 p-7 md:col-span-5 md:p-10">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                <span style={{ color: p.accent }}>0{i + 1}</span>
                <span className="h-px w-8 bg-white/15" />
                <span className="text-slate">{p.year}</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold tracking-tight md:text-[2.6rem] md:leading-[1.05]">{p.name}</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider" style={{ color: p.accent }}>
                {p.kind}
              </p>
              <p className="mt-5 leading-relaxed text-mist">{p.summary}</p>
              <ul className="mt-5 hidden space-y-2.5 text-sm leading-relaxed text-slate lg:block">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full" style={{ background: p.accent }} />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-4 font-mono text-xs text-snow/80">{p.scope}</div>
              <ul className="flex flex-wrap gap-2" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-mist">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden md:col-span-7 md:min-h-[560px]">
            <motion.div style={{ scale: imgScale, y: imgY }} className="absolute inset-0">
              <Image
                src={p.image}
                alt={`${p.name} — screenshot`}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover object-top"
                placeholder="blur"
              />
            </motion.div>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent md:bg-gradient-to-r md:from-navy/90 md:via-transparent"
            />
            <div
              aria-hidden
              className="absolute inset-0 mix-blend-overlay"
              style={{ background: `radial-gradient(circle at 80% 20%, ${p.accent}33, transparent 60%)` }}
            />
          </div>
        </div>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-void" />
      </motion.article>
    </div>
  );
}

export function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="work" className="relative pt-28 md:pt-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow index="02" label="Selected work" />
          <RevealText
            as="h2"
            text="Production systems, shipped end to end."
            className="max-w-2xl font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]"
          />
        </div>
        <p className="max-w-sm text-mist">
          Marketplaces, multi-tenant SaaS, fintech and EdTech — from the BFF layer to the last pixel. Keep scrolling; the stack
          builds itself.
        </p>
      </div>

      <div ref={ref} className="relative mt-10">
        {PROJECTS.map((p, i) => (
          <Card key={p.name} p={p} i={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
