import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { formatNumber, type Locale } from '@/lib/i18n/config';
import type { SideProjectsCopy } from '@/lib/i18n/ar-side';

/** Personal products, as bordered panels in a two-column grid (Arabic page only for now). */
export function SideProjects({ locale, t }: { locale: Locale; t: SideProjectsCopy }) {
  return (
    <section id="side-projects" className="mx-auto max-w-7xl px-margin-mobile py-space-2xl lg:px-margin">
      <Reveal className="flex flex-col gap-space-xs">
        <span className="font-mono text-label-sm uppercase tracking-widest text-copper-ink">{t.eyebrow}</span>
        <h2 className="font-display text-headline-lg-mobile md:text-headline-lg">{t.title}</h2>
        <p className="max-w-xl pt-space-xs text-body-md text-graphite">{t.intro}</p>
      </Reveal>

      <div className="mt-space-lg grid grid-cols-1 gap-space-md md:grid-cols-2">
        {t.items.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 100}
            className="group flex flex-col gap-space-md border border-line bg-panel p-space-md transition-colors hover:border-line-strong sm:p-space-lg"
          >
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-mono text-code-inline text-copper-ink">{formatNumber(i + 1, locale, 2)}</span>
              <span className="rounded-full border border-line bg-canvas px-space-sm py-0.5 font-mono text-label-sm text-muted">
                {p.tag}
              </span>
            </div>

            <div className="flex flex-col gap-space-xs">
              <h3 className="font-display text-headline-sm">{p.name}</h3>
              <p className="text-body-md text-graphite">{p.summary}</p>
            </div>

            <ul className="flex flex-col gap-space-sm">
              {p.highlights.map((h) => (
                <li
                  key={h}
                  className="relative ps-space-md text-body-sm text-muted before:absolute before:top-[0.75em] before:inset-s-0 before:h-px before:w-2 before:bg-copper"
                >
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-space-sm border-t border-line pt-space-md">
              <ul className="flex flex-wrap gap-space-xs">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-canvas px-space-sm py-1 font-mono text-label-sm text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.live}: ${p.name}`}
                className="link-grow inline-flex items-center gap-space-xs py-1 font-mono text-code-inline text-ink"
              >
                <span dir="ltr">{p.host}</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
