'use client';

import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { useRef } from 'react';
import { MARQUEE, ME, STATS } from '@/lib/v2/data';
import { Counter, Eyebrow, FadeIn, Parallax, RevealText, TiltCard } from './fx';

/** Infinite tech marquee that skews with scroll velocity. */
function Marquee() {
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 50 });
  const skew = useTransform(vel, [-2000, 2000], [8, -8], { clamp: true });
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div style={{ skewX: skew }} className="flex w-max animate-marquee gap-12">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-3xl font-semibold tracking-tight md:text-5xl">
            <span className={i % 2 ? 'text-outline' : 'text-snow/90'}>{t}</span>
            <span className="text-cyan text-xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bigY = useTransform(scrollYProgress, [0, 1], ['20%', '-40%']);

  return (
    <section ref={ref} id="about" className="relative py-28 md:py-40">
      {/* Oversized outline word drifting behind the copy. */}
      <motion.div
        aria-hidden
        style={{ y: bigY }}
        className="text-outline pointer-events-none absolute -top-10 right-0 select-none font-display text-[22vw] font-bold leading-none tracking-tighter opacity-50"
      >
        about
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow index="01" label="About" />
          <RevealText
            as="h2"
            text="I turn complex product requirements into fast, accessible, multilingual interfaces."
            className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.03em]"
          />
          <FadeIn delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-mist">{ME.summary}</p>
            <p className="mt-5 text-lg leading-relaxed text-mist">{ME.focusLine}</p>
          </FadeIn>
          <FadeIn delay={0.3} className="mt-10 flex flex-wrap gap-3">
            {['End-to-end ownership', 'BFF & httpOnly auth', 'RTK Query', 'Atomic Design', 'RTL-first'].map((t) => (
              <span key={t} className="rounded-full border border-cyan/25 bg-cyan/[0.06] px-4 py-1.5 font-mono text-xs text-cyan-soft">
                {t}
              </span>
            ))}
          </FadeIn>
        </div>

        <div className="lg:col-span-5">
          <Parallax speed={0.12}>
            <TiltCard className="glass glow-border rounded-3xl p-8" max={8}>
              <div className="[transform:translateZ(40px)]">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate">
                  <span>profile.ts</span>
                  <span className="flex gap-1.5">
                    <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <i className="h-2.5 w-2.5 rounded-full bg-cyan" />
                  </span>
                </div>
                <pre className="mt-6 overflow-x-auto font-mono text-[13px] leading-7 text-mist">
                  <code>
                    <span className="text-violet-soft">const</span> <span className="text-snow">kareem</span> = {'{'}
                    {'\n'}  role: <span className="text-cyan">&apos;Frontend Developer&apos;</span>,
                    {'\n'}  base: <span className="text-cyan">&apos;Mansoura, EG&apos;</span>,
                    {'\n'}  tz: <span className="text-cyan">&apos;{ME.timezone}&apos;</span>,
                    {'\n'}  stack: [<span className="text-cyan">&apos;React&apos;</span>, <span className="text-cyan">&apos;Next.js&apos;</span>, <span className="text-cyan">&apos;TS&apos;</span>],
                    {'\n'}  speaks: [<span className="text-cyan">&apos;ar&apos;</span>, <span className="text-cyan">&apos;en&apos;</span>],
                    {'\n'}  degree: <span className="text-cyan">&apos;B.Sc. CS · 2025&apos;</span>,
                    {'\n'}  open: <span className="text-violet-soft">true</span>,
                    {'\n'}{'}'};
                  </code>
                </pre>
              </div>
            </TiltCard>
          </Parallax>
        </div>
      </div>

      <div className="relative mx-auto mt-24 grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
        {STATS.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.08}>
            <TiltCard className="glass h-full rounded-2xl p-6" max={12}>
              <div className="[transform:translateZ(30px)]">
                <div className="text-gradient font-display text-5xl font-bold tracking-tight md:text-6xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-sm leading-snug text-slate">{s.label}</p>
              </div>
            </TiltCard>
          </FadeIn>
        ))}
      </div>

      <div className="mt-28">
        <Marquee />
      </div>
    </section>
  );
}
