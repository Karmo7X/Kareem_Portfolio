'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { EXPERIENCE } from '@/lib/v2/data';
import { Eyebrow, FadeIn, RevealText, TiltCard } from './fx';

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow index="03" label="Experience" />
        <RevealText
          as="h2"
          text="Three years, three kinds of teams."
          className="max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        />
        <FadeIn delay={0.15}>
          <p className="mt-6 max-w-xl text-mist">A product startup, a software house, and independent clients — each shipped to production.</p>
        </FadeIn>

        <ol ref={ref} className="relative mt-20 space-y-10 md:space-y-14">
          {/* Track + scroll-drawn beam */}
          <div aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: line }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-cyan via-cyan-soft to-violet shadow-[0_0_12px_rgb(0_240_255/0.8)] md:left-1/2"
          />

          {EXPERIENCE.map((job, i) => {
            const right = i % 2 === 1;
            return (
              <li key={job.company + job.period} className="relative grid md:grid-cols-2 md:gap-16">
                <span
                  aria-hidden
                  className="absolute left-0 top-8 z-10 grid h-[23px] w-[23px] place-items-center rounded-full border border-cyan/50 bg-void md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-2 w-2 animate-pulse-dot rounded-full bg-cyan" />
                </span>

                <FadeIn
                  y={60}
                  className={`pl-10 md:pl-0 ${right ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1 md:text-right'}`}
                >
                  <div className={`mb-3 font-mono text-xs uppercase tracking-wider text-cyan ${right ? '' : 'md:justify-end'} flex`}>
                    {job.period}
                  </div>
                  <TiltCard className="glass glow-border rounded-2xl p-6 text-left md:p-8" max={6}>
                    <div className="[transform:translateZ(24px)]">
                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {job.role} <span className="text-gradient">@ {job.company}</span>
                      </h3>
                      <p className="mt-1 font-mono text-xs text-slate">{job.meta}</p>
                      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-mist">
                        {job.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-cyan" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </FadeIn>
              </li>
            );
          })}

          <li className="relative grid md:grid-cols-2 md:gap-16">
            <span
              aria-hidden
              className="absolute left-0 top-6 z-10 grid h-[23px] w-[23px] place-items-center rounded-full border border-violet/60 bg-void md:left-1/2 md:-translate-x-1/2"
            >
              <span className="h-2 w-2 rounded-full bg-violet" />
            </span>
            <FadeIn className="pl-10 md:col-start-2 md:pl-0">
              <div className="glass rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-violet-soft">Education · 2025</p>
                <h3 className="mt-2 font-display text-xl font-bold">B.Sc. Computer Science</h3>
                <p className="mt-1 text-sm text-slate">Mansoura University, Egypt</p>
                <p className="mt-4 font-mono text-xs text-mist">Arabic (native) · English (professional)</p>
              </div>
            </FadeIn>
          </li>
        </ol>
      </div>
    </section>
  );
}
