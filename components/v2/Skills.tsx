'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { SIDE_PROJECTS, SKILLS } from '@/lib/v2/data';
import { Eyebrow, FadeIn, RevealText, TiltCard } from './fx';

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Columns drift at different speeds — staggered parallax grid.
  const colA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const colB = useTransform(scrollYProgress, [0, 1], [140, -140]);
  const colC = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const cols = [colA, colB, colC];

  return (
    <section ref={ref} id="skills" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow index="04" label="Toolkit" />
        <RevealText
          as="h2"
          text="The stack behind the work."
          className="max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((c) => (
            <motion.div key={c} style={{ y: cols[c] }} className="flex flex-col gap-5 max-md:!transform-none">
              {SKILLS.filter((_, i) => i % 3 === c).map((g) => (
                <TiltCard key={g.title} className="glass glow-border rounded-2xl p-7" max={10}>
                  <div className="[transform:translateZ(36px)]">
                    <div className="flex items-center gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan/25 bg-cyan/10 font-mono text-cyan">
                        {g.icon}
                      </span>
                      <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                    </div>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-mist transition hover:border-cyan/40 hover:text-cyan"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SideProjects() {
  return (
    <section id="labs" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow index="05" label="Personal projects" />
        <RevealText
          as="h2"
          text="Things I built and launched on my own."
          className="max-w-3xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em]"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SIDE_PROJECTS.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <TiltCard className="glass glow-border group h-full overflow-hidden rounded-3xl" max={7}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="block h-full p-8">
                  <div
                    aria-hidden
                    className={`absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                      i ? 'bg-violet/25' : 'bg-cyan/20'
                    } opacity-50`}
                  />
                  <div className="relative [transform:translateZ(40px)]">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-3xl font-bold tracking-tight">{p.name}</h3>
                        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-cyan">{p.tag}</p>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-lg transition group-hover:rotate-45 group-hover:border-cyan group-hover:bg-cyan group-hover:text-void">
                        ↗
                      </span>
                    </div>
                    <p className="mt-6 leading-relaxed text-mist">{p.body}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate">
                          {s}
                        </span>
                      ))}
                      <span className="ml-auto font-mono text-[11px] text-slate">{p.host}</span>
                    </div>
                  </div>
                </a>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
