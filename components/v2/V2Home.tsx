import { ME } from '@/lib/v2/data';
import { About } from './About';
import { Contact, Footer } from './Contact';
import { Experience } from './Experience';
import { Aurora, CursorGlow, ScrollProgress, SmoothScroll } from './fx';
import { Hero } from './Hero';
import { LangSwitchCover } from './LangSwitchCover';
import { Nav } from './Nav';
import { SideProjects, Skills } from './Skills';
import { Work } from './Work';

/** v2 portfolio: dark glass, WebGL hero, layered parallax. */
export function V2Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: ME.fullName,
    jobTitle: ME.role,
    email: `mailto:${ME.email}`,
    sameAs: [ME.github, ME.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Mansoura University' },
    address: { '@type': 'PostalAddress', addressLocality: 'Mansoura', addressCountry: 'EG' },
    knowsLanguage: ['ar', 'en'],
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'RTK Query', 'Tailwind CSS', 'Internationalization', 'Right-to-left layouts'],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SmoothScroll />
      <ScrollProgress />
      <Aurora />
      <CursorGlow />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-void"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <SideProjects />
        <Contact />
      </main>
      <Footer />
      <LangSwitchCover />
    </>
  );
}
